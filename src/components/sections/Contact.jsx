import { profile } from "../../data/profile.js";
import { socialLinks } from "../../data/socialLinks.js";

export default function Contact() {
  return (
    <section id="contact" className="bg-section text-gray-900 dark:text-white py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3 text-gray-900 dark:text-white">
            Contact <span className="text-yellow-500">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-normal max-w-2xl mx-auto">
            I'm always excited to discuss new projects, creative ideas,
            or opportunities to be part of your vision.
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-lg font-normal mt-1">
            Looking forward to hearing from you!
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2 text-yellow-600 dark:text-yellow-500">Let's Talk</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Feel free to reach out for collaborations or just a friendly hello 👋
              </p>
            </div>
            <div className="space-y-4 text-sm">
              <p>
                <span className="text-yellow-600 dark:text-yellow-500 font-semibold">Email: </span>
                <a href={`mailto:${profile.email}`} className="text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition">
                  {profile.email}
                </a>
              </p>
              <p>
                <span className="text-yellow-600 dark:text-yellow-500 font-semibold">Phone: </span>
                <a href={`tel:${profile.phone}`} className="text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-400 transition">
                  {profile.phone}
                </a>
              </p>
              <p>
                <span className="text-yellow-600 dark:text-yellow-500 font-semibold">Location: </span>
                <span className="text-gray-700 dark:text-gray-300">{profile.location}</span>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3 text-yellow-600 dark:text-yellow-500">Connect</h3>
            <div className="flex space-x-6">
              {socialLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-yellow-600 dark:hover:text-yellow-500 transition group"
                >
                  <img src={l.icon} alt={l.label} className="w-6 h-6 object-contain group-hover:scale-110 transition" />
                  <span>{l.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
