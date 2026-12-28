import { Link } from 'react-router-dom';
import { useCategories } from '../hooks';
import { getImageUrl } from '../services/api';
import { wallFor } from '../walls';
import Collage from './Collage';
import Frond from './Frond';
import Notice from './Notice';
import Page from './Page';

/** All themes of the paintings, each on a wall of its own colour. */
const Gallery = () => {
  const { data: categories, failed } = useCategories();

  if (failed) return <Notice>The artworks could not be loaded. Please try again in a moment.</Notice>;
  if (!categories) return <Notice loading>Hanging the pictures…</Notice>;
  if (categories.length === 0) return <Notice>The walls are still empty. Come back soon.</Notice>;

  return (
    <Page title="Gallery">
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-4 sm:px-8 md:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 className="display text-[clamp(4rem,12vw,10rem)]">Gallery</h1>
          <p className="mt-8 max-w-md text-xl leading-relaxed">Choose a theme to see the artworks.</p>
        </div>
        <div className="max-md:hidden"><Collage /></div>
      </section>

      {categories.map((category, index) => {
        const { wall, ink, paper } = wallFor(category.slug);
        const imageUrl = getImageUrl(category.titleImage);
        return (
          <Link
            key={category.id}
            to={`/category/${category.slug}`}
            className="group relative block overflow-hidden"
            style={{ background: wall, color: ink }}
          >
            <Frond
              color={paper}
              className="absolute -bottom-16 -right-10 h-[85%] rotate-12 transition-transform duration-700 ease-out group-hover:-translate-y-6 group-hover:rotate-6 max-md:hidden"
            />
            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:gap-16 lg:py-24">
              {imageUrl && (
                <div className={`reveal flex justify-center ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <img
                    src={imageUrl}
                    alt=""
                    loading="lazy"
                    className="framed max-h-[70vh] transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <div className="reveal">
                <h2 className="display text-[clamp(2.75rem,7vw,6rem)]">{category.name}</h2>
                {category.description && (
                  <p className="mt-6 line-clamp-3 max-w-md text-lg leading-relaxed">{category.description}</p>
                )}
                <span className="cut-button mt-8" style={{ background: ink, color: wall }}>See the artworks</span>
              </div>
            </div>
          </Link>
        );
      })}
    </Page>
  );
};

export default Gallery;
