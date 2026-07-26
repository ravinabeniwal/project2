export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner container">
        <div className="hero__copy">
          <p className="eyebrow">Lead capture, minus the spreadsheet</p>
          <h1>Every inbound lead lands on one desk — not lost in an inbox.</h1>
          <p className="hero__lede">
            LeadDesk Mini gives your site a lead form that actually feeds somewhere: a searchable
            desk where your team can see who reached out, what they need, and what happens next.
          </p>
          <div className="hero__actions">
            <a href="#lead-form" className="btn btn--primary btn--lg">Capture a lead</a>
            <a href="/admin" className="btn btn--ghost btn--lg">View the desk</a>
          </div>
        </div>

        {/* Signature element: a small looping pipeline card that mirrors
            the actual New → Contacted → Closed mechanic on /admin. */}
        <div className="hero__visual" aria-hidden="true">
          <div className="pipeline-card">
            <div className="pipeline-card__row">
              <span className="pipeline-dot" />
              <div className="pipeline-card__lines">
                <span className="pipeline-card__line pipeline-card__line--name" />
                <span className="pipeline-card__line pipeline-card__line--email" />
              </div>
            </div>
            <div className="pipeline-track">
              <span className="pipeline-stage" data-stage="New">New</span>
              <span className="pipeline-stage" data-stage="Contacted">Contacted</span>
              <span className="pipeline-stage" data-stage="Closed">Closed</span>
              <span className="pipeline-progress" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
