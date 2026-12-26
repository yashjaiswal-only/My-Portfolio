import { useEffect, useRef, useState } from 'react'

const COLUMNS = 7
const FLOORS = 8
const ROOMS = COLUMNS * FLOORS
const BASE_RATE = 80

const slabs = [
  { from: 0, width: 40, label: 'Base', add: 0 },
  { from: 40, width: 30, label: '+10%', add: 0.1 },
  { from: 70, width: 20, label: '+25%', add: 0.25 },
  { from: 90, width: 10, label: '+45%', add: 0.45 },
]

const times = [
  { id: 'day', label: 'Day', add: 0 },
  { id: 'evening', label: 'Evening', add: 0.05 },
  { id: 'night', label: 'Late night', add: -0.1 },
]

// 37 shares no factor with 56, so every room gets a unique, scattered place in the booking order
const rooms = Array.from({ length: ROOMS }, (_, i) => ({
  order: (i * 37 + 11) % ROOMS,
  x: 170 + (i % COLUMNS) * 34,
  y: 152 + Math.floor(i / COLUMNS) * 41,
  curtain: i % 3,
}))

const Scene = ({ booked, time }) => (
  <svg className="scene" data-time={time} viewBox="56 56 520 544" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="sky-day" x2="0" y2="1"><stop stopColor="#5b8db0" /><stop offset="1" stopColor="#d6e2dc" /></linearGradient>
      <linearGradient id="sky-evening" x2="0" y2="1"><stop stopColor="#3b4a68" /><stop offset=".55" stopColor="#8a6f86" /><stop offset="1" stopColor="#f0a57c" /></linearGradient>
      <linearGradient id="sky-night" x2="0" y2="1"><stop stopColor="#1a2338" /><stop offset="1" stopColor="#40506e" /></linearGradient>
      <linearGradient id="front" x2="1" y2="1"><stop stopColor="#565865" /><stop offset="1" stopColor="#3a3c47" /></linearGradient>
      <linearGradient id="lamp" x2="0" y2="1"><stop stopColor="#ffe3b4" /><stop offset="1" stopColor="#f7b566" /></linearGradient>
      <radialGradient id="pool"><stop stopColor="#ffc98a" stopOpacity=".5" /><stop offset="1" stopColor="#ffc98a" stopOpacity="0" /></radialGradient>
    </defs>
    <rect className="sky day" x="-1200" y="-600" width="3000" height="1200" fill="url(#sky-day)" />
    <rect className="sky evening" x="-1200" y="-600" width="3000" height="1200" fill="url(#sky-evening)" />
    <rect className="sky night" x="-1200" y="-600" width="3000" height="1200" fill="url(#sky-night)" />
    <circle className="orb" cx="508" cy="96" r="27" />
    {/* The city repeats sideways so wide, short screens still show the whole hotel */}
    {[-1200, -600, 0, 600, 1200].map(x => (
      <g key={x} transform={`translate(${x})`}>
        <path className="far" d="M0 390h46v-52h38v30h52v-74h44v96h250v-60h40v-46h52v70h36v-34h42v300H0Z" />
        <path className="near" d="M0 470h62v-44h54v26h44v148H0ZM470 600V438h48v-34h40v52h42v144Z" />
      </g>
    ))}

    <g transform="translate(414 126) skewY(16)">
      <rect width="72" height="500" fill="#2a2c35" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={12 + (i % 2) * 29} y={26 + Math.floor(i / 2) * 41} width="17" height="26" fill={(i * 5) % 7 < 2 ? '#c98f52' : '#0f1013'} />
      ))}
    </g>
    <rect x="152" y="126" width="262" height="440" fill="url(#front)" />
    <rect x="144" y="116" width="278" height="12" fill="#4a4b54" />
    <rect x="144" y="126" width="278" height="5" fill="#141519" />

    <g className="sign">
      <path d="M212 116V96M354 116V96M283 116V96" stroke="#5b5c66" strokeWidth="3" />
      <text x="283" y="98" textAnchor="middle">HOTEL</text>
    </g>

    {rooms.map(room => (
      <g key={room.order} transform={`translate(${room.x} ${room.y})`}>
        <rect width="22" height="28" fill="#121318" />
        <g className="light" data-on={room.order < booked}>
          <rect width="22" height="28" fill="url(#lamp)" />
          {room.curtain === 0 && <path d="M0 0h7q0 16-7 28ZM22 0h-7q0 16 7 28Z" fill="#c9803f" />}
          {room.curtain === 1 && <path d="M0 0h22v9H0Z" fill="#dc9a55" />}
        </g>
        <rect x="-2" y="28" width="26" height="3" fill="#54555f" />
      </g>
    ))}

    <rect x="152" y="488" width="262" height="78" fill="#1a1b20" />
    <rect x="166" y="502" width="72" height="64" fill="url(#lamp)" opacity=".85" />
    <rect x="328" y="502" width="72" height="64" fill="url(#lamp)" opacity=".85" />
    <path d="M190 502v64M214 502v64M352 502v64M376 502v64" stroke="#1a1b20" strokeWidth="3" />
    <rect x="256" y="506" width="54" height="60" fill="#ffe3b4" />
    <path d="M283 506v60" stroke="#1a1b20" strokeWidth="3" />
    <path d="M238 490h90l10 14H228Z" fill="#a8543c" />
    <path d="M283 490h45l10 14h-55Z" fill="#8a4230" />
    <rect x="-1200" y="566" width="3000" height="34" fill="#0f1014" />
    <ellipse cx="283" cy="574" rx="190" ry="22" fill="url(#pool)" />
    {[[96, 1], [540, 1.15]].map(([x, s]) => (
      <g key={x} transform={`translate(${x} 568) scale(${s})`}>
        <path d="M-3 0h6v-46h-6Z" fill="#0c0d10" />
        <path d="M0-120c22 0 34 22 30 40 12 14 2 40-18 40h-26c-20 0-28-24-16-40-4-20 8-40 30-40Z" fill="#1b2422" />
        <path d="M0-120c22 0 34 22 30 40 12 14 2 40-18 40H2c14-20 14-54-2-80Z" fill="#131a19" />
      </g>
    ))}
  </svg>
)

