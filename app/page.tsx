export default function HomePage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">machine learning · ai · training</div>
          <h1 className="hero-main-title">
            helping <span className="hero-main-highlight">models &amp; people</span> learn better.
          </h1>
        </div>
        <p className="page-subtitle">
          I&apos;m a Machine Learning &amp; AI professional with hands-on experience in
          dataset creation, model workflows, and training delivery — currently working
          as a Machine Learning Data Associate at Amazon.
        </p>
      </div>

      <div className="hero-layout">
        <section>
          <p className="hero-body">
            I enjoy operating at the intersection of <strong>ML data quality</strong>,{" "}
            <strong>model workflows</strong>, and <strong>teaching others</strong> how these
            systems work. From video annotation to CNN-based projects, I focus on making
            data, models, and explanations clear.
          </p>
          <div className="hero-tags">
            <span className="tag">dataset creation</span>
            <span className="tag">video annotation</span>
            <span className="tag">cnn &amp; deep learning</span>
            <span className="tag">training &amp; mentoring</span>
            <span className="tag">python · numpy · pandas</span>
          </div>

          <section className="section">
            <div className="section-title">what i like to work on</div>
            <div className="section-body">
              Clean, well-structured datasets, interpretable ML workflows,
              and educational content that makes AI less intimidating for
              learners and teams.
            </div>
          </section>
        </section>

        <aside className="hero-meta-card">
          <div className="hero-meta-row">
            <div>
              <div className="meta-label">current role</div>
              <div className="meta-value">
                Machine Learning Data Associate · Amazon
              </div>
            </div>
            <div>
              <div className="meta-label">location</div>
              <div className="meta-value">india · remote friendly</div>
            </div>
            <div>
              <div className="meta-label">contact</div>
              <div className="link-row">
                <a href="mailto:arunashrees321@gmail.com" className="pill-link">
                  ✉ email
                </a>
                <a href="tel:+918431212459" className="pill-link">
                  ☏ call
                </a>
                <a
                  href="https://linkedin.com/in/arunashree-s-ai-mlassociate"
                  className="pill-link"
                  target="_blank"
                >
                  in · linkedin
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
