import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

const links = [
  {
    label: "LinkedIn",
    href: siteConfig.links.linkedin,
    icon: <LinkedInMark />,
    external: true,
  },
  {
    label: "GitHub",
    href: siteConfig.links.github,
    icon: <GitHubMark />,
    external: true,
  },
  {
    label: "Email",
    href: siteConfig.links.email ? `mailto:${siteConfig.links.email}` : "",
    icon: <Mail aria-hidden="true" className="h-4 w-4" />,
    external: false,
  },
];

function LinkedInMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.986 20.452H3.685V9h3.301v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export default function SocialLinks({ showLabels = false }: { showLabels?: boolean }) {
  return (
    <nav
      aria-label="Contact and social links"
      className={`flex flex-wrap items-center gap-2 ${showLabels ? "gap-3" : ""}`}
    >
      {links
        .filter((link) => link.href)
        .map(({ label, href, icon, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-border/70 text-muted-foreground transition-colors duration-200 hover:border-foreground/20 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              showLabels ? "px-3.5 py-2 text-sm" : "h-10 w-10"
            }`}
          >
            {icon}
            {showLabels && <span>{label}</span>}
          </a>
        ))}
    </nav>
  );
}
