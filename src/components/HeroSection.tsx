import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ChevronDown, Download } from "lucide-react";
const profileImg = "https://i.postimg.cc/HnkKmpJD/profile.jpg";

const roles = ["Passionate Web Developer", "Java Full Stack Specialist", "Full Stack Developer", "Spring Boot Enthusiast"];
const techTags = ["React", "Spring Boot", "Java", "PostgreSQL", "AWS", "Node.js", "REST APIs"];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const handleResumeDownload = async () => {
    try {
      const response = await fetch("/resume.pdf");

      if (!response.ok) {
        throw new Error("Resume download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "Maansi_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      window.open("/resume.pdf", "_blank", "noopener,noreferrer");
    }
  };

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(current.slice(0, displayText.length + 1));
          if (displayText.length + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setDisplayText(current.slice(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 glass-section"
      style={{
        background: 'radial-gradient(circle at 22% 18%, rgba(40, 112, 255, 0.16), transparent 35%), radial-gradient(circle at 85% 35%, rgba(54, 215, 255, 0.12), transparent 42%), linear-gradient(135deg, #02050f 0%, #0a142b 45%, #060f1f 100%)',
      }}
    >
      {/* Background effects */}
      <div className="floating-gradient w-96 h-96 bg-primary/30 top-20 -left-48 animate-float" />
      <div className="floating-gradient w-80 h-80 bg-secondary/20 bottom-20 -right-40 animate-float" style={{ animationDelay: "3s" }} />
      <div className="floating-gradient w-64 h-64 bg-primary/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile Image */}
          <div className="relative flex-shrink-0 order-first lg:order-last">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-primary opacity-60 blur-xl animate-glow-pulse" />
              <div className="relative w-full h-full rounded-full border-2 border-primary/40 overflow-hidden shadow-glow-lg">
                <img src={profileImg} alt="Maansi" className="w-full h-full object-cover" width={512} height={512} />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-primary font-medium mb-2 tracking-wider uppercase text-sm">Hello, I'm</p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-foreground">
              Maansi
            </h1>
            <div className="h-10 mb-6">
              <span className="text-xl md:text-2xl font-heading gradient-text">
                {displayText}
              </span>
              <span className="border-r-2 border-primary ml-0.5 animate-blink">&nbsp;</span>
            </div>
            <p className="text-muted-foreground text-lg max-w-xl mb-8 leading-relaxed mx-auto lg:mx-0">
              A passionate web developer specializing in React and Spring Boot, dedicated to building scalable, modern web applications with clean architecture in the Java Full Stack domain.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <a href="#projects" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-glow-lg transition-all duration-300 hover:-translate-y-0.5">
                View Projects
              </a>
              <a href="#contact" className="px-6 py-3 rounded-lg glass-card border-primary/30 text-foreground font-semibold hover:border-primary/60 hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5">
                Contact Me
              </a>
              <button
                type="button"
                onClick={handleResumeDownload}
                className="px-6 py-3 rounded-lg glass-card border-primary/30 text-foreground font-semibold hover:border-primary/60 hover:shadow-glow transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Download size={16} /> Download Resume
              </button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
              {[
                { icon: Github, href: "https://github.com/maansi1", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/maansi-01a46a25a/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:mansisingh6201@gmail.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg glass-card text-muted-foreground hover:text-primary hover:border-primary/40 hover:shadow-glow transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 mt-8 justify-center lg:justify-start">
              {techTags.map((tag, i) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full glass-card text-primary/80 border-primary/20"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-float">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={18} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
