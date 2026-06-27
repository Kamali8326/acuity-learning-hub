import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { LinkedinIcon, InstagramIcon } from "../ui/SocialIcons";
import FocusMark from "../ui/FocusMark";
import { SITE, CONTACT, NAV_LINKS, PROGRAMME_TRACKS, WORKSHOPS } from "../../data/content";

const iconMap = { linkedin: LinkedinIcon, instagram: InstagramIcon };

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-950 text-paper/85">
      <div className="container-page py-16 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="col-span-2 lg:col-span-1 flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <FocusMark size={32} />
            <span className="font-display font-semibold text-lg text-paper">{SITE.shortName}</span>
          </Link>
          <p className="text-sm leading-relaxed text-paper/55 max-w-xs">{SITE.tagline}</p>
          <div className="flex items-center gap-3 pt-1">
            {CONTACT.social.map((s) => {
              const Icon = iconMap[s.icon as "linkedin" | "instagram"];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full flex items-center justify-center border border-paper/15 hover:border-accent-400 hover:text-accent-400 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/50">Quick Links</h3>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm text-paper/70 hover:text-accent-300 transition-colors w-fit"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/50">Programs</h3>
          {PROGRAMME_TRACKS.map((track) => (
            <a key={track.id} href="/#programs" className="text-sm text-paper/70 hover:text-accent-300 transition-colors w-fit">
              {track.grades}
            </a>
          ))}
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/50 pt-3">Workshops</h3>
          {WORKSHOPS.slice(0, 2).map((w) => (
            <a key={w.id} href="/#workshops" className="text-sm text-paper/70 hover:text-accent-300 transition-colors w-fit line-clamp-1">
              {w.title.split(":")[0]}
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-mono text-xs uppercase tracking-widest text-paper/50">Contact</h3>
          <a href={`mailto:${CONTACT.email}`} className="flex items-start gap-2 text-sm text-paper/70 hover:text-accent-300 transition-colors">
            <Mail className="w-4 h-4 mt-0.5 shrink-0" />
            <span className="break-all">{CONTACT.email}</span>
          </a>
          <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`} className="flex items-start gap-2 text-sm text-paper/70 hover:text-accent-300 transition-colors">
            <Phone className="w-4 h-4 mt-0.5 shrink-0" />
            {CONTACT.phone}
          </a>
          <p className="flex items-start gap-2 text-sm text-paper/70">
            <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
            {CONTACT.office}
          </p>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-paper/45">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>{SITE.recognition}</p>
        </div>
      </div>
    </footer>
  );
}
