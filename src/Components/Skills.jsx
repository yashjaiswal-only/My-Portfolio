import { skills } from '../content'

const Skills = () => (
  <section id="skills" className="wrap section">
    <h2 data-reveal>What I work with</h2>
    <dl className="skills">
      {skills.map(([name, items]) => (
        <div key={name} data-reveal>
          <dt>{name}</dt>
          <dd><ul className="chips large">{items.map(item => <li key={item}>{item}</li>)}</ul></dd>
        </div>
      ))}
    </dl>
  </section>
)

export default Skills
