import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react'
import { github, linkedin } from '../profile'

export function Hero() {
  return <section id="home">
    <div>
      <div className="status">Open to PFE internships · February 2027</div>
      <h1>Ayoub<br /><span>Gourstane</span></h1>
      <p className="role">Software Engineering Student</p>
      <p className="intro">I’m a final-year student at ENSA Al Hoceima, Morocco. I build web apps with React and Spring Boot, from the first API endpoint to deployment in the cloud.</p>
      <div className="actions">
        <a className="primary" href="#projects">View projects <ArrowDown /></a>
        <a className="outline" href="#contact"><Mail /> Get in touch</a>
        <div className="social">
          <a href={github} aria-label="GitHub"><Github /></a>
          <a href={linkedin} aria-label="LinkedIn"><Linkedin /></a>
        </div>
      </div>
    </div>
    <div className="portrait">
      <img src="/profile.jpeg" alt="Ayoub Gourstane" fetchPriority="high" />
    </div>
  </section>
}
