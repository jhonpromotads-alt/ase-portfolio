import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle, Texture } from 'ogl'
import { readThemeColors, rgba } from '../../lib/themeColors'
import type { ThemeColors } from '../../lib/themeColors'

// ---------------------------------------------------------------------------
// Seeded random: layout da timeline determinístico
// ---------------------------------------------------------------------------
let seed = 42
const resetSeed = () => { seed = 42 }
const seededRandom = () => {
  seed = (seed * 1664525 + 1013904223) & 0xffffffff
  return (seed >>> 0) / 0xffffffff
}

// Desenha a timeline fake (revelada pelo blob). Cores vêm dos tokens do tema.
function drawTimeline(canvas: HTMLCanvasElement, c: ThemeColors) {
  resetSeed()
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { width, height } = canvas
  ctx.clearRect(0, 0, width, height)

  // Régua
  ctx.beginPath()
  ctx.moveTo(0, 28); ctx.lineTo(width, 28)
  ctx.strokeStyle = rgba(c.fgMuted, 0.35); ctx.lineWidth = 1; ctx.stroke()

  ctx.font = "10px 'Courier New',monospace"
  ctx.fillStyle = rgba(c.fgMuted, 0.7)
  ctx.textAlign = 'center'
  for (let i = 0, x = 60; x < width; i++, x += 90) {
    ctx.fillText(`00:00:${String(i + 1).padStart(2, '0')}`, x, 21)
    ctx.beginPath(); ctx.moveTo(x, 28); ctx.lineTo(x, 34)
    ctx.strokeStyle = rgba(c.fgMuted, 0.5); ctx.stroke()
  }

  // Playhead
  const ph = width * 0.3
  ctx.beginPath(); ctx.moveTo(ph, 28); ctx.lineTo(ph, height)
  ctx.strokeStyle = rgba(c.accent, 0.7); ctx.lineWidth = 1; ctx.stroke()
  ctx.beginPath(); ctx.moveTo(ph - 5, 28); ctx.lineTo(ph + 5, 28); ctx.lineTo(ph, 37)
  ctx.closePath(); ctx.fillStyle = rgba(c.accent, 0.85); ctx.fill()

  // Pistas
  const laneH = 32, laneGap = 8
  const totalH = laneH * 6 + laneGap * 5
  const laneTop = (height - totalH) / 2
  const labels = ['V1', 'V2', 'V3', 'A1', 'A2', 'A3']

  labels.forEach((lbl, i) => {
    const y = laneTop + i * (laneH + laneGap)
    ctx.fillStyle = rgba(c.fg, 0.04); ctx.fillRect(0, y, width, laneH)
    ctx.beginPath(); ctx.moveTo(0, y + laneH); ctx.lineTo(width, y + laneH)
    ctx.strokeStyle = rgba(c.fg, 0.12); ctx.lineWidth = 1; ctx.stroke()
    ctx.font = '10px monospace'; ctx.textAlign = 'left'
    ctx.fillStyle = rgba(c.fgMuted, 0.6)
    ctx.fillText(lbl, 8, y + laneH / 2 + 3)
  })

  // Clipes
  for (let track = 0; track < 6; track++) {
    const laneY = laneTop + track * (laneH + laneGap)
    const isVideo = track < 3
    const clipCount = isVideo ? 3 + Math.floor(seededRandom() * 3) : 2 + Math.floor(seededRandom() * 3)
    const clipH = isVideo ? 24 : 18
    const clipY = laneY + (laneH - clipH) / 2
    let clipX = 36
    for (let k = 0; k < clipCount; k++) {
      const cw = isVideo ? 55 + seededRandom() * 125 : 70 + seededRandom() * 110
      if (clipX >= width) break
      const vw = Math.min(cw, width - clipX)
      ctx.fillStyle = isVideo ? rgba(c.accent, 0.4) : rgba(c.fg, 0.2)
      ctx.fillRect(clipX, clipY, vw, clipH)
      ctx.beginPath(); ctx.moveTo(clipX, clipY); ctx.lineTo(clipX + vw, clipY)
      ctx.strokeStyle = isVideo ? rgba(c.accent2, 0.55) : rgba(c.fg, 0.35)
      ctx.lineWidth = 1; ctx.stroke()
      if (isVideo) {
        ctx.beginPath()
        for (let lx = clipX - clipH; lx < clipX + vw; lx += 8) {
          ctx.moveTo(lx, clipY + clipH); ctx.lineTo(lx + clipH, clipY)
        }
        ctx.strokeStyle = rgba(c.fg, 0.07); ctx.lineWidth = 1; ctx.stroke()
      } else {
        const cy2 = clipY + clipH / 2
        const phase = seededRandom() * Math.PI * 2
        const freq = 0.18 + seededRandom() * 0.12
        ctx.beginPath()
        for (let px = clipX + 2; px < clipX + vw - 2; px += 2) {
          const env = Math.sin(((px - clipX) / vw) * Math.PI)
          const y = cy2 + Math.sin(px * freq + phase) * clipH * 0.38 * env
          if (px === clipX + 2) {
            ctx.moveTo(px, y)
          } else {
            ctx.lineTo(px, y)
          }
        }
        ctx.strokeStyle = rgba(c.fg, 0.75); ctx.lineWidth = 1; ctx.stroke()
      }
      clipX += vw + 6 + seededRandom() * 12
    }
  }
}

