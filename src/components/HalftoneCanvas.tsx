import React, { useRef, useEffect, useState } from 'react'
import { convertToHalftone } from '../utils/halftoneConverter'
import './HalftoneCanvas.css'

interface HalftoneCanvasProps {
  image: HTMLImageElement
  isProcessing: boolean
  setIsProcessing: (processing: boolean) => void
}

const HalftoneCanvas: React.FC<HalftoneCanvasProps> = ({ 
  image, 
  isProcessing, 
  setIsProcessing 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dotSize, setDotSize] = useState(4)
  const [contrast, setContrast] = useState(1.2)

  useEffect(() => {
    if (image && canvasRef.current) {
      processImage()
    }
  }, [image, dotSize, contrast])

  const processImage = async () => {
    if (!canvasRef.current) return
    
    setIsProcessing(true)
    
    try {
      await convertToHalftone(image, canvasRef.current, {
        dotSize,
        contrast,
        invert: false
      })
    } catch (error) {
      console.error('Error processing image:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const downloadImage = () => {
    if (!canvasRef.current) return
    
    const link = document.createElement('a')
    link.download = 'halftone-portrait.png'
    link.href = canvasRef.current.toDataURL()
    link.click()
  }

  return (
    <div className="halftone-canvas-container">
      <div className="controls">
        <div className="control-group">
          <label htmlFor="dot-size">Dot Size: {dotSize}px</label>
          <input
            id="dot-size"
            type="range"
            min="2"
            max="8"
            value={dotSize}
            onChange={(e) => setDotSize(Number(e.target.value))}
            disabled={isProcessing}
          />
        </div>
        
        <div className="control-group">
          <label htmlFor="contrast">Contrast: {contrast.toFixed(1)}</label>
          <input
            id="contrast"
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={contrast}
            onChange={(e) => setContrast(Number(e.target.value))}
            disabled={isProcessing}
          />
        </div>
        
        <button 
          onClick={downloadImage} 
          disabled={isProcessing}
          className="download-btn"
        >
          Download
        </button>
      </div>
      
      <div className="canvas-wrapper">
        <canvas 
          ref={canvasRef}
          className={isProcessing ? 'processing' : ''}
        />
        {isProcessing && (
          <div className="processing-overlay">
            <div className="processing-spinner"></div>
            <p>Processing...</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default HalftoneCanvas