import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

const stages = [
  ['2020', 'Started B.Tech at NSUT, Delhi'],
  ['2023', 'Web development intern, Techwize 360'],
  ['2024', 'Software engineer intern, OYO'],
  ['2024', 'Software Development Engineer I, OYO'],
  ['2026', 'Senior SDE I, OYO'],
]
const last = stages.length - 1

// One building per stage, each taller than the one before: x, width, height, window columns
const buildings = [[20, 92, 120, 2], [126, 104, 200, 3], [244, 112, 290, 3], [370, 122, 390, 3], [506, 150, 520, 4]]

const Skyline = ({ step }) => (
  <svg viewBox="0 0 680 600" preserveAspectRatio="xMidYMax slice">
    {buildings.map(([x, width, height, columns], i) => (
      <g key={x} className="tower" data-on={i <= step} data-now={i === step}>
        <rect x={x} y={600 - height} width={width} height={height} />
        {Array.from({ length: columns * Math.floor((height - 30) / 42) }, (_, n) => (
          <rect key={n} className="pane" x={x + 16 + (n % columns) * ((width - 14) / columns)} y={600 - height + 20 + Math.floor(n / columns) * 42} width="16" height="22" data-lit={(n * 5 + i) % 3 !== 0} />
        ))}
      </g>
    ))}
  </svg>
)

const Journey = () => {
  const [step, setStep] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? last : 0))
  const [playing, setPlaying] = useState(true)
  const art = useRef(null)

  const replay = () => {
    setPlaying(true)
    setStep(0)
  }

  // The skyline sits behind the hero text, so listen on the whole block; links, buttons and text selection still work
  useEffect(() => {
    const block = art.current.parentElement
    const onClick = event => {
      if (!event.target.closest('a, button') && getSelection().isCollapsed) replay()
    }
    block.addEventListener('click', onClick)
    return () => block.removeEventListener('click', onClick)
  }, [])

  // Plays from student to today, then rests until replayed
  useEffect(() => {
    if (!playing || step === last) return
    const timer = setTimeout(() => setStep(step + 1), 1700)
    return () => clearTimeout(timer)
  }, [step, playing])

  return (
    <>
      <div className="journey" ref={art} aria-hidden="true"><Skyline step={step} /></div>
      <div className="journey-steps">
        <p><b>{stages[step][0]}</b> {stages[step][1]}</p>
        <div className="journey-controls">
          <div className="bars" role="group" aria-label="Career stages">
            {stages.map(([year, name], i) => (
              <button key={name} type="button" aria-label={`${year}: ${name}`} aria-pressed={i === step} data-on={i <= step} onClick={() => { setPlaying(false); setStep(i) }} />
            ))}
          </div>
          <button className="replay" type="button" data-ready={step === last || !playing} onClick={replay}><Icon name="replay" /> Replay</button>
        </div>
      </div>
    </>
  )
}

export default Journey