// ---------------------------------------------------------------------------
// VERTEX
// ---------------------------------------------------------------------------
const vert = /* glsl */`
attribute vec2 position;
attribute vec2 uv;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

// ---------------------------------------------------------------------------
// FRAGMENT: blob líquido via metaballs + gradient noise. Cores vêm de uniforms.
// ---------------------------------------------------------------------------
const frag = /* glsl */`
precision highp float;

varying vec2 vUv;

uniform vec2  uResolution;
uniform vec2  uMouse;
uniform vec2  uVelocity;
uniform float uSpeed;
uniform float uTime;
uniform vec3  uAccent;
uniform vec3  uAccent2;
uniform sampler2D uTimeline;

vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float gnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(dot(hash2(i + vec2(0,0)), f - vec2(0,0)),
        dot(hash2(i + vec2(1,0)), f - vec2(1,0)), u.x),
    mix(dot(hash2(i + vec2(0,1)), f - vec2(0,1)),
        dot(hash2(i + vec2(1,1)), f - vec2(1,1)), u.x),
    u.y
  );
}

float softNoise(vec2 p) {
  return gnoise(p) * 0.6 + gnoise(p * 2.1 + 5.3) * 0.4;
}

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5*(b-a)/k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Gradiente líquido entre os dois tons do acento
vec3 liquidColor(float t) {
  float k = 0.5 + 0.5 * sin(6.28318 * t);
  return mix(uAccent, uAccent2, k);
}

