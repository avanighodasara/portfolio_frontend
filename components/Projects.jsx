export default function Projects() {
  const projects = [
    { title: "Expense Tracker", desc: "Track daily expenses" },
    { title: "Bus Booking", desc: "Online booking system" }
  ];

  return (
    <section>
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((p, i) => (
          <div className="project-card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}