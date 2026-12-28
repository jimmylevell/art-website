import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchCategories, Category, getImageUrl } from '../services/api';
import { wallFor } from '../walls';
import Collage from './Collage';
import Frond from './Frond';
import Notice from './Notice';
import Page from './Page';

function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true);
        const categoriesResponse = await fetchCategories();
        setCategories(categoriesResponse.data);
        setError(null);
      } catch (err) {
        setError('The collections could not be loaded. Please try again in a moment.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  if (loading) return <Notice loading>Hanging the pictures…</Notice>;
  if (error) return <Notice>{error}</Notice>;
  if (categories.length === 0) return <Notice>The walls are still empty. Come back soon.</Notice>;

  return (
    <Page>
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-20 pt-4 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <div>
          <h1 className="display text-[clamp(4rem,12vw,10rem)]">
            Art{' '}
            <br />
            Gallery
          </h1>
          <p className="mt-8 max-w-md text-xl leading-relaxed">
            Discover curated collections of contemporary art, each on a wall of its own colour.
          </p>
          <a href="#collections" className="cut-button mt-8 bg-[#15152e] text-white">
            See the collections
          </a>
        </div>
        <Collage />
      </section>

      <div id="collections">
        <h2 className="sr-only">Collections</h2>
        {categories.map((category, index) => {
          const { wall, ink, paper } = wallFor(category.slug);
          const imageUrl = getImageUrl(category.titleImage);
          const flipped = index % 2 === 1;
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
                  <div className={`reveal flex justify-center ${flipped ? 'md:order-2' : ''}`}>
                    <img
                      src={imageUrl}
                      alt=""
                      loading="lazy"
                      className="framed max-h-[70vh] transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="reveal">
                  <h3 className="display text-[clamp(2.75rem,7vw,6rem)]">{category.name}</h3>
                  {category.description && (
                    <p className="mt-6 line-clamp-3 max-w-md text-lg leading-relaxed">{category.description}</p>
                  )}
                  <span className="cut-button mt-8" style={{ background: ink, color: wall }}>
                    Enter the collection
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}

export default Home;
