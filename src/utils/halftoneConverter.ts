export interface HalftoneOptions {
  dotSize: number
  contrast: number
  invert: boolean
}

export const convertToHalftone = async (
  image: HTMLImageElement, 
  outputCanvas: HTMLCanvasElement, 
  options: HalftoneOptions
): Promise<void> => {
  const { dotSize, contrast, invert } = options
  
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  const outputCtx = outputCanvas.getContext('2d')
  
  if (!ctx || !outputCtx) {
    throw new Error('Unable to get canvas context')
  }

  const maxSize = 800
  let { width, height } = image
  
  if (width > maxSize || height > maxSize) {
    const ratio = Math.min(maxSize / width, maxSize / height)
    width = Math.floor(width * ratio)
    height = Math.floor(height * ratio)
  }
  
  canvas.width = width
  canvas.height = height
  outputCanvas.width = width
  outputCanvas.height = height
  
  ctx.drawImage(image, 0, 0, width, height)
  
  const imageData = ctx.getImageData(0, 0, width, height)
  const data = imageData.data
  
  outputCtx.fillStyle = '#000000'
  outputCtx.fillRect(0, 0, width, height)
  
  const grayscaleData: number[] = []
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]
    const g = data[i + 1] 
    const b = data[i + 2]
    
    const gray = (r * 0.299 + g * 0.587 + b * 0.114)
    const adjustedGray = Math.min(255, Math.max(0, gray * contrast))
    grayscaleData.push(adjustedGray)
  }
  
  outputCtx.fillStyle = '#ffffff'
  
  const dotRadius = dotSize / 2
  const spacing = dotSize
  
  return new Promise((resolve) => {
    const processChunk = (startY: number, endY: number) => {
      for (let y = startY; y < endY; y += spacing) {
        for (let x = 0; x < width; x += spacing) {
          const centerX = x + dotRadius
          const centerY = y + dotRadius
          
          if (centerX >= width || centerY >= height) continue
          
          let avgBrightness = 0
          let pixelCount = 0
          
          const sampleSize = Math.max(1, Math.floor(dotSize / 2))
          
          for (let dy = -sampleSize; dy <= sampleSize; dy++) {
            for (let dx = -sampleSize; dx <= sampleSize; dx++) {
              const px = Math.floor(centerX + dx)
              const py = Math.floor(centerY + dy)
              
              if (px >= 0 && px < width && py >= 0 && py < height) {
                const index = py * width + px
                avgBrightness += grayscaleData[index] || 0
                pixelCount++
              }
            }
          }
          
          avgBrightness = pixelCount > 0 ? avgBrightness / pixelCount : 0
          
          const normalizedBrightness = invert ? (255 - avgBrightness) / 255 : avgBrightness / 255
          
          const threshold = 0.1
          if (normalizedBrightness > threshold) {
            const intensity = Math.pow(normalizedBrightness, 0.8)
            const currentDotRadius = dotRadius * intensity
            
            if (currentDotRadius > 0.5) {
              outputCtx.beginPath()
              outputCtx.arc(centerX, centerY, currentDotRadius, 0, 2 * Math.PI)
              outputCtx.fill()
            }
          }
        }
      }
    }
    
    const chunkSize = 50
    let currentY = 0
    
    const processNextChunk = () => {
      const endY = Math.min(currentY + chunkSize, height)
      processChunk(currentY, endY)
      currentY = endY
      
      if (currentY < height) {
        requestAnimationFrame(processNextChunk)
      } else {
        resolve()
      }
    }
    
    processNextChunk()
  })
}