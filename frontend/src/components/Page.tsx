import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Wall } from '../walls';

const PAPER: Wall = { wall: '#f3f5f8', ink: '#15152e', paper: '#2438c9' };

interface PageProps {
  title?: string;
  wall?: Wall;
  /** Shown on the right side of the header */
  aside?: ReactNode;
  children: ReactNode;
}

const Page = ({ title, wall = PAPER, aside, children }: PageProps) => {
  useEffect(() => {
    document.title = title ? `${title} · Art Gallery` : 'Art Gallery';
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col" style={{ background: wall.wall, color: wall.ink }}>
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-6 sm:px-8">
        <Link to="/" className="cut-link text-lg font-extrabold tracking-tight">Art Gallery</Link>
        {aside}
      </header>
      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
};

export default Page;
