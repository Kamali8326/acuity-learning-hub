import { LinkedinIcon, InstagramIcon } from "../ui/SocialIcons";
import Reveal from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";
import { CONTACT } from "../../data/content";

const iconMap = { linkedin: LinkedinIcon, instagram: InstagramIcon };

export default function SocialContact() {
  return (
    <section className="py-20 sm:py-24 bg-primary-950 text-paper">
      <div className="container-page text-center flex flex-col items-center gap-6">
        <Reveal>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">Let's connect</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-paper/65 max-w-md">
            Reach out directly, or follow along for updates on upcoming workshops and school partnerships.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {CONTACT.social.map((s) => {
              const Icon = iconMap[s.icon as "linkedin" | "instagram"];
              return (
                <ButtonLink
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  icon={<Icon className="w-4 h-4" />}
                  className="!text-paper !border-paper/25 hover:!bg-paper/10"
                >
                  {s.label}
                </ButtonLink>
              );
            })}
            <ButtonLink href={`mailto:${CONTACT.email}`} variant="secondary">
              Email Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
