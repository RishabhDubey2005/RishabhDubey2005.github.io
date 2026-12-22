// The places a project can be viewed. Each project below lists only the
// sources it actually has under `links`; any source left out is not shown.
// To support a new kind of link (e.g. a live demo), add an entry here.
const sources = {
  github: {
    label: 'GitHub',
    icon: (
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
        />
      </svg>
    ),
  },
  devpost: {
    label: 'Devpost',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          d="M7 3h10l5 9-5 9H7l-5-9z"
        />
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          d="M9.5 8h2.25a4 4 0 010 8H9.5z"
        />
      </svg>
    ),
  },
  youtube: {
    label: 'YouTube',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="currentColor" />
        <path d="M10 9l5 3-5 3z" className="icon-cutout" />
      </svg>
    ),
  },
}

const projects = [
  {
    title: 'Mad Eats',
    description: ['Worked with a partner to develop a full-stack web application using React.js to provide a platform for people to discover, like, and share the top 50 restaurants in Madison, WI.', 'Developed a static API using JSON to store restaurant data from different websites.', 'Integrated local storage to allow users to save their favorite restaurants and view them later.'],
    tech: ['React.js', 'HTML/CSS', 'JSON', 'Git Static API'],
    links: {
    },
  },
  {
    title: 'Badger Chat Mini Application',
    description: ['Built a mobile chat application, allowing users with valid credentials to post or delete messages.', 'Utlized REST APIs to manage and store data including login, registration, post, and delete messages.'],
    tech: ['React-Native', 'REST APIs', 'React Expo']
  },
  {
    title: 'Factify',
    description: ['Engineered and refined an AI Agent by integrating Python and Google Gemini 3’s ADK into a Chrome Extension, verifying real-time output and decreasing user exposure to misinformation.', 'Collaborated on a team that enhanced user accessibility by integrating speech-to-text inputs from Fish Audio’s API, enabling the Agent to produce fact-checking outputs based on voice-activation.'],
    tech: ['Python', 'HTML/CSS', 'JavaScript', 'Gemini'],
    links: {
      github: 'https://github.com/WylieDituri/FactCheckFactSource',
      devpost: 'https://devpost.com/software/factify-yfn86c'
    },
  },
  {
    title: 'Kairos',
    description: ['Enabled students to schedule time for commitments by developing a frontend web application using React for resource capacity management.', 'Integrated Canvas’ and Google Calendar’s API to sync assignments and events into the web application’s calendar to automate scheduling, improve efficiency, and reduce manual input by 25%.'],
    tech: ['React.js', 'Next.js', 'Vercel', 'TypeScript'],
    links: {
      github: 'https://github.com/RishabhDubey2005/madhacks-kairos',
      devpost: 'https://devpost.com/software/kairos-f6ow7k'
    },
  },
]

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.title} className="card project-card">
            <h3>{project.title}</h3>
            <ul>
              {Array.isArray(project.description) ? (
                project.description.map((desc, index) => (
                  <li key={index}>{desc}</li>
                ))
              ) : (
                <li>{project.description}</li>
              )}
            </ul>
            <ul className="tech">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="project-links">
              {Object.entries(project.links ?? {})
                .filter(([key, url]) => url && sources[key])
                .map(([key, url]) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                    aria-label={`${project.title} on ${sources[key].label}`}
                  >
                    {sources[key].icon}
                    {sources[key].label}
                  </a>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
