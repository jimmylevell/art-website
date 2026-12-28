import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
    fetchCategoryBySlug,
    fetchArtPiecesByCategory,
    Category,
    ArtPiece as ArtPieceType,
    getImageUrl
} from '../services/api';
import { wallFor } from '../walls';
import ArtPiece from './ArtPiece';
import Frond from './Frond';
import Notice from './Notice';
import Page from './Page';

const CategoryView = () => {
    const { slug } = useParams<{ slug: string }>();
    const [category, setCategory] = useState<Category | null>(null);
    const [artPieces, setArtPieces] = useState<ArtPieceType[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadCategoryData = async () => {
            if (!slug) {
                setError('No category specified');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const categoryData = await fetchCategoryBySlug(slug);

                if (!categoryData) {
                    setError('Category not found');
                    setLoading(false);
                    return;
                }

                setCategory(categoryData);

                const categoryDocId = categoryData.documentId || String(categoryData.id);

                const artPiecesResponse = await fetchArtPiecesByCategory(categoryDocId);
                setArtPieces(artPiecesResponse.data);
                setError(null);
            } catch (err) {
                setError('Failed to load category. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadCategoryData();
    }, [slug]);

    if (loading) return <Notice loading>Opening the room…</Notice>;
    if (error || !category) return <Notice>{error || 'Category not found'}</Notice>;

    const wall = wallFor(category.slug);
    const titleImageUrl = getImageUrl(category.titleImage);

    return (
        <Page title={category.name} wall={wall}>
            <section className="relative overflow-hidden">
                <Frond color={wall.paper} className="absolute -bottom-20 -right-8 h-full rotate-12 max-md:hidden" />
                <div className="relative mx-auto grid w-full max-w-7xl items-end gap-10 px-5 pb-16 pt-8 sm:px-8 md:grid-cols-[1.4fr_1fr]">
                    <div>
                        <h1 className="display text-[clamp(3rem,10vw,8.5rem)]">{category.name}</h1>
                        {category.description && (
                            <p className="mt-8 max-w-xl text-xl leading-relaxed">{category.description}</p>
                        )}
                        <p className="mt-6 text-lg font-extrabold">
                            {artPieces.length} {artPieces.length === 1 ? 'artwork' : 'artworks'}
                        </p>
                    </div>
                    {titleImageUrl && (
                        <img src={titleImageUrl} alt="" className="framed max-h-[50vh] justify-self-start md:justify-self-center" />
                    )}
                </div>
            </section>

            <section className="mx-auto w-full max-w-7xl px-5 pb-24 pt-8 sm:px-8">
                {artPieces.length === 0 ? (
                    <p className="text-xl font-semibold">Nothing hangs here yet.</p>
                ) : (
                    <div className="gap-10 sm:columns-2 lg:columns-3">
                        {artPieces.map((piece) => (
                            <div key={piece.id} className="reveal mb-14 break-inside-avoid pt-2">
                                <ArtPiece piece={piece} />
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </Page>
    );
};

export default CategoryView;
