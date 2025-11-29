export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">projects</div>
          <h2 className="page-title">what i&apos;ve built.</h2>
        </div>
        <p className="page-subtitle">
          A mix of ML automation and full stack web development — focused on
          practical problem-solving and deployable results.
        </p>
      </div>

      <section className="section">
        <div className="section-title">selected work</div>
        <div className="card-grid">
          <div className="card">
            <div className="card-label">ml + iot</div>
            <div className="card-title">
              Robotic Electrical Lamp System – CNN-based Smart Automation
            </div>
            <div className="card-body">
              A CNN-driven presence detection model used to automate lighting,
              integrated with sensors and microcontroller-level logic.
            </div>
            <ul className="card-bullets">
              <li>Built a CNN model for presence detection.</li>
              <li>
                Integrated LED, LDR, and GPIO-based sensors for real-time
                decisions.
              </li>
              <li>
                Designed the end-to-end pipeline for microcontroller deployment.
              </li>
            </ul>
          </div>

          <div className="card">
            <div className="card-label">full stack</div>
            <div className="card-title">
              School Management System – Web Application
            </div>
            <div className="card-body">
              A full stack web app for managing school records and basic
              workflows.
            </div>
            <ul className="card-bullets">
              <li>Developed responsive UI using HTML, CSS, JavaScript.</li>
              <li>
                Built an SQL database with create, read, update, and delete
                operations.
              </li>
              <li>Deployed and tested using XAMPP (Apache + MySQL).</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
