import { useEffect, useRef, useState } from 'react'
import { experience } from '../content'

// The year each role ended, or began if it is the current one
const roleYear = role => role.dates.match(/\d{4}/g).at(-1)
const years = [...new Set(experience.flatMap(job => job.roles.map(roleYear)))]

const Experience = () => {
  const section = useRef(null)
  const [year, setYear] = useState(years[0])

  // The role crossing the middle of the screen sets the year
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setYear(entry.target.dataset.year)
    }), { rootMargin: '-50% 0px -50% 0px' })
    section.current.querySelectorAll('[data-year]').forEach(role => observer.observe(role))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="wrap section" ref={section}>
      <div className="years" aria-hidden="true"><div>
        <span style={{ transform: `translateY(${years.indexOf(year) * -100}%)` }}>{years.map(item => <b key={item}>{item}</b>)}</span>
      </div></div>
      <h2 data-reveal>From intern to senior engineer</h2>
      {experience.map(job => (
        <article className="job" key={job.company}>
          <header data-reveal>
            <h3>{job.company}</h3>
            <p>{job.span}<br />{job.place}</p>
            {job.tech.length > 0 && <ul className="chips" aria-label="Technologies">{job.tech.map(item => <li key={item}>{item}</li>)}</ul>}
          </header>
          <ol className="roles">
            {job.roles.map(role => (
              <li key={role.title} data-reveal data-year={roleYear(role)}>
                <div className="role-title"><h4>{role.title}</h4><p>{role.dates}</p></div>
                <dl>
                  {role.work.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}
                </dl>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </section>
  )
}

export default Experience
