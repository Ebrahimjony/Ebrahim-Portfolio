const Project = () => {
    const projects = [
        {
            id: 1,
            name: "E-Commerce Restaurant Service",
            title: "Full Stack Web Application",
            description: "An online restaurant service platform where customers can register, explore food menus, place orders, make secure payments, and receive home delivery. Admins can manage users, menus, orders, and delivery operations through a dedicated dashboard.",
            technologies: ["React.js", "Material UI", "Node.js", "Express.js", "MongoDB", "Firebase"],
            link: "https://github.com/Ebrahimjony/Doctor-Client",
            image: "/images/project1.png",
            live: "https://bistro-boss-d9600.web.app/",
            number: "01",
        },
        {
            id: 2,
            name: "Pro-First Delivery Service",
            title: "Full Stack Web Application",
            description: "An online delivery management platform designed to provide fast and reliable product delivery. Customers can register, place delivery orders, and track their shipments. The system supports multiple roles, including Customer, Delivery Personnel, Owner, and Admin. Admins can manage users, delivery orders, and overall platform operations.",
            technologies: ["React.js", "Material UI", "Node.js", "Express.js", "MongoDB", "Firebase"],
            link: "https://github.com/Ebrahimjony/pro-first-Server",
            image: "/images/project2.png",
            live: "#",
            number: "02",
        },
        {
            id: 3,
            name: "Job Portal",
            title: "Full Stack Web Application",
            description: "An online job search platform that helps users find suitable job opportunities. Users can register, browse job listings, search for preferred positions, and view detailed job information. Admins can manage job postings, users, and overall platform activities.",
            technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Firebase"],
            link: "https://github.com/Ebrahimjony/Job-portal-client",
            image: "/images/project3.png",
            number: "03",
        },
        {
            id: 4,
            name: "Online Dentist Doctor Appointment",
            title: "Full Stack Web Application",
            description: "An online dental appointment booking platform where patients can register, explore dentist profiles, check available time slots, and book appointments. Dentists can manage their schedules and appointments, while Admins can manage doctors, patients, appointments, and overall system operations.",
            technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Firebase"],
            link: "https://github.com/Ebrahimjony/Doctor-Client",
            image: "/images/project4.png",
            number: "04",
        },
        {

            id: 5,
            name: "Gozaria Nobodigonto Club Member",
            title: "Club Member Management System",
            description: "A club member management system where members can submit their monthly fees by providing transaction numbers. Admins can verify payment transactions and confirm the payments. Once approved, the monthly fee payment status is automatically updated and displayed on the user's dashboard.",
            technologies: ["React.js", "Tailwind CSS", "Firebase", "Firestore"],
            link: "YOUR_GITHUB_LINK",
            live:"https://gnc-5191.ai.studio/",
            image: "/images/project5.png",
            number: "05",

        },
        {
            id: 6,
            name: "AGRO TRAD",
            title: "Agricultural Machinery E-commerce Website",
            description: "An agricultural machinery platform that allows customers to explore and view different types of farming and egg incubation machines. Customers can search for products, view product details, and submit order requests. Admins can manage products, update product information, and handle customer inquiries and orders.",
            technologies: ["React.js", "Tailwind CSS", "Firebase", "Firestore"],
            link: "https://github.com/Ebrahimjony/agro-trad",
            live:"https://agro-trad.web.app/",
            image: "/images/project6.png",
            number: "06",
        },
    ];

    //  const projects = [
    //     {
    //         id: 1,
    //         title: "CRM Development and Workflow Automation at SHAZMLC",
    //         description:
    //             "During my work with SHAZMLC, I expanded an existing CRM with modules for lead management, brokerage requests, and workflow automation.",
    //         technologies: ["Back-end", "Front-end", "Next.js"],
    //         image: "/images/project-1.png",
    //         link: "/projects/crm-development",
    //     },
    // ];

    return (
        <section className=" bg-[#0F172A] border-b text-white py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Section Heading */}
                <div className="mb-10 text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-white">
                        My Portfolio
                    </p>

                    <h2 className="text-3xl font-bold text-white md:text-4xl">
                        Featured Projects
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-white">
                        Explore some of my recent projects, development work,
                        and creative solutions.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {/* Project Image */}
                            <div className="relative h-56 overflow-hidden sm:h-64 lg:h-[310px]">
                                <img
                                    src={project.image}
                                    alt={project.name}
                                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                                />

                                {/* Technology Badges */}
                                <div className="absolute left-3 bottom-3 flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="badge border-0 bg-base-100/95 px-3 py-3 text-xs font-semibold text-base-content shadow-sm"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Project Content */}
                            <div className="flex flex-1 flex-col p-5 sm:p-6">

                                <h3 className="mb-3 text-xl font-bold leading-7 text-base-content">
                                    {project.name}
                                </h3>

                                <p className="text-sm leading-6 text-base-content/70">
                                    {project.description}
                                </p>

                                {/* Bottom Actions */}
                                <div className="mt-auto flex items-center gap-3 border-t border-base-300 pt-4 mt-5">

                                    {/* External Link */}
                                    <a
                                        href={project.live}
                                        aria-label={`Open ${project.live} || disabled in a new tab`}
                                        className="btn btn-square btn-outline border-base-300"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M7 17 17 7" />
                                            <path d="M7 7h10v10" />
                                        </svg>
                                    </a>

                                    {/* View Details */}
                                    <a
                                        href={project.link}
                                        className="btn btn-neutral flex-1 text-sm font-semibold"
                                    >
                                        GitHub Link
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}

                </div>
            </div>
        </section>
    );
};

export default Project;