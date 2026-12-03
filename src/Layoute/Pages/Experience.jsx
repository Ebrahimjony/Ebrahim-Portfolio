const experiences = [
  {
    id: 1,
    date: "Feb 2025 – May 2026",
    location: "Rajshahi, Bangladesh",
    role: "Jr.Full Stack Web Developer",
    company: " BDEMR Solutions Corp ",
    responsibilities: [
      "Builds and maintains Node APIs supporting mobile and watch-device product workflows.",
      "Worked on a Hospital Management ERP system covering patient records, billing, appointments management."
    ],
  },
  {
    id: 2,
    date: "Nov 2023 – Dec 2024",
    location: "Bogura,Bangladesh",
    role: "Junior Web Developer",
    company: "Affiance",
    responsibilities: [
    "Developed responsive and user-friendly web pages using HTML, CSS, JavaScript, and React.js.",
    "Built reusable UI components and integrated REST APIs with frontend applications.",
    "Worked with Node.js, Express.js, and MongoDB to support backend functionality.",
    "Fixed bugs, improved website performance, and maintained existing features.",
    "Collaborated with team members to develop and deliver web application features.",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 px-4 bg-[#0F172A] border-b text-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-sm font-semibold tracking-[3px] uppercase text-violet-400">
            My Journey
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Work Experience
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            My professional experience and contributions
            throughout my development journey.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-4">
          {experiences.map((experience) => (
            <div
              key={experience.id}
              className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-5 p-6 md:p-7 rounded-2xl border border-[#302942] bg-[#100E1B] hover:border-violet-500/60 transition-all duration-300"
            >
              {/* Date & Location */}
              <div>
                <p className="text-sm font-mono text-violet-400">
                  {experience.date}
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  {experience.location}
                </p>
              </div>

              {/* Experience Details */}
              <div>
                <h3 className="text-lg font-bold text-gray-100">
                  {experience.role}
                  <span className="text-gray-500 font-normal">
                    {" "}· {experience.company}
                  </span>
                </h3>

                <ul className="mt-3 space-y-2">
                  {experience.responsibilities.map(
                    (item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm md:text-base text-gray-400 leading-relaxed"
                      >
                        <span className="text-violet-500 mt-1">
                          •
                        </span>
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;