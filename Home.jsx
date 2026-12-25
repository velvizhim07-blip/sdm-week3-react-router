import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> REACT ROUTER · WEEK 3</p>
        <h1>Make space for<br /><span>meaningful work.</span></h1>
        <p className="hero-description">
          FocusFlow is a simple task manager built to practise React components,
          page navigation, and state management.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/tasks">Explore tasks <span aria-hidden="true">→</span></Link>
          <Link className="button button-secondary" to="/about">About this project</Link>
        </div>
        <div className="hero-note"><span className="status-dot" /> Three pages. One focused workspace.</div>
      </div>
      <div className="hero-visual" aria-label="Task dashboard illustration">
        <div className="visual-glow" />
        <div className="dashboard-card">
          <div className="dashboard-top">
            <div><span className="mini-label">YOUR WORKSPACE</span><h2>Today at a glance</h2></div>
            <span className="dashboard-icon">✦</span>
          </div>
          <div className="progress-row"><span>Weekly focus</span><strong>75%</strong></div>
          <div className="progress-track"><span /></div>
          <div className="preview-task done"><span className="check-icon">✓</span><span>Review project notes</span><small>DONE</small></div>
          <div className="preview-task"><span className="empty-check" /><span>Build React pages</span><small>IN PROGRESS</small></div>
          <div className="preview-task"><span className="empty-check" /><span>Test page navigation</span><small>UP NEXT</small></div>
          <div className="dashboard-bottom"><span className="avatar-stack"><i>V</i><i>+</i></span><span>Small steps add up.</span></div>
        </div>
        <div className="floating-tag"><span>✦</span> Keep moving forward</div>
      </div>
    </section>
  );
}
