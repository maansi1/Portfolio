import { ExternalLink, Trophy } from 'lucide-react';
import { useState } from 'react';
import { achievements } from '@/lib/achievements';

const AchievementsSection = () => {
  const [expandedAchievement, setExpandedAchievement] = useState<string | null>(null);
  console.log('AchievementsSection rendering', achievements.length);

  if (!achievements || achievements.length === 0) {
    return (
      <section id="achievements" className="relative py-24 overflow-hidden glass-section">
        <div className="container mx-auto px-6 text-center"> 
          <h2 className="text-2xl text-white">No achievements loaded yet.</h2>
        </div>
      </section>
    );
  }

  return (
    <section id="achievements" className="relative py-24 overflow-hidden glass-section">
      <div className="floating-gradient w-96 h-96 bg-secondary/10 bottom-0 -left-48" />
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-3xl md:text-4xl font-bold">
            <Trophy className="inline-block mr-3 mb-1" size={36} />
            Achievements
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <div key={achievement.id} className="glass-card-hover p-6 rounded-xl border border-white/10">
              <div className="flex items-start justify-between mb-3">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {achievement.category ?? 'achievement'}
                </p>
                <span className="text-xs text-muted-foreground">{achievement.date}</span>
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{achievement.title}</h3>
              <p className="text-primary text-sm font-medium mb-2">{achievement.issuer}</p>
              {achievement.project && (
                <div className="text-sm text-primary mb-2 font-medium">Project: {achievement.project}</div>
              )}
              {achievement.projectDetails && (
                <p className="text-sm text-blue-300 mb-2">About Project: {achievement.projectDetails}</p>
              )}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{achievement.description}</p>

              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={() =>
                    setExpandedAchievement((current) =>
                      current === achievement.id ? null : achievement.id
                    )
                  }
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition"
                >
                  {expandedAchievement === achievement.id ? 'Hide details' : 'Show details'}
                </button>
                {achievement.link && (
                  <a
                    href={achievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <ExternalLink size={14} /> View
                  </a>
                )}
              </div>

              {expandedAchievement === achievement.id && (
                <div className="mt-3 p-3 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                  {achievement.projectDetails && (
                    <p className="text-sm text-muted-foreground">{achievement.projectDetails}</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
