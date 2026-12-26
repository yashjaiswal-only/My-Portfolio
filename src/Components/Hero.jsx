import { resume, socials } from '../content'
import Hotel from './Hotel'
import Icon from './Icon'
import Journey from './Journey'

const Hero = ({ theme }) => (
  <section id="home" className="hero wrap">
    <div className="hero-copy">
      <p className="status"><i aria-hidden="true" />Currently building at OYO (PRISM)</p>
      <h1>Yash Jaiswal, software engineer.</h1>
      <p className="lead">I build the backend systems that decide what a hotel room costs and whether it can be booked, using Java, Spring Boot, Kafka and Redis.</p>
      <div className="actions">
        <a className="button primary" href="#projects">View projects <Icon name="down" /></a>
        <a className="button" href={resume} download>Download resume <Icon name="download" /></a>
        <a className="button quiet" href="#contact">Let's connect</a>
      </div>
      <ul className="socials">
        {socials.slice(0, 3).map(({ icon, name, href }) => (
          <li key={name}><a href={href} target="_blank" rel="noreferrer" aria-label={name} title={name}><Icon name={icon} /></a></li>
        ))}
      </ul>
      <Journey />
    </div>
    <Hotel theme={theme} />
  </section>
)

export default Hero
