import Details from "../../Component/Details";
const skillCategories = [
  {
    title: "Frontend Development",
    subtitle: "Creating modern and responsive user interfaces",
    skills: [
      { name: "HTML5", logo: "https://cdn.simpleicons.org/html5/E34F26" },
      { name: "CSS3", logo: "https://cdn.simpleicons.org/css/1572B6" },
      { name: "JavaScript", logo: "https://cdn.simpleicons.org/javascript/F7DF1E" },
      { name: "React.js", logo: "https://cdn.simpleicons.org/react/61DAFB" },
      { name: "Next.js", logo: "https://cdn.simpleicons.org/nextdotjs/000000" },
      { name: "Redux", logo: "https://cdn.simpleicons.org/redux/764ABC" },
      { name: "Tailwind CSS", logo: "https://cdn.simpleicons.org/tailwindcss/06B6D4" },
      { name: "Bootstrap", logo: "https://cdn.simpleicons.org/bootstrap/7952B3" },
      { name: "Material UI", logo: "https://cdn.simpleicons.org/mui/007FFF" },
    ],
  },
  {
    title: "Backend Development",
    subtitle: "Building APIs and server-side applications",
    skills: [
      { name: "Node.js", logo: "https://cdn.simpleicons.org/nodedotjs/5FA04E" },
      { name: "Express.js", logo: "https://cdn.simpleicons.org/express/000000" },
      { name: "C#", logo: "https://cdn.simpleicons.org/csharp/512BD4" },
      { name: "ASP.NET Core", logo: "https://cdn.simpleicons.org/dotnet/512BD4" },
    ],
  },
  {
    title: "Database & Authentication",
    subtitle: "Data management and secure authentication",
    skills: [
      { name: "MongoDB", logo: "https://cdn.simpleicons.org/mongodb/47A248" },
      { name: "Firebase", logo: "https://cdn.simpleicons.org/firebase/DD2C00" },
      { name: "SQL Server", logo: "https://cdn.simpleicons.org/microsoftsqlserver/CC2927" },
    ],
  },
  {
    title: "Tools & Platforms",
    subtitle: "Tools for efficient development and collaboration",
    skills: [
      { name: "Git", logo: "https://cdn.simpleicons.org/git/F05032" },
      { name: "GitHub", logo: "https://cdn.simpleicons.org/github/181717" },
      { name: "VS Code", logo: "https://cdn.simpleicons.org/visualstudiocode/007ACC" },
      { name: "Postman", logo: "https://cdn.simpleicons.org/postman/FF6C37" },
    ],
  },
];

const AboutUs = () => {
  return (
    <div>
      <Details/>
    <section id="skills" className="py-20 border-b md:py-24 px-4 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-blue-600 bg-blue-50 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
            My Expertise
          </span>

          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Technical Skills
          </h2>

          <p className="text-slate-500 mt-5 leading-7">
            A collection of technologies and tools I use to
            develop modern, responsive, and scalable web applications.
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-7">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  0{index + 1}
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-bold text-[#151B54]">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="min-h-24 flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3 hover:bg-blue-50 hover:border-blue-200 hover:-translate-y-1 transition-all duration-300"
                  >
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-10 h-10 object-contain"
                      loading="lazy"
                    />

                    <span className="text-xs font-semibold text-slate-700 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
    </div>
  );
};

export default AboutUs;
