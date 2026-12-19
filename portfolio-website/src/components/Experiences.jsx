const experiences = [
  {
    role: 'Supply Chain AI Intern',
    company: 'Anvaya Consulting',
    dates: 'August 2026 – September 2026',
    description: ['Designed Agentic and Makini MCP Systems for 7 different supply chain transportation use cases by working with a supply chain supervisor to reduce manual work efficiency by approximately 75 hours per week.', 'Built a POC supply chain use case solution by integrating BlueYonder TMS into a Makini MCP system, showcasing a reduction in hours of work per week.'],
  },
  {
    role: 'Agentic AI Intern',
    company: 'Tata Consultancy Services',
    dates: 'May 2025 – August 2025',
    description: ['Accelerated food production and employee efficiencies within a workplace by researching and delivering 2 unique POC solutions for integrating AI Agents within different manufacturing use cases.', 'Detected food waste within production and converted it into sustainable products for a circular supply chain POC solution by proposing and developing 3 Agentic AI workflows using N8N'],
  },
  {
    role: 'Web Builder Intern',
    company: 'BSNA',
    dates: 'July 2023 – December 2023',
    description: ['Increased website engagement by 20% by collaborating with a 16-member executive committee to redesign the UI/UX and deploy a user-friendly website on Google Cloud.', 'Refined website operations and financial transactions by developing a real-time member tracking system and membership database using Google Apps Scripts while implementing a secure payment process on the website using PayPal’s API and HTML, reducing inefficiencies by 50%.'],
  },
  {
    role: 'Remote, Data Analyst Summer Intern',
    company: 'MG Solutions & Information Tech',
    dates: 'July 2022 – September 2022',
    description: ['Constructed 6 SAP datasets from S/4 Hana covering materials, plants, and inventory levels by defining business metadata and conducting data quality review, ensuring clean and consistent models for accurate business analysis.', 'Developed Power BI dashboards tracking inventory status by plant and material, ensuring accurate count and detecting potential supply shortages.'],
  }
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
            <ul>
              {Array.isArray(exp.description) ? (
                exp.description.map((desc, idx) => (
                  <li key={idx}>{desc}</li>
                ))
              ) : (
                <li>{exp.description}</li>
              )}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Experiences
