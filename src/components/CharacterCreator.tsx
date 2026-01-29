import { useState, useRef, useEffect } from 'react'

interface CharacterCreatorProps {
  username: string
  onCreateCharacter: (avatar: string) => void
}

export default function CharacterCreator({ username, onCreateCharacter }: CharacterCreatorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [brushColor, setBrushColor] = useState('#000000')
  const [brushSize, setBrushSize] = useState(5)
  const [isEraser, setIsEraser] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    draw(e)
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas || !isDrawing) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineWidth = brushSize
    ctx.lineCap = 'round'
    ctx.strokeStyle = isEraser ? '#ffffff' : brushColor

    ctx.lineTo(x, y)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const handleConfirm = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const avatar = canvas.toDataURL('image/png')
    onCreateCharacter(avatar)
  }

  const colors = [
    '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
    '#ffff00', '#ff00ff', '#00ffff', '#ff8800', '#8800ff'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">
          创建你的角色
        </h1>
        <p className="text-center text-gray-600 mb-6">
          欢迎，{username}！请在下方画板上绘制你的角色
        </p>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <div className="border-4 border-gray-300 rounded-lg overflow-hidden shadow-inner bg-white">
              <canvas
                ref={canvasRef}
                width={400}
                height={400}
                onMouseDown={startDrawing}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onMouseMove={draw}
                className="cursor-crosshair w-full"
              />
            </div>
          </div>

          <div className="flex-1 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-700">画笔颜色</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setBrushColor(color)
                      setIsEraser(false)
                    }}
                    title={`选择颜色 ${color}`}
                    className={`w-10 h-10 rounded-full border-2 transition transform hover:scale-110 ${
                      brushColor === color && !isEraser ? 'border-gray-800 scale-110' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3 text-gray-700">画笔大小</h3>
              <input
                type="range"
                min="1"
                max="30"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full"
                title="调整画笔大小"
                aria-label="画笔大小"
              />
              <div className="text-center text-gray-600 mt-1">{brushSize}px</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setIsEraser(false)}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
                  !isEraser ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                画笔
              </button>
              <button
                onClick={() => setIsEraser(true)}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition ${
                  isEraser ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                橡皮擦
              </button>
            </div>

            <button
              onClick={clearCanvas}
              className="w-full py-3 px-4 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition"
            >
              清空画布
            </button>

            <button
              onClick={handleConfirm}
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition transform hover:scale-105 active:scale-95"
            >
              确认并进入游戏
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
