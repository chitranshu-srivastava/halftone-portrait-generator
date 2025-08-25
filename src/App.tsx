import React, { useState, useRef } from 'react'
import HalftoneCanvas from './components/HalftoneCanvas'
import ImageUpload from './components/ImageUpload'
import './App.css'

function App() {
  const [originalImage, setOriginalImage] = useState<HTMLImageElement | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImageSelect = (image: HTMLImageElement) => {
    setOriginalImage(image)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Halftone Portrait Generator</h1>
        <p>Convert your image into a digital halftone dot matrix portrait</p>
      </header>
      
      <main className="app-main">
        <div className="upload-section">
          <ImageUpload onImageSelect={handleImageSelect} />
        </div>
        
        {originalImage && (
          <div className="canvas-section">
            <HalftoneCanvas 
              image={originalImage} 
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
          </div>
        )}
      </main>
    </div>
  )
}

export default App