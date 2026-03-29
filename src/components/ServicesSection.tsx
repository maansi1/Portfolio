import { Layers, Server, Monitor, Database } from "lucide-react";

const services = [
  {
    icon: Layers,
    title: "Full Stack App Development",
    desc: "Build responsive and modern web applications using frontend and backend technologies like React, Spring Boot, and PostgreSQL.",
  },
  {
    icon: Server,
    title: "Backend API Development",
    desc: "Develop scalable and structured backend APIs with secure architecture and clean integration support.",
  },
  {
    icon: Monitor,
    title: "Responsive UI Integration",
    desc: "Create pixel-perfect, responsive user interfaces that work beautifully across all devices and screen sizes.",
  },
  {
    icon: Database,
    title: "Database-Driven Applications",
    desc: "Design and implement robust database architectures for data-intensive web applications.",
  },
];

const ServicesSection = () => (
  <section id="services" className="relative py-24 overflow-hidden glass-section">
    <div className="floating-gradient w-72 h-72 bg-primary/10 top-20 left-0" />
    <div className="container mx-auto px-6">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
        <span className="gradient-text">Services</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
        What I can help you build.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {services.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="glass-card-hover p-7 group">
            <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4 group-hover:shadow-glow transition-all duration-300">
              <Icon size={24} />
            </div>
            <h3 className="font-heading font-semibold text-foreground mb-2">{title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
