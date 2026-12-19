function Home() {
  return (
    <section id="home" className="section home">
      <h4>Welcome to my Portfolio Site</h4>
      <h1><span style={{fontSize: '5.5rem'}}>Rishabh Dubey</span></h1>
      <p className="tagline"><strong>Computer Science</strong> Student with a Minor in <strong>Economics Analytics</strong> at {' '}
        <span style={{color: '#C5050C', fontWeight: 'bold'}}>University of Wisconsin-Madison</span>{''}</p>
      <div className="home-buttons">
        <a href="#projects" className="btn">View My Work</a>
        <a href="#contact" className="btn btn-outline">Get In Touch</a>
        <a href="https://www.linkedin.com/in/rishabhdubey4" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href="https://github.com/RishabhDubey2005" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>
    </section>
  )
}

export default Home
