import { useEffect, type ReactNode } from 'react';
import { ARTIST } from '../content';
import { PAPER, type Wall } from '../walls';
import SiteNav from './SiteNav';

interface PageProps {
  title?: string;
  wall?: Wall;
  children: ReactNode;
}

const Page = ({ title, wall = PAPER, children }: PageProps) => {
  useEffect(() => {
    document.title = title ? `${title} · ${ARTIST}` : `${ARTIST} · Paintings`;
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col" style={{ background: wall.wall, color: wall.ink }}>
      <SiteNav wall={wall} />
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
};

export default Page;
