
const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    title: 'Web Technologies',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js (Exploring)'],
  },
  {
    title: 'Java Technologies',
    skills: ['JDBC', 'Servlets', 'JSP'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'Oracle Database', 'Microsoft SQL Server'],
  },
  {
    title: 'Core Computer Science',
    skills: ['OOP', 'Data Structures', 'DBMS', 'SDLC', 'Debugging'],
  },
  {
    title: 'Libraries & Tools',
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Git',
      'VS Code',
      'Eclipse',
      'Spring Tool Suite',
      'Jupyter Notebook',
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">MY TECHNICAL FOUNDATION</p>
          <h2>Technical Skills</h2>
          <p>
            Technologies, tools, and computer science concepts I have
            worked with through teaching, practice, and continuous learning.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="skills-note">
          Currently exploring: React.js and Spring Boot.
        </p>
      </div>
    </section>
  );
}

export default Skills;
