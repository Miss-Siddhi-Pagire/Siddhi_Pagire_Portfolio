import { Code2, Database, Layout, Server, BarChart3, Wrench } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Languages",
      skills: ["C++", "Python", "SQL", "JavaScript", "TypeScript"],
    },
    {
      icon: Layout,
      title: "Frontend",
      skills: ["HTML", "CSS", "Tailwind CSS", "React.js", "Responsive Design"],
    },
    {
      icon: Server,
      title: "Backend",
      skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
    },
    {
      icon: Database,
      title: "Databases",
      skills: ["MongoDB", "MySQL", "Database Design"],
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      skills: ["Power BI", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    },
    {
      icon: Wrench,
      title: "Tools",
      skills: ["Git", "GitHub", "Netlify", "Render", "VS Code"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-4 bg-gradient-subtle">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-12 animate-fade-in">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Tech Stack
            </h2>
            <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground">
              Technologies and tools I work with
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-card shadow-card border border-border hover:shadow-elegant hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-gradient-primary transition-all duration-300">
                      <category.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
