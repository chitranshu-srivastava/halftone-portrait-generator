# Halftone Portrait Generator

A web application that converts portrait images into artistic halftone dot matrix effects. Upload any image and transform it into a stylized halftone pattern reminiscent of vintage newspaper printing techniques.

- **High Performance**: Optimized canvas rendering with chunked processing

## Technology Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Runtime**: Bun
- **Canvas API**: HTML5 Canvas for image processing
- **Styling**: CSS3 with modern layouts

## Installation

1. Clone the repository:
```bash
git clone https://github.com/chitranshu-srivastava/halftone-portrait-generator
cd halftone-portrait-generator
```

2. Install dependencies:
```bash
bun install
```

## Usage

### Development
```bash
bun run dev
```
Open [http://localhost:5173](http://localhost:5173) to view the application.

### Production Build
```bash
bun run build
```

### Preview Production Build
```bash
bun run preview
```

## How It Works

The halftone effect is achieved through:

1. **Image Processing**: Converts uploaded images to grayscale using luminance values
2. **Dot Generation**: Creates a grid of circular dots whose size varies based on pixel brightness
3. **Contrast Enhancement**: Applies adjustable contrast to improve visual impact
4. **Chunked Rendering**: Processes images in chunks for smooth performance on large files

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── components/
│   ├── HalftoneCanvas.tsx  # Canvas component for halftone rendering
│   ├── ImageUpload.tsx     # Image upload interface
│   └── *.css              # Component styles
├── utils/
│   └── halftoneConverter.ts # Core halftone conversion algorithm
└── main.tsx               # Application entry point
```

## Performance Notes

- Images are automatically resized to a maximum of 800px for optimal performance
- Processing is done asynchronously with `requestAnimationFrame` to maintain UI responsiveness
- Memory usage is optimized through efficient canvas operations
