import { Code2, GraduationCap, Rocket } from "lucide-react";

const highlights = [
  { icon: GraduationCap, title: "Diploma in CSE", desc: "Completed 2024" },
  { icon: Code2, title: "B.Tech in CSE", desc: "Pursuing · Expected 2027" },
  { icon: Rocket, title: "Full Stack Focus", desc: "React, Spring Boot & More" },
];

const AboutSection = () => (
  <section id="about" className="relative py-24 overflow-hidden glass-section">
    <div className="floating-gradient w-72 h-72 bg-secondary/15 -top-20 right-0" />
    <div className="container mx-auto px-6">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
        About <span className="gradient-text">Me</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-14">
        A dedicated and ambitious developer focused on full stack application development and backend APIs.
      </p>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="glass-card p-8 space-y-5">
          <p className="text-foreground leading-relaxed">
            I'm Maansi — a developer who thrives on building practical, real-world projects. I specialize in
            <span className="text-primary font-medium"> React</span> and
            <span className="text-primary font-medium"> Spring Boot</span>, with a deep interest in the Java Full Stack domain.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Having completed my Diploma in CSE in 2024, I'm currently pursuing my B.Tech in Computer Science Engineering,
            expected to graduate in 2027. I'm passionate about strengthening my technical foundation through DSA, modern
            web technologies, and hands-on project work.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            My goal is to continuously grow as a developer, contribute to impactful projects, and build applications that
            solve real problems.
          </p>
        </div>

        <div className="grid gap-4">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-card-hover p-5 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Icon size={24} />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
