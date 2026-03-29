import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "KENDRIYA VIDYALAYA Army No. I Jodhpur",
    status: "Matriculation (10th Grade) Completed",
    year: "2021",
    desc: "Matriculation completed with a strong foundation in science and mathematics, including computer science exposure.",
  },
  {
    degree: "Diploma in Computer Science Engineering",
    status: "Completed",
    year: "2024",
    desc: "Built a strong foundation in programming, data structures, and software development fundamentals.",
  },
  {
    degree: "B.Tech in Computer Science Engineering",
    status: "Currently Pursuing",
    year: "Expected 2027",
    desc: "Deepening expertise in full stack development, cloud computing, and modern software engineering practices.",
  },
];

const EducationSection = () => (
  <section id="education" className="relative py-24 overflow-hidden glass-section">
    <div className="floating-gradient w-64 h-64 bg-primary/10 top-10 -left-32" />
    <div className="container mx-auto px-6">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
        <span className="gradient-text">Education</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
        My academic journey in Computer Science Engineering.
      </p>

      <div className="max-w-2xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/30 to-transparent" />

        <div className="space-y-8">
          {education.map((item, i) => (
            <div key={i} className="relative pl-16">
              {/* Timeline dot */}
              <div className="absolute left-3.5 top-6 w-5 h-5 rounded-full bg-primary/20 border-2 border-primary shadow-glow flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>

              <div className="glass-card-hover p-6">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap size={18} className="text-primary" />
                    <h3 className="font-heading font-semibold text-foreground">{item.degree}</h3>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {item.year}
                  </span>
                </div>
                <span className="text-sm text-secondary font-medium">{item.status}</span>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default EducationSection;
