import { useEffect, useRef } from 'react'

// Theme-aware colour palettes. Dark mode reads as a bright starfield on a
// near-black backdrop; light mode swaps in deeper, richer tones so the
// particles stay legible against a cream background.
const PALETTES = {
  dark: {
    base: '228, 228, 231',
    warm: '245, 188, 92',
    cool: '186, 200, 224',
    haloOuter: 'rgba(45, 212, 191, 0.38)',
    haloInner: 'rgba(244, 244, 245, 0.62)',
  },
  light: {
    base: '58, 44, 84',
    warm: '199, 120, 16',
    cool: '98, 76, 176',
    haloOuter: 'rgba(201, 120, 15, 0.72)',
    haloInner: 'rgba(139, 124, 246, 0.85)',
  },
}

const FOV = 600
const ANGLE_X = 0.1
const COS_X = Math.cos(ANGLE_X)
const SIN_X = Math.sin(ANGLE_X)

export default function DotsCanvas({ theme = 'dark' }) {
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    // Light mode uses a crisp CSS architectural dot-grid paper backdrop (0% GPU)
    if (theme === 'light') return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const prefersReducedMotion = Boolean(reducedMotionQuery?.matches)

    let animationFrameId = null
    let isRunning = false
    let width = window.innerWidth
    let height = window.innerHeight
    let baseRadius = Math.max(width, height) * 0.85

    const applySize = () => {
      width = window.innerWidth
      height = window.innerHeight
      baseRadius = Math.max(width, height) * 0.85
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    applySize()

    // Fewer particles on smaller screens for smooth 60fps on mobile devices
    const particleCount = width < 768 ? 180 : 380
    const particles = new Array(particleCount)
    const projected = new Array(particleCount)

    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / particleCount)
      const theta = Math.sqrt(particleCount * Math.PI) * phi
      const rFactor = 0.65 + Math.random() * 0.7

      // Store normalised unit-sphere-scaled coords so resize scales cleanly
      const nx = rFactor * Math.sin(phi) * Math.cos(theta)
      const ny = rFactor * Math.sin(phi) * Math.sin(theta)
      const nz = rFactor * Math.cos(phi)

      const rand = Math.random()
      let particleSize
      if (rand < 0.6) particleSize = Math.random() * 2.0 + 1.5
      else if (rand < 0.85) particleSize = Math.random() * 3.5 + 4.0
      else particleSize = Math.random() * 6.0 + 8.0

      const cylR = Math.sqrt(nx * nx + nz * nz)
      const speedMul = 1.5 - Math.min(cylR, 1) * 0.85

      const colorRand = Math.random()
      const colorKey = colorRand < 0.68 ? 'base' : colorRand < 0.87 ? 'warm' : 'cool'

      particles[i] = {
        nx,
        ny,
        nz,
        size: particleSize,
        alpha: Math.random() * 0.7 + 0.3,
        isSquare: Math.random() > 0.65,
        speedMul,
        selfAngle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.4 + Math.random() * 1.4,
        twinklePhase: Math.random() * Math.PI * 2,
        colorKey,
      }

      // Reusable projection slot to avoid per-frame object allocations
      projected[i] = {
        x: 0,
        y: 0,
        size: 0,
        alpha: 0,
        z: 0,
        isSquare: particles[i].isSquare,
        colorKey,
      }
    }

    const baseHaloRadius = Math.random() * 30 + 55
    const initialOrbitAngle = Math.random() * Math.PI * 2
    const initialSelfAngleX = Math.random() * Math.PI * 2
    const initialSelfAngleY = Math.random() * Math.PI * 2

    let globalAngleY = 0
    let targetSpeedY = 0.0017
    const startTime = performance.now()
    let lastTime = startTime

    const rotateBasis = (vx, vy, vz, sCosX, sSinX, sCosY, sSinY, cosY, sinY, out) => {
      // self Y
      const x1 = vx * sCosY - vz * sSinY
      const z1 = vx * sSinY + vz * sCosY
      // self X
      const y2 = vy * sCosX - z1 * sSinX
      const z2 = vy * sSinX + z1 * sCosX
      // global Y
      const x3 = x1 * cosY - z2 * sinY
      const z3 = x1 * sinY + z2 * cosY
      // global X
      out.x = x3
      out.y = y2 * COS_X - z3 * SIN_X
    }

    const uAxis = { x: 0, y: 0 }
    const vAxis = { x: 0, y: 0 }

    const drawFrame = (now) => {
      const elapsed = now - startTime
      const dt = Math.min(now - lastTime, 48)
      const dtScale = dt / 16.67
      lastTime = now

      const palette = PALETTES[themeRef.current] || PALETTES.dark
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2

      // Frame-rate-independent rotation speed
      globalAngleY += targetSpeedY * dtScale
      const cosY = Math.cos(globalAngleY)
      const sinY = Math.sin(globalAngleY)
      const denomFloor = FOV * 0.4

      // ---- 1. Halo ring ----------------------------------------------------
      const selfAngleX = initialSelfAngleX + elapsed * 0.0002
      const selfAngleY = initialSelfAngleY + elapsed * 0.0003
      const sCosX = Math.cos(selfAngleX)
      const sSinX = Math.sin(selfAngleX)
      const sCosY = Math.cos(selfAngleY)
      const sSinY = Math.sin(selfAngleY)

      const orbitR = baseRadius * 0.65
      const orbitAngle = initialOrbitAngle + elapsed * 0.00015
      const orbitX = Math.cos(orbitAngle) * orbitR
      const orbitY = Math.sin(orbitAngle * 0.7) * (baseRadius * 0.25)
      const orbitZ = Math.sin(orbitAngle) * orbitR

      const haloScale = 1 + Math.sin(elapsed * 0.0008) * 0.18
      const currentHaloRadius = baseHaloRadius * haloScale

      const clX = orbitX * cosY - orbitZ * sinY
      const clZ = orbitX * sinY + orbitZ * cosY
      const crY = orbitY * COS_X - clZ * SIN_X
      const crZ = orbitY * SIN_X + clZ * COS_X
      const cScale = FOV / Math.max(FOV + crZ + baseRadius, denomFloor)
      const cpx = cx + clX * cScale
      const cpy = cy + crY * cScale

      rotateBasis(currentHaloRadius, 0, 0, sCosX, sSinX, sCosY, sSinY, cosY, sinY, uAxis)
      rotateBasis(0, currentHaloRadius, 0, sCosX, sSinX, sCosY, sSinY, cosY, sinY, vAxis)
      const ux = uAxis.x * cScale
      const uy = uAxis.y * cScale
      const vx = vAxis.x * cScale
      const vy = vAxis.y * cScale

      // Compute the exact analytical 2D ellipse of the projected circle
      // p(t) = center + u*cos(t) + v*sin(t) via the eigen-decomposition of M*M^T.
      // Using ctx.ellipse + round caps/joins completely eliminates the sharp
      // miter-join spike/glitch when the ring rotates edge-on into a thin line.
      const a = ux * ux + vx * vx
      const b = ux * uy + vx * vy
      const d = uy * uy + vy * vy
      const trace = a + d
      const diff = a - d
      const disc = Math.sqrt(diff * diff + 4 * b * b)
      const rx = Math.sqrt(Math.max(0, (trace + disc) * 0.5))
      const ry = Math.sqrt(Math.max(0, (trace - disc) * 0.5))
      const rot = 0.5 * Math.atan2(2 * b, diff)

      ctx.save()
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'

      ctx.beginPath()
      if (ry < 0.5) {
        // Perfectly edge-on: draw a clean rounded segment instead of a degenerate ellipse
        const dx = Math.cos(rot) * rx
        const dy = Math.sin(rot) * rx
        ctx.moveTo(cpx - dx, cpy - dy)
        ctx.lineTo(cpx + dx, cpy + dy)
      } else {
        ctx.ellipse(cpx, cpy, rx, ry, rot, 0, Math.PI * 2)
      }

      ctx.lineWidth = 6
      ctx.strokeStyle = palette.haloOuter
      ctx.stroke()
      ctx.lineWidth = 2.5
      ctx.strokeStyle = palette.haloInner
      ctx.stroke()
      ctx.restore()

      // ---- 2. Spherical star field with differential rotation --------------
      for (let i = 0; i < particleCount; i++) {
        const p = particles[i]
        p.selfAngle += targetSpeedY * p.speedMul * dtScale

        const origX = p.nx * baseRadius
        const origY = p.ny * baseRadius
        const origZ = p.nz * baseRadius

        const c = Math.cos(p.selfAngle)
        const s = Math.sin(p.selfAngle)
        const sx = origX * c - origZ * s
        const sz = origX * s + origZ * c

        const ty = origY * COS_X - sz * SIN_X
        const tz = origY * SIN_X + sz * COS_X

        const scale = FOV / Math.max(FOV + tz + baseRadius, denomFloor)
        const depthAlpha = Math.max(0.15, Math.min(1, (tz + baseRadius) / (2 * baseRadius)))
        const twinkle = 0.72 + 0.28 * Math.sin(elapsed * 0.0012 * p.twinkleSpeed + p.twinklePhase)

        const slot = projected[i]
        slot.x = cx + sx * scale
        slot.y = cy + ty * scale
        slot.size = Math.max(0.6, p.size * scale)
        slot.alpha = p.alpha * depthAlpha * twinkle
        slot.z = tz
      }

      projected.sort((a, b) => a.z - b.z)

      for (let i = 0; i < particleCount; i++) {
        const p = projected[i]
        const rgb = palette[p.colorKey]
        ctx.fillStyle = `rgba(${rgb}, ${p.alpha.toFixed(2)})`

        if (p.isSquare) {
          const side = p.size * 1.2
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, side, side)
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const renderLoop = (now) => {
      if (!isRunning) return
      drawFrame(now)
      animationFrameId = requestAnimationFrame(renderLoop)
    }

    const start = () => {
      if (isRunning || prefersReducedMotion) return
      isRunning = true
      lastTime = performance.now()
      animationFrameId = requestAnimationFrame(renderLoop)
    }

    const stop = () => {
      isRunning = false
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = null
      }
    }

    const handleMouseMove = (e) => {
      const x = e.clientX - width / 2
      targetSpeedY = 0.0015 + (x / width) * 0.0025
    }

    const handleResize = () => {
      applySize()
      if (prefersReducedMotion) drawFrame(performance.now())
    }

    const handleVisibility = () => {
      if (document.hidden) stop()
      else start()
    }

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)

    // Render initial frame immediately; animate unless user prefers reduced motion
    drawFrame(performance.now())
    if (!prefersReducedMotion && !document.hidden) start()

    return () => {
      stop()
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [theme])

  return (
    <div
      className="canvas-wrap fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-65 transition-opacity duration-300"
      aria-hidden="true"
    >
      <canvas className="block w-full h-full" ref={canvasRef} />
    </div>
  )
}
