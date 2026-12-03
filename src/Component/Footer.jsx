import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = <>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
  </>
  return (
    <footer className=" bg-[#0F172A] text-white border-t">

      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-8">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 pb-12">

          {/* About */}
          <div>
            <a
              href="#home"
              className="text-3xl font-extrabold tracking-tight"
            >
              Ebrahim<span className="text-blue-400">.</span>
            </a>

            <h3 className="text-lg font-semibold mt-5">
              Full Stack Developer
            </h3>

            <p className="text-gray-300 leading-7 mt-4 text-sm max-w-sm">
              I build modern, responsive and user-friendly web
              applications. Passionate about solving real-world
              problems through technology and clean code.
            </p>

            {/* Social Links */}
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

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {
                quickLinks
              }
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Get In Touch
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4 items-start">
                <FaEnvelope className="text-blue-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-sm">
                    Email Address
                  </h4>
                  <a
                    href="mailto:your-email@example.com"
                    className="text-gray-300 text-sm hover:text-blue-400"
                  >
                    mdebrahimhossain289@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <FaMapMarkerAlt className="text-blue-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-sm">
                    Location
                  </h4>
                  <p className="text-gray-300 text-sm">
                    Bangladesh
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link to="/contact" className="btn btn-primary btn-sm rounded-full px-5">
                Let's Talk →
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/15 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-300 text-sm text-center">
            © {currentYear} Ebrahim. All rights reserved.
          </p>

          <p className="text-gray-300 text-sm">
            Designed & Developed with by Ebrahim
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
