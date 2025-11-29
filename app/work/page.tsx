export default function WorkPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">experience</div>
          <h2 className="page-title">where i&apos;ve contributed.</h2>
        </div>
        <p className="page-subtitle">
          Roles focused on ML datasets, annotation workflows, and frontend
          development — with an emphasis on quality, clarity, and collaboration.
        </p>
      </div>

      <section className="section">
        <div className="section-title">timeline</div>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="card">
              <div className="card-label">2024 – present</div>
              <div className="card-title">
                Machine Learning Data Associate · Amazon
              </div>
              <div className="card-meta">Sep 2024 – Present</div>
              <ul className="card-bullets">
                <li>
                  Delivered internal ML workflow training to help new team
                  members understand annotation logic and dataset structure.
                </li>
                <li>
                  Worked on video annotation, supervised ML workflows, and
                  dataset optimization.
                </li>
                <li>
                  Created documentation, accuracy reports, and training
                  references.
                </li>
                <li>
                  Prepared clean and accurate datasets to support ML engineers.
                </li>
                <li>
                  Conducted pattern-based evaluation ensuring 98%+ dataset
                  quality.
                </li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="card">
              <div className="card-label">2025 – present</div>
              <div className="card-title">
                Freelance Video Annotation Specialist · Innodata
              </div>
              <div className="card-meta">Sep 2025 – Present</div>
              <ul className="card-bullets">
                <li>
                  Contributed to datasets used for YOLO, CNN, and object
                  detection models.
                </li>
                <li>
                  Trained junior annotators to improve quality and consistency.
                </li>
                <li>
                  Maintained 99% accuracy using structured QA workflows.
                </li>
                <li>
                  Delivered ML-based insights for dataset improvement.
                </li>
              </ul>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot" />
            <div className="card">
              <div className="card-label">2023</div>
              <div className="card-title">
                Front End Developer Intern · Innovaskill Technologies
              </div>
              <div className="card-meta">Aug 2023 – Nov 2023</div>
              <ul className="card-bullets">
                <li>Developed UI components for academic learning platforms.</li>
                <li>
                  Built dashboards and web modules supporting classroom workflows.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">training &amp; mentoring</div>
        <div className="card">
          <div className="card-title">knowledge transfer &amp; training</div>
          <div className="card-body">
            Conducted knowledge-transfer sessions on ML dataset preparation and
            annotation standards, designed training materials on CNN, object
            detection, and preprocessing, and guided learners on Python, ML
            fundamentals, and hands-on projects.
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">education &amp; certifications</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">education</div>
            <div className="card-title">
              B.E. Computer Science and Engineering
            </div>
            <div className="card-meta">
              Dr. T. Thimmaiah Institute of Technology (VTU) · CGPA: 8.6 · 2020–2024
            </div>
          </div>
          <div className="card">
            <div className="card-label">certifications</div>
            <div className="card-body">
              AWS AI/ML Virtual Internship · IBM Data Analysis Certification ·
              Cisco CCNAv7 · Power BI Workshop · Full Stack Development Certification
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
