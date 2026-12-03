import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router";

const Banner = () => {
  return (
    <div className="hero bg-[#0F172A] text-white border-b  h-[576 px]">
      <div className="hero-content flex-col lg:flex-row-reverse" style={{ padding: 0 }}>
        <img
          alt="Tailwind CSS hero component"
          src="11gp.png"
          className="max-w-sm h-full rounded-lg shadow-2xl items-end"
        />
        <div className="p-3">
          <h1 className="text-5xl font-bold">Md Ebrahim Hossain Jony</h1>
          <p className="py-4">
            Software Engineer — AI & Web Developer<br />
            I build intelligent systems and modern web apps that solve real-world problems. <br />
            Skilled in  JavaScript, React, Node.js,Next.js, C#, ASP.NET Core, ASP.NET MVC.
          </p>
          <div className="flex gap-4" >
            <Link to="/projects" className="btn btn-outline btn-accent">
              My Projects
            </Link>
            <a href="https://drive.google.com/file/d/1ybWPToJHwEZOiJi1cHqU3_DKAccwBcNS/view?usp=sharing" className="btn btn-dash btn-success">
              View CV
            </a>
          </div>
          <div className="flex gap-3 mt-6">

              <a
                href="https://github.com/Ebrahimjony"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="btn btn-circle btn-sm bg-white/10 border-0 text-white hover:bg-blue-600"
              >
                <FaGithub size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/md-ebrahim-hossain-56a2a7275/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="btn btn-circle btn-sm bg-white/10 border-0 text-white hover:bg-blue-600"
              >
                <FaLinkedin size={17} />
              </a>

              <a
                href="https://www.facebook.com/raj.islam.395/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="btn btn-circle btn-sm bg-white/10 border-0 text-white hover:bg-blue-600"
              >
                <FaFacebook size={17} />
              </a>

            </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;