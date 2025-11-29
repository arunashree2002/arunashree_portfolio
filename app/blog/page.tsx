const posts = [
  {
    title: "Why Data Quality Matters More Than Model Complexity",
    date: "2025-01-10",
    tags: ["datasets", "annotation", "ml"],
    summary:
      "Reflections from working on video annotation and ML workflows — and how clean, well-structured data can unlock better models.",
  },
  {
    title: "Explaining CNNs for Beginners",
    date: "2024-12-02",
    tags: ["cnn", "deep learning", "teaching"],
    summary:
      "How I break down convolution, filters, and feature maps when teaching CNNs to new learners.",
  },
  {
    title: "From Classroom UI to Real-World Dashboards",
    date: "2024-10-15",
    tags: ["frontend", "education", "ux"],
    summary:
      "Lessons from building UI components and dashboards for academic learning platforms.",
  },
];

export default function BlogPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <div className="page-kicker">learning log</div>
          <h2 className="page-title">notes from the journey.</h2>
        </div>
        <p className="page-subtitle">
          Short reflections on working with ML datasets, teaching others, and
          building projects that connect theory with practice.
        </p>
      </div>

      <section className="section">
        <div className="section-title">recent posts</div>
        <div className="blog-list">
          {posts.map((post) => (
            <article key={post.title} className="blog-item">
              <div className="blog-title">{post.title}</div>
              <div className="blog-meta">
                {post.date} · {post.tags.join(" · ")}
              </div>
              <div className="blog-body">{post.summary}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
