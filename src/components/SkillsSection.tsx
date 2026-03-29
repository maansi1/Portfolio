import { useEffect, useState } from "react";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "PHP", "Kotlin"],
    icon: "💻",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Frontend",
    skills: ["React", "HTML", "CSS"],
    icon: "🎨",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Backend",
    skills: ["Spring Boot", "Node.js", "REST APIs"],
    icon: "⚙️",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Database",
    skills: ["PostgreSQL"],
    icon: "🗄️",
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Cloud / Tools / Other",
    skills: ["AWS", "DSA", "App Development"],
    icon: "☁️",
    color: "from-indigo-500 to-purple-500"
  },
];

const SkillsSection = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Simple animation without complex timing
    const timer = setTimeout(() => {
      skillCategories.forEach((category) => {
        category.skills.forEach((skill) => {
          setAnimatedSkills(prev => new Set([...prev, `${category.title}-${skill}`]));
        });
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden bg-[rgba(10,17,34,0.68)] border border-[rgba(90,130,220,0.22)] backdrop-blur-[18px] shadow-[0_20px_70px_rgba(8,9,20,0.55)] rounded-3xl"
    >
      {/* Animated background elements */}
      <div className="floating-gradient w-80 h-80 bg-secondary/15 bottom-0 right-0 animate-pulse" />
      <div className="absolute top-20 left-20 w-32 h-32 bg-primary/5 rounded-full animate-bounce" />
      <div className="absolute bottom-32 left-1/4 w-24 h-24 bg-secondary/10 rounded-full animate-ping" />

      <div className="container mx-auto px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
          Technologies and tools I work with to build modern applications.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((cat, categoryIndex) => (
            <div
              key={cat.title}
              className="glass-card-hover p-6 group relative overflow-hidden hover:scale-105 transition-all duration-300"
              onMouseEnter={() => setHoveredCategory(cat.title)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              {/* Floating background animation */}
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                   style={{
                     background: (() => {
                       const parts = cat.color.split(" ");
                       const fromColor = parts[0]?.replace("from-", "") ?? "#ffffff";
                       const toColor = parts[1]?.replace("to-", "") ?? "#ffffff";
                       return `linear-gradient(135deg, ${fromColor}, ${toColor})`;
                     })(),
                   }}
              />

              {/* Category header with icon */}
              <div className="flex items-center gap-3 mb-6">
                <div className="text-2xl">
                  {cat.icon}
                </div>
                <h3 className="font-heading font-semibold text-foreground text-sm uppercase tracking-wider group-hover:text-primary transition-colors duration-300">
                  {cat.title}
                </h3>
              </div>

              {/* Skills container with sliding animation */}
              <div className="relative overflow-hidden">
                <div
                  className="flex flex-wrap gap-2 transform transition-transform duration-300 group-hover:translate-x-1"
                >
                  {cat.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      style={{ transitionDelay: `${skillIndex * 60}ms` }}
                      className={`px-3 py-1.5 text-sm rounded-lg border cursor-default transform transition-all duration-500 ease-out
                        ${loaded ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}
                        hover:scale-110 hover:shadow-lg hover:-translate-y-1
                        ${animatedSkills.has(`${cat.title}-${skill}`)
                          ? 'bg-primary/10 text-primary border-primary/20'
                          : 'bg-slate-800 text-slate-300 border-slate-700'}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Animated underline */}
                <div className="mt-4 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />
              </div>

              {/* Floating particles effect */}
              <div className="absolute top-2 right-2 w-2 h-2 bg-primary/30 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-2 left-2 w-1 h-1 bg-secondary/40 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Interactive skill showcase */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-6 py-3 glass-card rounded-full">
            <div className="flex gap-2">
              {['React', 'Spring Boot', 'PostgreSQL', 'AWS'].map((skill, index) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full animate-bounce hover:animate-pulse transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
            <span className="text-muted-foreground text-sm">•</span>
            <span className="text-primary font-medium animate-pulse">Always Learning</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
