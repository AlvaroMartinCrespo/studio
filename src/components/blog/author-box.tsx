import Image from 'next/image';
import Link from 'next/link';
import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';
import { profile } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { BlueskyIcon } from '@/components/shared/bluesky-icon';

// Pon a `false` si no quieres que se muestre la nota sobre el uso de IA.
const SHOW_AI_NOTICE = true;

const socialLinks = [
  { label: 'GitHub', href: profile.socials.github, Icon: Github },
  { label: 'LinkedIn', href: profile.socials.linkedin, Icon: Linkedin },
  { label: 'Bluesky', href: profile.socials.bluesky, Icon: BlueskyIcon },
  { label: 'Instagram', href: profile.socials.instagram, Icon: Instagram },
  { label: 'X (Twitter)', href: profile.socials.twitter, Icon: Twitter },
];

export function AuthorBox() {
  return (
    <aside
      aria-label="Sobre el autor"
      className="mt-16 flex flex-col items-center gap-4 border-t pt-10 text-center"
    >
      <Image
        src={profile.avatar}
        alt={`Foto de ${profile.name}`}
        width={80}
        height={80}
        className="h-20 w-20 rounded-full border object-cover shadow-sm"
      />
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Autor</p>
        <Link
          href="/about"
          rel="author"
          className="font-headline text-lg font-semibold hover:text-primary hover:underline"
        >
          {profile.name}
        </Link>
        <p className="text-sm text-muted-foreground">{profile.title}</p>
      </div>
      <nav aria-label="Redes sociales del autor" className="flex items-center gap-1">
        {socialLinks.map(({ label, href, Icon }) => (
          <Button key={label} variant="ghost" size="icon" asChild>
            <a href={href} target="_blank" rel="me noopener noreferrer" aria-label={label}>
              <Icon className="h-5 w-5" />
            </a>
          </Button>
        ))}
      </nav>
      {SHOW_AI_NOTICE && (
        <p className="max-w-md text-xs text-muted-foreground">
          Este artículo se ha generado con ayuda de inteligencia artificial.
        </p>
      )}
    </aside>
  );
}
