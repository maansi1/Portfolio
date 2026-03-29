import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-glass-border/20 py-8">
    <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} <span className="gradient-text font-semibold">Maansi</span>. All rights reserved.
      </p>
      <div className="flex gap-3">
        {[
          { icon: Github, href: "https://github.com/maansi1" },
          { icon: Linkedin, href: "https://www.linkedin.com/in/maansi-01a46a25a/" },
          { icon: Mail, href: "mailto:mansisingh6201@gmail.com" },
        ].map(({ icon: Icon, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-muted-foreground hover:text-primary transition-colors"
          >
            <Icon size={16} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
