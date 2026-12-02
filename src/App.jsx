import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="container">
      <h1>Wangzhan 静态站点已部署</h1>
      <p>Vite + React + GitHub Pages 自动部署流程已打通。</p>
      <button onClick={() => setCount((c) => c + 1)}>
        点击测试交互: {count}
      </button>
    </main>
  )
}

export default App
