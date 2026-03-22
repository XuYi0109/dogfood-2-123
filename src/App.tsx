import { useState } from 'react'
import ThreeScene from './components/ThreeScene'
import ErrorBoundary from './components/ErrorBoundary'

type HouseType = 'residence' | 'warehouse' | 'office'

function App() {
  const [houseType, setHouseType] = useState<HouseType>('residence')
  const [showFurniture, setShowFurniture] = useState(true)
  const [showWalls, setShowWalls] = useState(true)
  const [autoRotate, setAutoRotate] = useState(false)

  const houseTypes = [
    { value: 'residence', label: '住宅', icon: '🏠' },
    { value: 'warehouse', label: '仓库', icon: '🏭' },
    { value: 'office', label: '写字间', icon: '🏢' },
  ]

  return (
    <div className="w-full h-full flex flex-col bg-gray-900">
      <header className="bg-gray-800 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold text-center">3D房屋内部结构查看工具</h1>
      </header>
      
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 bg-gray-800 p-4 flex flex-col gap-4 overflow-y-auto">
          <div className="bg-gray-700 rounded-lg p-4">
            <h2 className="text-white font-semibold mb-3">房屋类型</h2>
            <div className="flex flex-col gap-2">
              {houseTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setHouseType(type.value as HouseType)}
                  className={`p-3 rounded-lg flex items-center gap-2 transition-all ${houseType === type.value ? 'bg-blue-600 text-white' : 'bg-gray-600 text-gray-200 hover:bg-gray-500'}`}
                >
                  <span className="text-xl">{type.icon}</span>
                  <span>{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gray-700 rounded-lg p-4">
            <h2 className="text-white font-semibold mb-3">显示选项</h2>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3 text-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showWalls}
                  onChange={(e) => setShowWalls(e.target.checked)}
                  className="w-5 h-5 rounded"
                />
                <span>显示墙体</span>
              </label>
              <label className="flex items-center gap-3 text-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showFurniture}
                  onChange={(e) => setShowFurniture(e.target.checked)}
                  className="w-5 h-5 rounded"
                />
                <span>显示家具</span>
              </label>
              <label className="flex items-center gap-3 text-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoRotate}
                  onChange={(e) => setAutoRotate(e.target.checked)}
                  className="w-5 h-5 rounded"
                />
                <span>自动旋转</span>
              </label>
            </div>
          </div>

          <div className="bg-gray-700 rounded-lg p-4 mt-auto">
            <h2 className="text-white font-semibold mb-3">操作说明</h2>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>🖱️ 左键拖动: 旋转视角</li>
              <li>🖱️ 右键拖动: 平移视角</li>
              <li>🖱️ 滚轮: 缩放</li>
            </ul>
          </div>
        </aside>

        <main className="flex-1 relative">
          <ErrorBoundary>
            <ThreeScene
              houseType={houseType}
              showFurniture={showFurniture}
              showWalls={showWalls}
              autoRotate={autoRotate}
            />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  )
}

export default App
