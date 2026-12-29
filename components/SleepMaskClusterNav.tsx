import Link from 'next/link';
import { sleepMaskHubGroups } from '@/lib/sleep-mask-hub';

export function SleepMaskClusterNav({ currentPath }: { currentPath: string }) {
  return (
    <nav aria-label="Sleep mask guides" className="mt-10 rounded-2xl border bg-card p-5">
      <h2 className="text-lg font-semibold tracking-tight">Sleep mask guides, grouped</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        These pages are research-based. This site has not worn the masks. Darken the room first.
        Open the group that matches the problem, rather than scanning one long list.
      </p>
      <div className="mt-5 space-y-6">
        {sleepMaskHubGroups.map((group) => {
          const links = group.links.filter((link) => link.href !== currentPath);
          if (links.length === 0) return null;
          return (
            <section key={group.title}>
              <h3 className="text-sm font-semibold tracking-tight text-foreground">{group.title}</h3>
              <ul className={`mt-2 grid gap-1 ${links.length > 3 ? 'sm:grid-cols-2' : ''}`}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 max-w-full items-center break-words text-sm font-medium text-primary underline underline-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </nav>
  );
}
