import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "DishDelight",
      subtitle: "MERN Recipe App",
      description: "Full-stack recipe application with user authentication, CRUD operations for recipes, favorites functionality, search feature, and responsive design.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      github: "https://github.com/Miss-Siddhi-Pagire/food-recipe-app",
      demo: null,
    },
    {
      title: "BookStore",
      subtitle: "MERN Ecommerce Platform",
      description: "Complete ecommerce platform for books with authentication, shopping cart, admin panel for book management, and order processing.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
      github: "https://github.com/Miss-Siddhi-Pagire/BookStore_MERN",
      demo: null,
    },
    {
      title: "QuickChat",
      subtitle: "Real-Time Chat Application",
      description: "Real-time messaging application with Socket.io integration, group chat functionality, user authentication, and instant message delivery.",
      tech: ["React", "Socket.io", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/Miss-Siddhi-Pagire/QuickChat_Application_MERN_May-2025",
      demo: null,
    },
  ];

  return (
    <section id="projects" className="py-24 px-4 bg-gradient-subtle">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-12 animate-fade-in">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Featured Projects
            </h2>
            <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground">
              Real-world applications built with modern technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group flex flex-col p-8 rounded-2xl bg-gradient-card shadow-card border border-border hover:shadow-elegant hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-primary font-medium">{project.subtitle}</p>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-sm rounded-full bg-secondary text-secondary-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-6 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  {project.demo && (
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-primary hover:shadow-glow transition-all duration-300"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              asChild
            >
              <a href="https://github.com/Miss-Siddhi-Pagire" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                View More on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
