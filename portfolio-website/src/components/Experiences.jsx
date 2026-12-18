const experiences = [
  {
    role: 'Job Title',
    company: 'Company Name',
    dates: 'Month Year – Present',
    description: 'Describe what you did and what you achieved in this role.',
  },
  {
    role: 'Job Title',
    company: 'Company Name',
    dates: 'Month Year – Month Year',
    description: 'Describe what you did and what you achieved in this role.',
  },
]

function Experiences() {
  return (
    <section id="experiences" className="section">
      <h2>Experiences</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="card">
            <h3>{exp.role}</h3>
            <p className="meta">{exp.company} · {exp.dates}</p>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experiences
