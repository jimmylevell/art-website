import { useState, type KeyboardEvent } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCategories } from '../hooks';
import type { Wall } from '../walls';
import { ARTIST } from '../content';

const link = ({ isActive }: { isActive: boolean }) => `cut-link py-1 ${isActive ? 'cut-link-active' : ''}`;

const Chevron = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
    <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/** Name of the artist and the menu, with the themes of the paintings below "Gallery". */
const SiteNav = ({ wall }: { wall: Wall }) => {
  const { data: categories } = useCategories();
  const [menuOpen, setMenuOpen] = useState(false);
  const [themesOpen, setThemesOpen] = useState(false);

  const close = () => {
    setMenuOpen(false);
    setThemesOpen(false);
  };
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') close();
  };
  const panel = { background: wall.ink, color: wall.wall };

  return (
    <header className="relative z-20 mx-auto w-full max-w-7xl px-5 py-6 sm:px-8" onKeyDown={closeOnEscape}>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <Link to="/" onClick={close} className="cut-link text-xl font-extrabold tracking-tight">{ARTIST}</Link>

        <button
          type="button"
          className="cut-button !px-5 !py-2 lg:hidden"
          style={panel}
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav id="menu" aria-label="Main" className={`w-full lg:block lg:w-auto ${menuOpen ? '' : 'hidden'}`}>
          <ul className="flex flex-col gap-3 pb-6 text-xl font-semibold lg:flex-row lg:items-center lg:gap-7 lg:pb-0 lg:text-base">
            <li><NavLink to="/" onClick={close} className={link}>Home</NavLink></li>
            <li
              className="relative"
              onPointerEnter={(event) => event.pointerType === 'mouse' && setThemesOpen(true)}
              onPointerLeave={(event) => event.pointerType === 'mouse' && setThemesOpen(false)}
            >
              <span className="flex items-center gap-1">
                <NavLink to="/gallery" onClick={close} className={link}>Gallery – Artworks</NavLink>
                {!!categories?.length && (
                  <button
                    type="button"
                    className="p-2"
                    aria-label="Themes"
                    aria-expanded={themesOpen}
                    aria-controls="themes"
                    onClick={() => setThemesOpen(!themesOpen)}
                  >
                    <Chevron open={themesOpen} />
                  </button>
                )}
              </span>
              {themesOpen && !!categories?.length && (
                <div id="themes" className="lg:absolute lg:left-0 lg:top-full lg:pt-2">
                  <ul className="mt-2 min-w-56 space-y-2 px-6 py-5 lg:mt-0" style={panel}>
                    {categories.map((category) => (
                      <li key={category.id}>
                        <NavLink to={`/category/${category.slug}`} onClick={close} className={link}>
                          {category.name}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
            <li><NavLink to="/biography" onClick={close} className={link}>Artist biography</NavLink></li>
            <li><NavLink to="/vision" onClick={close} className={link}>Artistic vision</NavLink></li>
            <li><NavLink to="/contact" onClick={close} className={link}>Contact</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default SiteNav;
