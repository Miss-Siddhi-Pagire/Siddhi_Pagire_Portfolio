import { Award, Users, Trophy, Target } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      icon: Trophy,
      title: "Gold Medalist",
      description: "1st Rank in 2nd & 3rd year Engineering",
      highlight: true,
    },
    {
      icon: Users,
      title: "President of CEAS",
      description: "Leading the Computer Engineering Association (2025–26)",
      highlight: false,
    },
    {
      icon: Target,
      title: "Main Event Coordinator",
      description: "COGNOTSAV 2025 - Technical Symposium",
      highlight: false,
    },
    {
      icon: Award,
      title: "Technical Competitions",
      description: "Participated in SIH, Infosys Ideathon, Flipkart Grid",
      highlight: false,
    },
  ];

  const softSkills = [
    "Leadership",
    "Communication",
    "Time Management",
    "Team Collaboration",
    "Adaptability",
    "Problem Solving",
  ];

  return (
    <section id="achievements" className="py-24 px-4 bg-background">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-16 animate-fade-in">
          {/* Achievements Section */}
          <div className="space-y-12">
            <div className="space-y-4 text-center max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Achievements & Leadership
              </h2>
              <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
              <p className="text-lg text-muted-foreground">
                Recognition and responsibilities
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`group p-8 rounded-2xl shadow-card border transition-all duration-300 animate-fade-in-up ${
                    achievement.highlight
                      ? "bg-gradient-primary border-primary shadow-glow"
                      : "bg-gradient-card border-border hover:shadow-elegant hover:border-primary/30"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl transition-all duration-300 ${
                        achievement.highlight
                          ? "bg-white/10"
                          : "bg-primary/10 group-hover:bg-gradient-primary"
                      }`}
                    >
                      <achievement.icon
                        className={`h-6 w-6 ${
                          achievement.highlight
                            ? "text-white"
                            : "text-primary group-hover:text-primary-foreground"
                        }`}
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3
                        className={`text-xl font-semibold ${
                          achievement.highlight ? "text-white" : "text-foreground"
                        }`}
                      >
                        {achievement.title}
                      </h3>
                      <p
                        className={`${
                          achievement.highlight ? "text-white/90" : "text-muted-foreground"
                        }`}
                      >
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills Section */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-semibold text-foreground mb-2">
                Soft Skills
              </h3>
              <p className="text-muted-foreground">
                Essential skills for professional success
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {softSkills.map((skill, index) => (
                <div
                  key={index}
                  className="px-6 py-3 rounded-full bg-gradient-card shadow-card border border-border hover:shadow-elegant hover:border-primary/30 transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <span className="text-foreground font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
