
const experiences = [
  {
    role: 'Founder & Senior Technical Trainer',
    organization: 'Anish Sir Classes',
    location: 'Bhilai, Chhattisgarh',
    period: 'Jan 2017 – Present',
    points: [
      'Designed and delivered practical programming and database curricula for BTech CSE and BCA NEP students.',
      'Trained students from institutions including SRM Chennai, BIT Durg, Shri Shankaracharya, CSIT, and Rungta Group.',
      'Mentored students in building, debugging, and deploying database-driven applications.',
      'Emphasized Git workflows, practical coding, and clean programming standards.',
    ],
  },
  {
    role: 'Guest Lecturer – Computer Science',
    organization: 'ABS Foundation',
    location: 'Bhilai, Chhattisgarh',
    period: 'Jul 2016 – Mar 2020',
    points: [
      'Delivered programming and database instruction focused on algorithmic thinking and practical understanding.',
      'Prepared students for academic assessments and strengthened their core Computer Science concepts.',
      'Reported a 100% pass rate across the batches taught.',
    ],
  },
  {
    role: 'Advanced Java Trainee & Independent Upskilling',
    organization: 'Naresh i Technologies',
    location: 'Hyderabad, Telangana',
    period: 'Jul 2015 – Jun 2016',
    points: [
      'Completed an intensive 30-day hands-on training program covering JDBC and Java Servlets.',
      'Continued independent technical learning and practical skill development.',
    ],
  },
  {
    role: 'Lecturer – Computer Science and Engineering',
    organization: 'Shri Shankaracharya Institute of Engineering and Technology',
    location: 'Durg, Chhattisgarh',
    period: 'Jul 2013 – Jun 2015',
    points: [
      'Conducted undergraduate Computer Science lectures and evaluated programming and DBMS laboratories.',
      'Guided students through practical assignments and final-year academic projects.',
      'Reported a 98% academic pass rate across the relevant batches.',
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <div className="section-heading">
          <p className="section-eyebrow">MY PROFESSIONAL JOURNEY</p>
          <h2>Experience</h2>
          <p>
            Teaching, technical training, academic mentoring, and continuous
            development across Computer Science.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((experience) => (
            <article
              className="experience-card"
              key={`${experience.organization}-${experience.role}`}
            >
              <div className="experience-header">
                <div>
                  <h3>{experience.role}</h3>
                  <h4>{experience.organization}</h4>
                  <p className="experience-location">
                    {experience.location}
                  </p>
                </div>

                <span className="experience-period">
                  {experience.period}
                </span>
              </div>

              <ul className="experience-points">
                {experience.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
