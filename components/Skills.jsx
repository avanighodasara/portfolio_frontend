export default function Skills() {
  const skills = ["React", "Node.js", "MongoDB", "Next.js", "JavaScript"];

  return (
    <section>
      <h2>Skills</h2>
      <div className="skills">
        {skills.map((s, i) => (
          <div className="skill" key={i}>{s}</div>
        ))}
      </div>
    </section>
  );
}