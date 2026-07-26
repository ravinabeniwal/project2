const POINTS = [
  {
    title: 'Nothing gets lost',
    body: 'Every submission is saved the second it lands — no lead sitting unread in an inbox someone forgot to check.',
  },
  {
    title: 'Built for a fast look',
    body: 'Search by name or email and see status at a glance. Finding one lead in three hundred takes seconds.',
  },
  {
    title: 'Status, not guesswork',
    body: 'New, Contacted, Closed. One dropdown updates instantly, so the whole team knows where things stand.',
  },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <p className="eyebrow">Why teams switch</p>
        <h2>A form is easy. Following up is the hard part.</h2>
        <div className="about__grid">
          {POINTS.map((p) => (
            <div className="about__card" key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
