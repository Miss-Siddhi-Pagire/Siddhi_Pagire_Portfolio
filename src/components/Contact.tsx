import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import ContactFormDialog from "./ContactFormDialog";

const Contact = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "siddhipagire825@gmail.com",
      link: "mailto:siddhipagire825@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9421329709",
      link: "tel:+919421329709",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "siddhi-pagire",
      link: "https://www.linkedin.com/in/siddhi-pagire-108a792b3",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "Miss-Siddhi-Pagire",
      link: "https://github.com/Miss-Siddhi-Pagire",
    },
  ];

  return (
    <section id="contact" className="py-24 px-4 bg-gradient-subtle">
      <div className="container max-w-6xl mx-auto">
        <div className="space-y-12 animate-fade-in">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Get In Touch
            </h2>
            <div className="h-1 w-24 bg-gradient-primary mx-auto rounded-full"></div>
            <p className="text-lg text-muted-foreground">
              Let's connect and build something amazing together
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith("http") ? "_blank" : undefined}
                  rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group p-8 rounded-2xl bg-gradient-card shadow-card border border-border hover:shadow-elegant hover:border-primary/30 transition-all duration-300 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-gradient-primary transition-all duration-300">
                      <info.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground mb-1">{info.label}</p>
                      <p className="text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-12 text-center space-y-6">
              <div className="p-8 rounded-2xl bg-gradient-card shadow-card border border-border">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h3 className="text-xl font-semibold text-foreground">Location</h3>
                </div>
                <p className="text-muted-foreground">
                  Dr. Vithalrao Vikhe Patil College of Engineering
                </p>
                <p className="text-muted-foreground">Maharashtra, India</p>
              </div>

              <div className="pt-6">
                <Button
                  size="lg"
                  className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                  onClick={() => setIsContactFormOpen(true)}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Send Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <ContactFormDialog 
        open={isContactFormOpen} 
        onOpenChange={setIsContactFormOpen} 
      />
    </section>
  );
};

export default Contact;
