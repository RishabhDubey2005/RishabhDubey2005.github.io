const skillGroups = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'Python', 'Java', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['React', 'Node.js', 'Express'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
]

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.category} className="card">
            <h3>{group.category}</h3>
            <ul className="skills">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
