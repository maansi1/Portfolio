import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "@/lib/projects";

const ProjectsSection = () => (
  <section id="projects" className="relative py-24 overflow-hidden glass-section">
    <div className="floating-gradient w-96 h-96 bg-secondary/10 bottom-0 -left-48" />
    <div className="container mx-auto px-6">
      <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
        Featured <span className="gradient-text">Projects</span>
      </h2>
      <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
        A selection of projects showcasing my development skills.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((project) => (
          <Link key={project.id} to={`/projects/${project.id}`} className="glass-card-hover p-6 flex flex-col group cursor-pointer">
            {/* Project image */}
            <img
              src={(project.images && project.images.length > 0) ? project.images[0] : '/images/default-project.svg'}
              alt={`${project.title} screenshot`}
              className="w-full h-40 object-cover rounded-lg mb-4"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.fallback) {
                  img.dataset.fallback = 'true';
                  img.src = '/images/default-project.svg';
                }
              }}
            />

            {/* Gradient header bar */}
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-primary to-secondary mb-5 opacity-60 group-hover:opacity-100 transition-opacity" />

            <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{project.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">{project.desc}</p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary border border-primary/15">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                <ExternalLink size={14} /> View Details
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