const Hotel = ({ theme }) => {
  const [booked, setBooked] = useState(() => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 41 : 6))
  const [time, setTime] = useState(theme === 'light' ? 'day' : 'evening')
  const intro = useRef(0)
  const figure = useRef(null)
  const touched = useRef(false)

  // Light mode is daytime at the hotel, dark mode is evening
  useEffect(() => setTime(theme === 'light' ? 'day' : 'evening'), [theme])

  // Rooms fill once, when most of the hotel is on screen; touching the slider takes over
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (touched.current) return
      intro.current = setInterval(() => {
        setBooked(count => {
          if (count >= 41) {
            clearInterval(intro.current)
            return count
          }
          return count + 1
        })
      }, 55)
    }, { threshold: 0.6 })
    observer.observe(figure.current)
    return () => {
      observer.disconnect()
      clearInterval(intro.current)
    }
  }, [])

  const occupancy = (booked / ROOMS) * 100
  const slab = slabs.findLast(item => occupancy >= item.from)
  const rate = Math.round(BASE_RATE * (1 + slab.add) * (1 + times.find(item => item.id === time).add))

  return (
    <figure className="hotel" ref={figure}>
      <Scene booked={booked} time={time} />
      <div className="desk">
        <div className="rate">
          <output htmlFor="rooms" aria-label="Rate per night"><b>${rate}</b> a night</output>
          <span>{booked} of {ROOMS} booked</span>
        </div>
        <div className="occupancy">
          <input
            id="rooms" type="range" min="0" max={ROOMS} value={booked}
            aria-label="Rooms booked" aria-valuetext={`${booked} of ${ROOMS} rooms, $${rate} a night`}
            style={{ '--fill': `${occupancy}%` }}
            onChange={event => { touched.current = true; clearInterval(intro.current); setBooked(Number(event.target.value)) }}
          />
          <div className="slabs" aria-hidden="true">
            {slabs.map(item => <span key={item.from} data-on={item === slab} style={{ flexGrow: item.width }}>{item.label}</span>)}
          </div>
        </div>
        <fieldset className="times">
          <legend className="sr-only">Time of day</legend>
          {times.map(item => (
            <label key={item.id}>
              <input type="radio" name="time" value={item.id} checked={time === item.id} onChange={() => setTime(item.id)} />
              <span>{item.label}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <figcaption>Try it: a toy version of the occupancy and time-of-day pricing I design. Rates and rules are made up.</figcaption>
    </figure>
  )
}

export default Hotel
