const About = () => (
  <section id="about" className="wrap section">
    <h2 data-reveal>Complicated rules, simple systems</h2>
    <div className="about-text" data-reveal>
      <p className="statement">Hotel pricing is full of exceptions. I like turning those exceptions into configuration, so the next change is a new rule and not a rewrite.</p>
      <p>I'm a backend engineer from Delhi working on pricing and inventory for hotel brands including Motel 6. I joined OYO as an intern in 2024 and have grown into a senior role there. Away from work, I enjoy music and discovering different cultural art forms.</p>
    </div>
    <ul className="facts">
      <li className="award" data-reveal>
        <strong>Big Impact Award</strong>
        <p>OYO's recognition for my part in moving Motel 6 off its legacy property system, a migration that saved millions in costs.</p>
      </li>
      <li data-reveal style={{ '--delay': '80ms' }}><strong>18 months</strong><p>from full-time SDE I to Senior SDE I</p></li>
      <li data-reveal style={{ '--delay': '160ms' }}><strong>6</strong><p>junior engineers mentored through their internships</p></li>
      <li className="degree" data-reveal style={{ '--delay': '120ms' }}>
        <strong>B.Tech, Computer Science and AI</strong>
        <p>Netaji Subhas University of Technology, Delhi, 2020 – 2024</p>
      </li>
    </ul>
  </section>
)

export default About
