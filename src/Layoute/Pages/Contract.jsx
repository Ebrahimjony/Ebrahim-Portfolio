
import { useState } from "react";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_vuto344",
        "template_qlpw2l7",
        form.current,
        {
          publicKey: "3tCZHur2m69VNQw71",
        }
      );

      setStatus("success");
      form.current.reset();

    } catch (error) {
      console.log("Error Status:", error.status);
      console.log("Error Message:", error.text);
      console.log("Full Error:", error);

      setStatus(
        `Error ${error.status}: ${error.text}`
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <section
      id="contact"
      className="py-24 px-4 md:px-8 bg-[#0F172A]"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-white font-semibold uppercase tracking-[4px] text-sm">
            Get In Touch
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Let's Work Together
          </h2>

          <p className="text-white max-w-xl mx-auto mt-4 leading-7">
            Have a project in mind or want to discuss an opportunity?
            Feel free to contact me. I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* Contact Information */}
          <div className="space-y-7">

            <div>
              <h3 className="text-2xl font-bold text-white ">
                Let's Talk
              </h3>

              <p className="text-white  mt-3 leading-7">
                I'm always open to discussing new projects,
                creative ideas, or opportunities to be part
                of your vision.
              </p>
            </div>

            {/* Email */}
            <a
              href="mailto:mdebrahimhossain289@gmail.com"
              className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:border-primary hover:shadow-lg transition duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center text-2xl">
                ✉
              </div>

              <div>
                <h4 className="font-semibold text-[#0F172A]">
                  Email Me
                </h4>
                <p className="text-gray-500 text-sm">
                  mdebrahimhossain289@gmail.com
                </p>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+8801797342413"
              className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:border-primary hover:shadow-lg transition duration-300"
            >
              <div className="w-12 h-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center text-2xl">
                ☎
              </div>

              <div>
                <h4 className="font-semibold text-[#0F172A]">
                  Call Me
                </h4>
                <p className="text-gray-500 text-sm">
                  +8801797342413
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 p-5 bg-white rounded-xl border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 text-primary rounded-lg flex items-center justify-center text-2xl">
                📍
              </div>

              <div>
                <h4 className="font-semibold text-[#0F172A]">
                  Location
                </h4>
                <p className="text-gray-500 text-sm">
                  Bangladesh
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-3">
              <h4 className="font-semibold text-white  mb-4">
                Connect With Me
              </h4>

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

          {/* Contact Form */}
          <div className="bg-white p-6 md:p-9 rounded-2xl shadow-lg border border-gray-100">

            <h3 className="text-2xl font-bold text-[#0F172A] mb-2">
              Send Me a Message
            </h3>

            <p className="text-gray-500 text-sm mb-7">
              Fill out the form below and I'll get back to you.
            </p>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-4"
            >

              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                className="input input-bordered w-full"
                required
              />

              <input
                type="email"
                name="from_email"
                placeholder="Your Email"
                className="input input-bordered w-full"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="input input-bordered w-full"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                className="textarea textarea-bordered w-full h-36"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <div className="alert alert-success">
                  Message sent successfully!
                </div>
              )}

              {status === "error" && (
                <div className="alert alert-error">
                  Failed to send message. Try again.
                </div>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
