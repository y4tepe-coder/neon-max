/** A rectilinear camera for the 2:1 equirectangular Cycles captures.
 * All angles in radians. Yaw increases to the right, pitch upwards.
 * Nothing is drawn between inputs. A separate canvas is used after context loss.
 */
export type Aim = { yaw: number; pitch: number; zoom: number }
type Draw = (aim: Aim, fast?: boolean) => void
export type Surface = {
  draw: Draw
  change: (image: HTMLImageElement) => void
  close: () => void
  high: boolean
}
export const limit = (x: number, min: number, max: number) => Math.min(Math.max(x, min), max)
export const distance = (w: number, h: number, zoom: number) => Math.max(0.5 * w, 0.507 * h) * zoom
const pi = Math.PI
function resize(canvas: HTMLCanvasElement, max: number) {
  const width = Math.max(2, canvas.clientWidth),
    height = Math.max(2, canvas.clientHeight)
  const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(max / (width * height)))
  const w = Math.round(width * dpr),
    h = Math.round(height * dpr)
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w
    canvas.height = h
  }
  return { w, h }
}
function webgl(element: HTMLCanvasElement): Surface | null {
  const gl = element.getContext('webgl2', {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
  })
  if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 2880) return null
  const program = gl.createProgram()
  if (!program) return null
  function shader(type: number, body: string) {
    const node = gl!.createShader(type)
    if (!node) throw Error('Shader')
    gl!.shaderSource(node, '#version 300 es\n' + body)
    gl!.compileShader(node)
    gl!.attachShader(program!, node)
    gl!.deleteShader(node)
  }
  shader(
    gl.VERTEX_SHADER,
    `
    void main(){
      gl_Position=vec4(gl_VertexID==1?3.0:-1.0,gl_VertexID==2?3.0:-1.0,0.,1.);
    }`,
  )
  shader(
    gl.FRAGMENT_SHADER,
    `
    precision highp float;
    uniform vec4 lens;
    uniform vec3 screenBox;
    uniform sampler2D fullView;
    out vec4 color;
    void main(){
      vec2 v=(gl_FragCoord.xy-screenBox.xy*.5)*screenBox.z;
      float f=lens.y-v.y*lens.x;
      float r=(lens.x+v.y*lens.y)*inversesqrt(1.+dot(v,v));
      vec2 uv=vec2(.5+(lens.z+atan(v.x,f))*.1591549431,.5-asin(clamp(r,-1.,1.))*.3183098862);
      color=textureLod(fullView,uv,lens.w);
    }`,
  )
  gl.linkProgram(program)
  const tex = gl.createTexture()
  if (!tex || !gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    gl.deleteTexture(tex)
    return null
  }
  gl.useProgram(program)
  const lens = gl.getUniformLocation(program, 'lens')
  const screen = gl.getUniformLocation(program, 'screenBox')
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  let sourceWidth = 0
  return {
    high: gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 5760,
    change(image) {
      sourceWidth = image.naturalWidth
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
      gl.generateMipmap(gl.TEXTURE_2D)
      if (gl.getError() !== gl.NO_ERROR) throw Error('Speicher')
    },
    draw({ yaw, pitch, zoom }) {
      if (!sourceWidth) return
      const { w, h } = resize(element, 3200000)
      const dist = distance(w, h, zoom)
      gl.viewport(0, 0, w, h)
      gl.uniform4f(
        lens,
        Math.sin(pitch),
        Math.cos(pitch),
        yaw,
        Math.max(0, Math.log2(sourceWidth / (2 * pi * dist)) - 0.57),
      )
      gl.uniform3f(screen, w, h, 1 / dist)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    close() {
      gl.deleteTexture(tex)
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    },
  }
}

// Reproject the same equirectangular image on devices without working WebGL.
// During gestures, a smaller raster avoids blocking touch events.
export function sample(
  data: Uint8ClampedArray,
  sw: number,
  pixels: Uint8ClampedArray,
  w: number,
  h: number,
  aim: Aim,
  fast: boolean,
) {
  const sh = sw >> 1
  const coverage = sw / (2 * pi)
  const inv = 1 / distance(w, h, aim.zoom),
    s = Math.sin(aim.pitch),
    c = Math.cos(aim.pitch)
  const sx = (aim.yaw + pi) * coverage - 0.5
  const center = sh * 0.5 - 0.5
  const out = new Uint32Array(pixels.buffer, pixels.byteOffset, w * h)
  const source = new Uint32Array(data.buffer, data.byteOffset, sw * sh)
  let index = 0
  for (let j = 0; j < h; j++) {
    const y = (h * 0.5 - j - 0.5) * inv
    const up = y * c + s,
      forward = c - y * s,
      base = 1 + y * y
    for (let i = 0; i < w; i++, index++) {
      const x = (i + 0.5 - w * 0.5) * inv
      let u = sx + coverage * Math.atan2(x, forward)
      u -= Math.floor(u / sw) * sw
      const v = limit(
        center - coverage * Math.asin(limit(up / Math.sqrt(base + x * x), -1, 1)),
        0,
        sh - 1.001,
      )
      if (fast) {
        out[index] = source[Math.round(v) * sw + (Math.round(u) % sw)]
        continue
      }
      const ix = u | 0,
        iz = v | 0
      const ax = u - ix,
        ay = v - iz
      const a = (iz * sw + ix) * 4,
        b = ix === sw - 1 ? iz * sw * 4 : a + 4
      const stride = 4 * sw
      for (let ch = 0; ch < 3; ch++) {
        const north = data[a + ch] + ax * (data[b + ch] - data[a + ch])
        const south = data[a + stride + ch] + ax * (data[b + stride + ch] - data[a + stride + ch])
        pixels[index * 4 + ch] = north + ay * (south - north)
      }
      pixels[index * 4 + 3] = 255
    }
  }
}
function cpu(element: HTMLCanvasElement): Surface {
  const ctx = element.getContext('2d', { alpha: false })
  if (!ctx) throw Error('Canvas')
  let bitmap: ImageData | undefined
  return {
    high: false,
    change(image) {
      const copy = document.createElement('canvas')
      const width = Math.min(2880, image.naturalWidth),
        h = width / 2
      copy.width = width
      copy.height = h
      const read = copy.getContext('2d', { alpha: false, willReadFrequently: true })
      if (!read) throw Error('Canvas')
      read.drawImage(image, 0, 0, width, h)
      bitmap = read.getImageData(0, 0, width, h)
      copy.width = copy.height = 1
    },
    draw(aim, fast = false) {
      if (!bitmap) return
      const { w, h } = resize(element, fast ? 156000 : 1040000)
      const output = ctx.createImageData(w, h)
      sample(bitmap.data, bitmap.width, output.data, w, h, aim, fast)
      ctx.putImageData(output, 0, 0)
    },
    close() {
      bitmap = undefined
      element.width = element.height = 1
    },
  }
}

export function makeSurface(container: HTMLElement, lost: () => void, forceCPU = false): Surface {
  let element = document.createElement('canvas')
  let painter: Surface | null = null
  if (!forceCPU) {
    try {
      painter = webgl(element)
    } catch {
      painter = null
    }
  }
  if (!painter) {
    element = document.createElement('canvas')
    painter = cpu(element)
  }
  container.replaceChildren(element)
  element.addEventListener('webglcontextlost', lost)
  return {
    high: painter.high,
    change: painter.change,
    draw: painter.draw,
    close() {
      element.removeEventListener('webglcontextlost', lost)
      painter?.close()
      element.remove()
    },
  }
}
