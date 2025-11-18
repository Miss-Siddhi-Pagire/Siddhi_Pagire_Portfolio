const About = () => {
  return (
    <section id="about" className="py-24 px-4 bg-background">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-12 animate-fade-in">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              About Me
            </h2>
            <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">
                Professional Summary
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                A dedicated MERN Stack Developer and Data Analytics Enthusiast passionate about 
                building real-world applications, exploring modern technologies, and contributing 
                to scalable software solutions.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Strong academic track record with leadership experience and hands-on project 
                development. Currently working as a Data Analytics Intern and MERN Stack Teaching 
                Assistant, helping students master modern web development.
              </p>
            </div>

            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-foreground">
                  Education
                </h3>
                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-gradient-card shadow-card border border-border hover:shadow-elegant transition-all duration-300">
                    <h4 className="text-xl font-semibold text-foreground mb-2">
                      B.E. Computer Engineering
                    </h4>
                    <p className="text-primary font-medium mb-1">CGPA: 9.64 / 10</p>
                    <p className="text-muted-foreground">
                      Dr. Vithalrao Vikhe Patil College of Engineering
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Expected 2026</p>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-1 p-4 rounded-xl bg-secondary border border-border">
                      <p className="text-sm text-muted-foreground mb-1">HSC (2022)</p>
                      <p className="text-lg font-semibold text-foreground">78.83%</p>
                    </div>
                    <div className="flex-1 p-4 rounded-xl bg-secondary border border-border">
                      <p className="text-sm text-muted-foreground mb-1">SSC (2020)</p>
                      <p className="text-lg font-semibold text-foreground">96.80%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
