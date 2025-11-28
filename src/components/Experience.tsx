import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      role: "MERN Stack Intern (Teaching Assistant)",
      company: "Road To Code",
      period: "Aug 2025 – Present",
      description: "Supporting students with MERN concepts, real projects, and debugging.",
      current: true,
    },
    {
      role: "Intern – Employability Skills & Digital Literacy with AI",
      company: "Edunet Foundation – AICTE",
      period: "14th Nov 2025 – 26th Dec 2025",
      description: "Selected for a 6-week internship through the Edunet Foundation leveraging the SkillsBuild program. Working on project-based tasks, attending technical sessions, and completing self-paced learning on SkillsBuild. Includes weekly mentor sessions, Q&A, and a final project presentation (PPT).",
      current: true,
    },
    {
      role: "Data Analytics Intern",
      company: "Infosys Springboard",
      period: "Sept 2025 – Nov 2025",
      description: "Working on real-time data analytics tasks and visualization modules.",
      current: false,
    },
    {
      role: "Web Development Intern",
      company: "Scaleful Technologies",
      period: "Dec 2024 – Feb 2025",
      description: "Built & deployed a MERN-based Recipe App with authentication and CRUD operations.",
      current: false,
    },
  ];

  return (
    <section id="experience" className="py-24 px-4 bg-background">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-12 animate-fade-in">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Experience
            </h2>
            <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground">
              My professional journey
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative space-y-8">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary hidden md:block"></div>

              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="relative pl-0 md:pl-20 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-glow hidden md:block"></div>

                  <div className="group p-8 rounded-2xl bg-gradient-card shadow-card border border-border hover:shadow-elegant hover:border-primary/30 transition-all duration-300">
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                              <Briefcase className="h-5 w-5 text-primary" />
                            </div>
                            <h3 className="text-2xl font-semibold text-foreground">
                              {exp.role}
                            </h3>
                          </div>
                          <p className="text-lg text-primary font-medium">
                            {exp.company}
                          </p>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <span className="text-sm text-muted-foreground font-medium">
                            {exp.period}
                          </span>
                          {exp.current && (
                            <span className="px-3 py-1 text-xs rounded-full bg-primary text-primary-foreground">
                              Current
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
