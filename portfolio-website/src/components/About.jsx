const coursework = [
  {
    subject: 'Computer Science',
    courses: [
      'Data Structures and Algorithms',
      'Object Oriented Programming',
      'Database Management Systems',
      'User Interfaces',
      'Human-Computer Interaction (UI/UX Research)',
      'Computer Engineering',
      'Machine Organization and Programming',
    ],
  },
  {
    subject: 'Economics',
    courses: ['Econometrics', 'Data Analytics', 'Microeconomics', 'Macroeconomics'],
  },
  {
    subject: 'Supply Chain',
    courses: ['Supply Chain Management'],
  },
]

const achievements = [
  {
    title: 'Dean’s List',
    year: 'Fall 2024'
  },
  {
    title: '2025 MadHacks 2nd Place',
    year: 'Fall 2025'
  },
  {
    title: 'Supply Chain Management Exploration Badge',
    year: 'Fall 2026'
  }
]

const interests = ['Databases', 'AI/ML', 'Supply Chain', 'Football', 'Running'];

function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        My name is Rishabh Dubey, and I am currently a student at the University of Wisconsin-Madison, studying <strong>Computer Science</strong> with a minor in <strong>Economics Analytics</strong>. I am passionate about developing technology to solve real-world business problems and am always eager to learn new skills and technologies. My goal is to leverage my technical expertise and analytical skills to make a meaningful impact in the field of technology and business.
      </p>
      <h3>Graduation Date</h3>
      <p>May 2027</p>
      <h3>Relevant Coursework</h3>
      <div className="coursework-grid">
        {coursework.map((group) => (
          <div key={group.subject} className="card coursework-card">
            <div className="coursework-header">
              <h4>{group.subject}</h4>
              <span className="course-count">
                {group.courses.length} {group.courses.length === 1 ? 'course' : 'courses'}
              </span>
            </div>
            <ul className="course-list">
              {group.courses.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div>
      <h3>Achievements</h3>
      <ul className="achievements-list">
        {achievements.map((achievement, index) => (
          <li key={index}>{achievement.title} ({achievement.year})</li>
        ))}
      </ul>
      </div>
      <div>
        <h3>Interests</h3>
        <ul className="interests-list">
          {interests.map((interest) => (
            <li key={interest} className="interest-tag">{interest}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
