import { profile, siteCredit } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink/10 px-4 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 text-center">
        <p className="font-display text-lg uppercase tracking-tight">{profile.name}</p>
        <p className="font-sans text-sm text-ink/60">
          Social Media Manager • Video Editor • Cinematographer
        </p>
        <p className="font-sans text-sm text-ink/60">{profile.location}</p>
        <p className="font-sans text-xs text-ink/40">© 2026 {profile.name}</p>
        <p className="mt-2 font-hand text-xl text-ink/60">
          thanks for scrolling this far. talk soon ✨
        </p>
        <p className="mt-4 font-sans text-xs text-ink/40">
          Page edited by{" "}
          <a
            href={siteCredit.editorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink/60 hover:text-ink"
          >
            {siteCredit.editor}
          </a>{" "}
          under{" "}
          <a
            href={siteCredit.agencyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink/60 hover:text-ink"
          >
            {siteCredit.agency}
          </a>
        </p>
      </div>
    </footer>
  );
}
