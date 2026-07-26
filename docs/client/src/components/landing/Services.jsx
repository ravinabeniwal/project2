const SERVICES = [
  {
    title: 'Public intake form',
    body: "A clean, validated lead form your visitors can fill out in under a minute — budget range included, so you qualify before the first call.",
  },
  {
    title: 'Centralized lead desk',
    body: 'Every lead lands in one place with full detail: contact info, budget, message, and the moment it came in.',
  },
  {
    title: 'Status tracking',
    body: 'Move a lead from New to Contacted to Closed with one click. No spreadsheet, no duplicate tabs.',
  },
];

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <p className="eyebrow">What's included</p>
        <h2>Everything a small team needs to run intake</h2>
        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <div className="services__card" key={s.title}>
              <span className="services__index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