void main() {
  vec2 px = vUv * uResolution;

  // Distorção suave de borda
  float n = softNoise(px * 0.0045 + uTime * 0.08);
  vec2 pDist = px + n * 22.0;

  // --- Metaballs ---
  float field = 1e6;

  // Central: maior, cresce levemente com velocidade
  float centralR = 60.0 + uSpeed * 20.0;
  field = smin(field, length(pDist - uMouse) - centralR, 42.0);

  // 5 satélites orbitando: criam lóbulos de ameba
  for (int i = 0; i < 5; i++) {
    float fi       = float(i);
    float orbitR   = 26.0 + fi * 7.0;
    float ballR    = 32.0 - fi * 2.5;
    float angSpeed = 0.28 + fi * 0.09;
    float ang = uTime * angSpeed + fi * (6.28318 / 5.0);

    // Deformação de velocidade: blob vira gota quando em movimento
    vec2 orbitDir = vec2(cos(ang), sin(ang));
    float along   = dot(orbitDir, uVelocity);
    float stretch = 1.0 + uSpeed * 0.55;
    vec2 offset   = orbitDir * orbitR * (1.0 + along * uSpeed * 0.5);
    offset *= vec2(stretch, 1.0 / max(stretch, 0.5));

    vec2 center = uMouse + offset;
    field = smin(field, length(pDist - center) - ballR, 38.0);
  }

  // Máscara suave
  float blobMask = 1.0 - smoothstep(-6.0, 20.0, field);
  blobMask = pow(blobMask, 1.1);

  // Timeline revelada pelo blob
  vec2 tlUv  = vec2(vUv.x, 1.0 - vUv.y);
  vec4 tl    = texture2D(uTimeline, tlUv);
  float tlAlpha = tl.a * blobMask * 0.88;

  // Cor líquida com highlight especular
  float colorT = uTime * 0.18 + n * 0.35;
  vec3 liqCol  = liquidColor(colorT);
  float spec   = smoothstep(0.3, 0.8, n * 0.5 + 0.5);
  liqCol       = mix(liqCol, mix(uAccent2, vec3(1.0), 0.6), spec * 0.35);

  float plasmaA = blobMask * 0.78;

  vec3 col  = liqCol * plasmaA;
  col       = mix(col, tl.rgb, tlAlpha * 0.80);
  float alpha = max(plasmaA, tlAlpha);

  gl_FragColor = vec4(col, alpha);
}
`

// ---------------------------------------------------------------------------
// Componente
// ---------------------------------------------------------------------------
export default function LiquidReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement
    if (!parent) return

    // ---- Trail canvas (2D), fica ATRÁS do canvas WebGL ---------------------
    // Acumula os frames do WebGL com decay e cria um rastro orgânico
    const trailCanvas = document.createElement('canvas')
    trailCanvas.setAttribute('aria-hidden', 'true')
    trailCanvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1'
    parent.appendChild(trailCanvas)
    const trailCtx = trailCanvas.getContext('2d')

    // WebGL canvas fica na frente (z-index:2): só o frame atual
    canvas.style.zIndex = '2'

    // ---- OGL renderer -------------------------------------------------------
    const renderer = new Renderer({
      canvas,
      alpha: true,
      depth: false,
      antialias: false,
      webgl: 1,
      dpr: Math.min(window.devicePixelRatio, 2),
    })
    const gl = renderer.gl
    gl.clearColor(0, 0, 0, 0)

    // ---- Timeline texture ---------------------------------------------------
    const tlCanvas = document.createElement('canvas')
    const tlTex = new Texture(gl, {
      image: tlCanvas,
      flipY: false,
      generateMipmaps: false,
    })

    // ---- Uniforms -----------------------------------------------------------
    const uniforms = {
      uResolution: { value: [1, 1] as number[] },
      uMouse:      { value: [0, 0] as number[] },
      uVelocity:   { value: [0, 0] as number[] },
      uSpeed:      { value: 0 },
      uTime:       { value: 0 },
      uAccent:     { value: [1, 1, 1] as number[] },
      uAccent2:    { value: [1, 1, 1] as number[] },
      uTimeline:   { value: tlTex },
    }

    const program  = new Program(gl, { vertex: vert, fragment: frag, uniforms })
    const geometry = new Triangle(gl)
    const mesh     = new Mesh(gl, { geometry, program })

    // Relê os tokens do tema e redesenha a timeline
    const applyTheme = () => {
      const colors = readThemeColors()
      uniforms.uAccent.value  = [colors.accent.r / 255, colors.accent.g / 255, colors.accent.b / 255]
      uniforms.uAccent2.value = [colors.accent2.r / 255, colors.accent2.g / 255, colors.accent2.b / 255]
      drawTimeline(tlCanvas, colors)
      tlTex.needsUpdate = true
    }

    // ---- Mouse state --------------------------------------------------------
    let mouseX = -200.0,  mouseY = 400.0
    let targetX = -200.0, targetY = 400.0
    let prevMX  = -200.0, prevMY  = 400.0
    let smoothVX = 0,     smoothVY = 0
    let hasPointer = false
    const coarse = window.matchMedia('(pointer: coarse)').matches

    const onMove = (e: MouseEvent) => {
      if (coarse) return
      hasPointer = true
      const rect = parent.getBoundingClientRect()
      targetX = e.clientX - rect.left
      targetY = rect.height - (e.clientY - rect.top) // Y-up para o shader
    }
    window.addEventListener('mousemove', onMove)

    // ---- Resize -------------------------------------------------------------
    const onResize = () => {
      const rect = parent.getBoundingClientRect()
      renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height))

      const rw = renderer.width
      const rh = renderer.height

      trailCanvas.width = rw; trailCanvas.height = rh
      tlCanvas.width = rw;    tlCanvas.height = rh
      applyTheme()

      uniforms.uResolution.value = [rw, rh]

      if (!hasPointer) {
        targetX = -200; targetY = rh * 0.5
        mouseX  = -200; mouseY  = rh * 0.5
      }
    }
    const ro = new ResizeObserver(onResize)
    ro.observe(parent)
    onResize()

    // Troca de tema: o ThemeProvider muda data-theme no <html>
    const themeObserver = new MutationObserver(applyTheme)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    // ---- Visibilidade: pausa com aba oculta ou hero fora da tela ----------
    let raf = 0
    let tabVisible = !document.hidden
    let heroVisible = true

    const onVis = () => { tabVisible = !document.hidden }
    document.addEventListener('visibilitychange', onVis)

    const io = new IntersectionObserver(([entry]) => { heroVisible = entry.isIntersecting })
    io.observe(parent)

    // ---- Loop ---------------------------------------------------------------
    const startTime = performance.now()
    let lastNow = startTime

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!tabVisible || !heroVisible) { lastNow = now; return }

      const t  = (now - startTime) / 1000
      const dt = Math.min((now - lastNow) / 1000, 0.05)
      lastNow  = now

      // Mobile / sem pointer: drift autônomo
      if (coarse || !hasPointer) {
        const W = uniforms.uResolution.value[0]
        const H = uniforms.uResolution.value[1]
        targetX = W * (0.5 + Math.sin(t * 0.21) * 0.20)
        targetY = H * (0.5 + Math.cos(t * 0.16) * 0.14)
      }

      // Lerp com peso de líquido
      const lf = 1 - Math.pow(0.012, dt)
      mouseX += (targetX - mouseX) * lf
      mouseY += (targetY - mouseY) * lf

      // Velocidade
      const rawVX = dt > 0.001 ? (mouseX - prevMX) / dt : 0
      const rawVY = dt > 0.001 ? (mouseY - prevMY) / dt : 0
      prevMX = mouseX; prevMY = mouseY

      const vs = 1 - Math.pow(0.04, dt)
      smoothVX += (rawVX - smoothVX) * vs
      smoothVY += (rawVY - smoothVY) * vs

      const speed   = Math.sqrt(smoothVX * smoothVX + smoothVY * smoothVY)
      const speedN  = Math.min(speed / 800, 1.0)
      const velDirX = speed > 0.5 ? smoothVX / speed : 0
      const velDirY = speed > 0.5 ? smoothVY / speed : 0

      uniforms.uTime.value     = t
      uniforms.uMouse.value    = [mouseX, mouseY]
      uniforms.uVelocity.value = [velDirX, velDirY]
      uniforms.uSpeed.value    = speedN

      // 1. Renderiza o frame atual no canvas WebGL
      renderer.render({ scene: mesh, frustumCull: false, sort: false })

      // 2. Trail: apaga ~20% do que já existe e estampa o frame atual por cima
      if (trailCtx) {
        const tw = trailCanvas.width
        const th = trailCanvas.height
        trailCtx.globalCompositeOperation = 'destination-out'
        trailCtx.fillStyle = 'rgba(0, 0, 0, 0.2)'
        trailCtx.fillRect(0, 0, tw, th)
        trailCtx.globalCompositeOperation = 'source-over'
        trailCtx.globalAlpha = 0.65
        trailCtx.drawImage(canvas, 0, 0, tw, th)
        trailCtx.globalAlpha = 1
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      themeObserver.disconnect()
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('visibilitychange', onVis)
      if (trailCanvas.parentElement) trailCanvas.parentElement.removeChild(trailCanvas)
      gl.deleteTexture(tlTex.texture)
      program.remove()
      geometry.remove()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  )
}
