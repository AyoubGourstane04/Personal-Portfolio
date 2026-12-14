export function About() {
  return <section id="about" className="split">
    <div>
      <h2>About me<span>.</span></h2>
      <div className="bio">
        <img src="/profile.jpeg" alt="Ayoub Gourstane" loading="lazy" />
        <div><h3>ENSA Al Hoceima</h3><p>Computer Science · Software Engineering<br />2022 – Present</p></div>
      </div>
      <p>I’m finishing my engineering degree at the National School of Applied Sciences in Al Hoceima. I’m especially interested in what happens behind a user action, like how a store reserves the last item in stock or how a gateway finds the right service.</p>
    </div>
    <dl>
      <dt>Backend & security</dt><dd>Java, Spring Boot, Spring Security, REST, JWT, Python</dd>
      <dt>Frontend</dt><dd>React, TypeScript, JavaScript, Tailwind CSS</dd>
      <dt>Data & infrastructure</dt><dd>PostgreSQL, MySQL, Redis, MongoDB, Docker, Kubernetes, Oracle Cloud</dd>
      <dt>Automation & applied AI</dt><dd>ServiceNow, Flow Designer, TensorFlow, OpenCV</dd>
    </dl>
  </section>
}
