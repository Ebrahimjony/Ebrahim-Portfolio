const stats = [
  {
    number: "2+",
    label: "Years of professional development experience",
    icon: "◷",
  },
  {
    number: "2",
    label: "Professional work experiences",
    icon: "▣",
  },
  {
    number: "6+",
    label: "Projects built with modern technologies",
    icon: "◈",
  },
  {
    number: "20+",
    label: "Tools and technologies explored",
    icon: "▱",
  },
];

const Details = () => {
  return (
    <section
      id="about"
      className="bg-[#0F172A] border-b text-white py-20 px-4 md:px-8"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 items-center">

        {/* Left Content */}
        <div>
          <span className="text-xs md:text-sm font-semibold tracking-[3px] text-violet-400 uppercase">
            About Me
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold leading-tight mt-5 max-w-xl">
            I build modern web applications that solve real-world problems.
          </h2>

          <p className="text-gray-400 leading-7 mt-5 text-sm md:text-base">
            I'm a Full Stack Developer with experience in building
            responsive and user-friendly web applications. I work
            with frontend and backend technologies including React.js,
            Next.js, Node.js, Express.js, C#, ASP.NET Core, MongoDB
            and SQL Server.

            I enjoy solving problems, developing useful features,
            integrating APIs and creating clean, maintainable code.
            I'm always eager to learn new technologies and improve
            my development skills.
          </p>

          {/* Signature */}
          <div className="mt-7">
            <h3 className="text-3xl md:text-4xl text-violet-400 italic font-serif">
              Ebrahim Hossain
            </h3>

            <div className="flex items-center gap-3 mt-5 text-sm text-gray-500">
              <span className="text-violet-400 text-lg">⌖</span>
              <span>Bangladesh · Full Stack Web Developer</span>
            </div>
          </div>
        </div>

        {/* Right Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex items-center gap-4 min-h-[120px] p-5 rounded-2xl border border-[#302942] bg-[#100E1B] hover:border-violet-500/60 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 shrink-0 rounded-xl bg-violet-500/15 flex items-center justify-center">
                <span className="text-violet-400 text-2xl">
                  {stat.icon}
                </span>
              </div>

              {/* Number & Label */}
              <div>
                <h3 className="text-3xl font-bold text-gray-100">
                  {stat.number}
                </h3>

                <p className="text-sm text-gray-400 leading-5 mt-1">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Details;