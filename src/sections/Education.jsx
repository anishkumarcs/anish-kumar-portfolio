
const education = [
  {
    degree: 'Bachelor of Engineering',
    specialization: 'Computer Science and Engineering',
    institution: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU)',
    location: 'Bhilai, Chhattisgarh',
    year: '2012',
    grade: 'Grade A',
  },
];

function Education() {
  return (
    <section id="education" className="education section">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">ACADEMIC BACKGROUND</p>
          <h2>Education</h2>
          <p>
            The academic foundation behind my journey in Computer Science.
          </p>
        </div>

        <div className="education-list">
          {education.map((item) => (
            <article className="education-card" key={item.degree}>
              <div className="education-icon" aria-hidden="true">
                BE
              </div>

              <div className="education-content">
                <span className="education-year">{item.year}</span>

                <h3>{item.degree}</h3>

                <h4>{item.specialization}</h4>

                <p className="education-institution">
                  {item.institution}
                </p>

                <p className="education-location">{item.location}</p>

                <span className="education-grade">{item.grade}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
