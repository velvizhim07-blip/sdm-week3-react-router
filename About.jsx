const features = [
  { number: "01", title: "React Router", text: "Move between Home, About and Tasks without reloading the page." },
  { number: "02", title: "useState", text: "Keep the task list interactive as users add, complete or remove tasks." },
  { number: "03", title: "useEffect", text: "Load saved tasks when the page opens and persist changes in localStorage." }
];

export default function About() {
  return (
    <section className="content-page">
      <p className="eyebrow"><span className="eyebrow-line" /> ABOUT THE PROJECT</p>
      <h1 className="page-title">A small project with<br /><span>important concepts.</span></h1>
      <p className="lead">FocusFlow is a learning project created for the SDM Technology Week 3 task. It demonstrates client-side routing and React hooks in a practical application.</p>
      <div className="feature-grid">
        {features.map((feature) => (
          <article className="feature-card" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>
      <div className="learning-note">
        <span className="learning-icon">✦</span>
        <div><strong>Learning by building</strong><p>Each page has a clear purpose, and the shared navigation makes moving around the app straightforward.</p></div>
      </div>
    </section>
  );
}
