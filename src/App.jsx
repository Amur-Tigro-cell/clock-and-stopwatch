import { useEffect, useRef, useState } from 'react'
import './App.css'

function formatStopwatch(ms) {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const centiseconds = Math.floor((ms % 1000) / 10)

  const two = (value) => String(value).padStart(2, '0')
  return `${two(minutes)}:${two(seconds)}.${two(centiseconds)}`
}

function App() {
  const [now, setNow] = useState(() => new Date())
  const [elapsed, setElapsed] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const startRef = useRef(null)

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(tick)
  }, [])

  useEffect(() => {
    if (!isRunning) return undefined

    const startedAt = startRef.current ?? Date.now()
    const intervalId = setInterval(() => {
      setElapsed(Date.now() - startedAt)
    }, 50)

    return () => clearInterval(intervalId)
  }, [isRunning])

  const handleStart = () => {
    if (isRunning) return
    startRef.current = Date.now() - elapsed
    setIsRunning(true)
  }

  const handleStop = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setElapsed(0)
    startRef.current = null
  }

  const clockTime = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  const clockDate = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="eyebrow">Digital Clock & Stopwatch</p>
        <h1 className="title">Time </h1>
        <p className="lede">Live clock plus stopwatch with start, stop, and reset controls.</p>
      </header>

      <section className="grid">
        <article className="panel">
          <div className="panel-head">
            <span className="label">Digital Clock</span>
          </div>
          <div className="clock-display">{clockTime}</div>
          <div className="clock-date">{clockDate}</div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <span className="label">Stopwatch</span>
          </div>
          <div className="stopwatch-display">{formatStopwatch(elapsed)}</div>
          <div className="controls">
            <button className="ghost" onClick={handleStart} disabled={isRunning}>
              Start
            </button>
            <button className="ghost" onClick={handleStop} disabled={!isRunning}>
              Stop
            </button>
            <button className="solid" onClick={handleReset} disabled={elapsed === 0 && !isRunning}>
              Reset
            </button>
          </div>
        </article>
      </section>
    </main>
  )
}

export default App
