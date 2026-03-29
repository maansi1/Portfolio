import { useState } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:mansisingh6201@gmail.com?subject=Portfolio Contact from ${form.name}&body=${form.message}%0A%0AFrom: ${form.email}`;
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden glass-section">
      <div className="floating-gradient w-80 h-80 bg-primary/10 top-0 right-0" />
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-4">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
          Let's build something amazing together.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-card p-8 space-y-6">
              {[
                { icon: Mail, label: "Email", value: "mansisingh6201@gmail.com", href: "mailto:mansisingh6201@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 7667250734", href: "tel:+917667250734" },
                { icon: Github, label: "GitHub", value: "github.com/maansi1", href: "https://github.com/maansi1" },
                { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/maansi", href: "https://www.linkedin.com/in/maansi-01a46a25a/" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:shadow-glow transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors">{value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
            {[
              { name: "name" as const, label: "Name", type: "text" },
              { name: "email" as const, label: "Email", type: "email" },
            ].map(({ name, label, type }) => (
              <div key={name}>
                <label className="text-sm text-muted-foreground mb-1.5 block">{label}</label>
                <input
                  type={type}
                  required
                  value={form[name]}
                  onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-glass-border/30 text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:shadow-glow transition-all text-sm"
                  placeholder={`Your ${label.toLowerCase()}`}
                />
              </div>
            ))}
            <div>
              <label className="text-sm text-muted-foreground mb-1.5 block">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-glass-border/30 text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:shadow-glow transition-all text-sm resize-none"
                placeholder="Your message"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-glow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
            >
              <Send size={16} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
