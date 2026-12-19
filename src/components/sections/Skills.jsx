import Tag from "../ui/Tag.jsx";
import { skills } from "../../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-section transition-colors duration-300" aria-labelledby="skills-title">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <h2 id="skills-title" className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            My <span className="text-yellow-500">Skills</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg">
            Technologies I work with — backed by real projects & experience
          </p>
        </div>

        <dl className="space-y-8">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid grid-cols-1 md:grid-cols-[10rem_1fr] gap-4 items-start">
              <dt className="text-xl font-semibold text-yellow-600 dark:text-yellow-500 pt-1">
                {group}
              </dt>
              <dd className="flex flex-wrap gap-2.5 m-0">
                {items.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
