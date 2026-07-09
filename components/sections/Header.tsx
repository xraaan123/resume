import Image from "next/image";
import type { Profile } from "@/lib/types";
import GitHubIcon from "@/components/icons/GitHubIcon";
import LinkedInIcon from "@/components/icons/LinkedInIcon";

function getSocialIcon(label: string) {
  const key = label.toLowerCase();
  if (key.includes("github")) return GitHubIcon;
  if (key.includes("linkedin")) return LinkedInIcon;
  return null;
}

export default function Header({ profile }: { profile: Profile | null }) {
  if (!profile) return null;

  return (
    <header className="mb-10 border-b border-ink/10 pb-10 text-left">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        {profile.photo_url && (
          <Image
            src={profile.photo_url}
            alt={profile.name}
            width={480}
            height={480}
            className="h-auto w-[120px] shrink-0 rounded-xl"
          />
        )}
        <div>
          <h1 className="font-serif text-4xl tracking-tight text-ink sm:text-5xl">
            {profile.name}
          </h1>
          {profile.headline && (
            <p className="mt-2 text-lg font-medium text-accent">
              {profile.headline}
            </p>
          )}
          {(profile.email || profile.phone || profile.location) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-ink/70">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {profile.email}
                </a>
              )}
              {profile.phone && <span>{profile.phone}</span>}
              {profile.location && <span>{profile.location}</span>}
            </div>
          )}
          {profile.socials.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              {profile.socials.map((social) => {
                const Icon = getSocialIcon(social.label);
                return (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex items-center gap-1.5 text-ink/70 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                    {social.label}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
      {profile.summary && (
        <p className="mt-6 leading-relaxed text-ink/80">
          {profile.summary}
        </p>
      )}
    </header>
  );
}
