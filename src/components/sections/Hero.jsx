import { profile } from "../../data/profile.js";
import profileImg from "../../assets/images/profile.png";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-cover bg-center bg-section pt-20 md:pt-0">
      <div className="container mx-auto grid md:grid-cols-2 gap-10 items-center px-6">
        <div>
          <p className="text-yellow-500 uppercase tracking-widest font-semibold">Hello!</p>
          <h1 className="text-5xl font-bold mt-4 text-gray-900 dark:text-white">
            I'm <span className="text-yellow-500 dark:text-yellow-400">{profile.name}</span>
          </h1>
          <p className="mt-6 text-lg text-yellow-600 dark:text-yellow-500 font-medium">
            {profile.role}
          </p>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
            {profile.bio}
          </p>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block bg-yellow-500 px-6 py-2 rounded-full text-black font-semibold
                 transition duration-300 ease-in-out hover:bg-yellow-400 hover:scale-105 hover:shadow-lg cursor-pointer"
          >
            Download CV
          </a>
        </div>
        <div className="flex justify-center md:justify-end">
          <img
            src={profileImg}
            className="rounded-xl w-64 md:w-72 lg:w-80 h-auto shadow-lg object-contain"
            alt="profile picture"
          />
        </div>
      </div>
    </section>
  );
}
