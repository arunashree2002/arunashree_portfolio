export default function SkillsPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">skills</div>
          <h2 className="page-title">what i work with.</h2>
        </div>
        <p className="page-subtitle">
          I combine ML fundamentals, data tooling, and teaching skills to support
          end-to-end AI workflows — from raw data to model deployment and
          classroom-friendly explanations.
        </p>
      </div>

      <section className="section">
        <div className="section-title">machine learning</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">ml fundamentals</div>
            <div className="card-title">CNNs · ML algorithms · evaluation</div>
            <div className="card-body">
              Experience working with supervised ML workflows, CNN-based
              projects, and pattern-based evaluation for high-quality datasets.
            </div>
            <ul className="card-bullets">
              <li>CNN-based automation &amp; presence detection</li>
              <li>Model evaluation &amp; performance tracking</li>
              <li>Feature engineering &amp; data preprocessing</li>
            </ul>
          </div>

          <div className="card">
            <div className="card-label">frameworks &amp; tools</div>
            <div className="card-title">TensorFlow · PyTorch · Scikit-learn</div>
            <div className="card-body">
              Comfortable using common ML frameworks and libraries for
              experimentation and prototyping.
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">data &amp; deployment</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">programming &amp; data</div>
            <div className="card-title">Python · NumPy · Pandas</div>
            <div className="card-body">
              Using Python and its ecosystem to handle data cleaning, feature
              extraction, and basic ML pipelines.
            </div>
          </div>
          <div className="card">
            <div className="card-label">deployment &amp; tooling</div>
            <div className="card-title">Flask APIs · ML pipelines</div>
            <div className="card-body">
              Experience integrating models into simple APIs and workflows to
              make them usable by others.
            </div>
          </div>
          <div className="card">
            <div className="card-label">data tools</div>
            <div className="card-title">Power BI · SQL · Excel</div>
            <div className="card-body">
              Comfortable working with structured data and visual summaries
              for reporting and decision-making.
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-title">teaching &amp; training</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">mentoring</div>
            <div className="card-title">
              curriculum design · training delivery
            </div>
            <div className="card-body">
              Skilled at breaking down complex ML topics into practical,
              step-by-step learning experiences for learners and teammates.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
