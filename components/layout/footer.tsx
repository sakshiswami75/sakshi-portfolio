import SocialLinks from "@/components/shared/SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sakshi Swami. All rights reserved.
        </p>

        <p className="text-sm text-muted-foreground">
          Built with Next.js & Tailwind CSS
        </p>

        <SocialLinks />
      </div>
    </footer>
  );
}
