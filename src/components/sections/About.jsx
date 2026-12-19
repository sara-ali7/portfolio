import { profile } from "../../data/profile.js";
import profileImg from "../../assets/images/profile.png";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-black text-gray-900 dark:text-white transition-colors duration-300">
      <div className="container mx-auto grid md:grid-cols-2 gap-10 px-6 items-center">
        <div className="flex justify-center">
          <img
            src={profileImg}
            className="rounded-full w-64 h-80 object-cover shadow-2xl border-4 border-yellow-500/20"
            alt="profile picture"
          />
        </div>
        <div>
          <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            About <span className="text-yellow-500">Me</span>
          </h2>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400 text-lg">
            <li>
              <strong className="text-gray-900 dark:text-white">Name: </strong> {profile.name}
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">Date of birth: </strong> {profile.dob}
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">Address: </strong> {profile.location}
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">Email: </strong> {profile.aboutEmail}
            </li>
            <li>
              <strong className="text-gray-900 dark:text-white">Phone: </strong> {profile.aboutPhone}
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
