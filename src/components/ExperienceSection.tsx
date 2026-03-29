import { BookOpen, Trophy, TrendingUp } from "lucide-react";

const ExperienceSection = () => (
  <section className="relative py-24 overflow-hidden glass-section">
    <div className="container mx-auto px-6">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
        Training & <span className="gradient-text">Development</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
        Investing in strong technical foundations through focused training.
      </p>

      <div className="max-w-3xl mx-auto glass-card p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-lg bg-primary/10 text-primary">
            <BookOpen size={24} />
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold text-foreground">Data Structures & Algorithms Training</h3>
            <p className="text-sm text-muted-foreground">Technical Foundation Program</p>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-6">
          Completed comprehensive training in Data Structures and Algorithms, building a strong problem-solving
          foundation that supports efficient coding and scalable application development.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { icon: Trophy, text: "Problem-solving proficiency in core DSA concepts" },
            { icon: TrendingUp, text: "Active preparation with hands-on project work" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-start gap-3 p-4 rounded-lg bg-muted/30">
              <Icon size={18} className="text-primary mt-0.5 flex-shrink-0" />
              <span className="text-sm text-foreground">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
