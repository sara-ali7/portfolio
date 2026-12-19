import { projects } from "../../data/projects.js";

export default function Projects() {
  return (
    <section id="projects" className="bg-gray-50 dark:bg-black text-gray-900 dark:text-white py-20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 text-gray-900 dark:text-white">
          My <span className="text-yellow-500">Projects</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-black rounded-lg overflow-hidden shadow-md dark:shadow-lg hover:scale-105 transition border border-gray-200 dark:border-gray-700 duration-300 flex flex-col"
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="text-xl text-yellow-600 dark:text-yellow-500 font-semibold mb-2">
                    {p.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="text-yellow-600 dark:text-yellow-500 text-sm hover:underline font-medium"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
