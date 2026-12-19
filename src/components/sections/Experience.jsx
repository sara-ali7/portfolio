import SectionTitle from "../ui/SectionTitle.jsx";
import { experience } from "../../data/experience.js";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionTitle id="experience-title">Experience</SectionTitle>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.id}>
              <p className="timeline__period">{e.period}</p>
              <h3>{e.title}, {e.place}</h3>
              <p>{e.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
