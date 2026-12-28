import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchArtPieceById, ArtPiece, getImageUrl } from '../services/api';
import { wallFor } from '../walls';
import Notice from './Notice';
import Page from './Page';

const ArtworkDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [piece, setPiece] = useState<ArtPiece | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadArtPiece = async () => {
      if (!id) {
        setError('No artwork ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const artPiece = await fetchArtPieceById(id);
        setPiece(artPiece);
        setError(null);
      } catch (err) {
        setError('Failed to load art piece. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadArtPiece();
  }, [id]);

  if (loading) return <Notice loading>Fetching the artwork…</Notice>;
  if (error || !piece) return <Notice>{error || 'Artwork not found'}</Notice>;

  const imageUrl = getImageUrl(piece.image);
  const title = piece.title || 'Untitled';

  return (
    <Page
      title={title}
      wall={wallFor(piece.category?.slug)}
      aside={
        piece.category && (
          <Link to={`/category/${piece.category.slug}`} className="cut-link font-semibold">
            Back to {piece.category.name}
          </Link>
        )
      }
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pb-16 pt-4 sm:px-8 lg:grid-cols-[1.8fr_1fr] lg:gap-16">
        {imageUrl && (
          <div className="flex justify-center">
            <img src={imageUrl} alt={title} className="framed lay-down max-h-[80vh]" />
          </div>
        )}

        {/* The label next to the artwork */}
        <div className="bg-white p-8 text-[#15152e]">
          <h1 className="text-4xl font-extrabold leading-none tracking-tight">{title}</h1>
          {piece.category && <p className="mt-3 font-semibold">{piece.category.name}</p>}
          <p className="mt-6 whitespace-pre-wrap leading-relaxed">{piece.description}</p>
          {piece.createdAt && (
            <p className="mt-6 text-sm">
              Added {new Date(piece.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          )}
        </div>
      </div>
    </Page>
  );
};

export default ArtworkDetail;
