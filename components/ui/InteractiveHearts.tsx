'use client'

import { useEffect, useRef, useState } from 'react'

type Point = { x: number; y: number }

type ImageStatus = 'loading' | 'ready' | 'error'

const CHARACTER_RAMP = '#+-_. '
const LENS_RADIUS = 124

function getCoverCrop(sourceWidth: number, sourceHeight: number, width: number, height: number) {
  const sourceRatio = sourceWidth / sourceHeight
  const targetRatio = width / height

  if (sourceRatio > targetRatio) {
    const cropWidth = sourceHeight * targetRatio
    return {
      sx: (sourceWidth - cropWidth) / 2,
      sy: 0,
      sw: cropWidth,
      sh: sourceHeight,
    }
  }

  const cropHeight = sourceWidth / targetRatio
  return {
    sx: 0,
    sy: (sourceHeight - cropHeight) / 2,
    sw: sourceWidth,
    sh: cropHeight,
  }
}

export function InteractivePhotoReveal() {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const sampleCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const frameRef = useRef<number | null>(null)
  const targetRef = useRef<Point>({ x: 0, y: 0 })
  const lensRef = useRef({ x: 0, y: 0, opacity: 0 })
  const pointerActiveRef = useRef(false)
  const [imageStatus, setImageStatus] = useState<ImageStatus>('loading')

  useEffect(() => {
    const image = new Image()
    let usingBuiltInPlaceholder = false

    image.onload = () => {
      imageRef.current = image
      setImageStatus('ready')
    }
    image.onerror = () => {
      if (!usingBuiltInPlaceholder) {
        usingBuiltInPlaceholder = true
        image.src = '/auth-placeholder.svg'
        return
      }

      setImageStatus('error')
    }
    image.src = '/auth-placeholder.jpg'

    return () => {
      image.onload = null
      image.onerror = null
    }
  }, [])

  useEffect(() => {
    sampleCanvasRef.current = document.createElement('canvas')

    const host = hostRef.current
    if (!host) return

    const resizeObserver = new ResizeObserver(() => scheduleDraw())
    resizeObserver.observe(host)

    return () => {
      resizeObserver.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  useEffect(() => {
    if (imageStatus === 'ready') scheduleDraw()
  }, [imageStatus])

  const scheduleDraw = () => {
    if (frameRef.current === null) {
      frameRef.current = requestAnimationFrame(drawFrame)
    }
  }

  const drawFrame = () => {
    frameRef.current = null

    const host = hostRef.current
    const canvas = canvasRef.current
    const image = imageRef.current
    const sampleCanvas = sampleCanvasRef.current
    if (!host || !canvas || !image || !sampleCanvas) return

    const bounds = host.getBoundingClientRect()
    const width = Math.max(1, Math.floor(bounds.width))
    const height = Math.max(1, Math.floor(bounds.height))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    const context = canvas.getContext('2d')
    const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true })
    if (!context || !sampleContext) return

    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    context.clearRect(0, 0, width, height)
    context.fillStyle = '#111114'
    context.fillRect(0, 0, width, height)

    const columns = Math.max(34, Math.min(78, Math.floor(width / 12)))
    const rows = Math.max(22, Math.min(56, Math.floor(height / 16)))
    sampleCanvas.width = columns
    sampleCanvas.height = rows

    const crop = getCoverCrop(image.naturalWidth, image.naturalHeight, width, height)
    sampleContext.clearRect(0, 0, columns, rows)
    sampleContext.drawImage(image, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, columns, rows)

    const pixels = sampleContext.getImageData(0, 0, columns, rows).data
    const cellWidth = width / columns
    const cellHeight = height / rows
    const fontSize = Math.max(8, Math.min(cellWidth * 1.12, cellHeight * 0.85))

    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const pixelIndex = (row * columns + column) * 4
        const red = pixels[pixelIndex]
        const green = pixels[pixelIndex + 1]
        const blue = pixels[pixelIndex + 2]
        const luminance = (red * 0.2126 + green * 0.7152 + blue * 0.0722) / 255
        const character = CHARACTER_RAMP[Math.min(CHARACTER_RAMP.length - 1, Math.floor(luminance * CHARACTER_RAMP.length))]
        const shade = Math.round(72 + luminance * 158)

        context.fillStyle = `rgb(${shade}, ${shade}, ${Math.min(255, shade + 8)})`
        context.fillText(character, (column + 0.5) * cellWidth, (row + 0.54) * cellHeight)
      }
    }

    context.strokeStyle = 'rgba(255, 255, 255, 0.05)'
    context.lineWidth = 1
    for (let x = 0; x < width; x += 24) {
      context.beginPath()
      context.moveTo(x, 0)
      context.lineTo(x, height)
      context.stroke()
    }

    const lens = lensRef.current
    lens.opacity += ((pointerActiveRef.current ? 1 : 0) - lens.opacity) * 0.14

    if (lens.opacity > 0.01) {
      context.save()
      context.globalAlpha = lens.opacity
      context.drawImage(image, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, width, height)
      context.restore()
    }

    if (pointerActiveRef.current || lens.opacity > 0.01 && lens.opacity < 0.99) scheduleDraw()
  }

  const handlePointerEnter = () => {
    pointerActiveRef.current = true
    scheduleDraw()
  }

  const handlePointerLeave = () => {
    pointerActiveRef.current = false
    scheduleDraw()
  }

  return (
    <div
      ref={hostRef}
      className="relative h-full w-full overflow-hidden bg-[#111114]"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {imageStatus === 'ready' && (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="A grayscale terminal-style photo. Move your cursor or tap the panel to reveal it in color."
          className="block h-full w-full touch-manipulation"
        />
      )}

      {imageStatus === 'loading' && (
        <div className="flex h-full items-center justify-center text-sm text-gray-400">
          Loading visual…
        </div>
      )}

      {imageStatus === 'error' && (
        <div className="flex h-full items-center justify-center p-8 text-center">
          <div>
            <p className="font-medium text-white">Add your photo to continue</p>
            <p className="mt-2 text-sm leading-6 text-gray-400">
              Save your portrait as <code className="rounded bg-white/10 px-1.5 py-0.5 text-gray-200">public/auth-placeholder.jpg</code> to replace the built-in placeholder.
            </p>
          </div>
        </div>
      )}

      {imageStatus === 'ready' && (
        <div className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-xs text-white/75 backdrop-blur-sm">
          Hover or tap to reveal photo
        </div>
      )}
    </div>
  )
}
