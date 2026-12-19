const skillGroups = [
  {
    category: 'Languages',
    skills: ['Java', 'JavaScript', 'JSON', 'Python', 'C/C++', 'R', 'SQL (MySQL)', 'HTML/CSS', 'MATLAB'],
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['React.js', 'React-Native', 'Node.js', 'Express'],
  },
  {
    category: 'Technologies',
    skills: ['AWS', 'Azure', 'Google Cloud Platform', 'N8N Workflow', 'Bash', 'JUnit', 'REST APIs', 'Google Workspace']
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'PyCharm', 'IntelliJ', 'Cursor', 'Stata', 'Tableau', 'PowerBI', 'Figma'],
  },
]

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.category} className="card skill-card">
            <h3>{group.category}</h3>
            <ul className="skills">
              {group.skills.map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
