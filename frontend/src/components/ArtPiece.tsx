import { Link } from 'react-router-dom';
import { ArtPiece as ArtPieceType, getImageUrl } from '../services/api';

interface ArtPieceProps {
  piece: ArtPieceType;
}

const ArtPiece = ({ piece }: ArtPieceProps) => {
  const imageUrl = getImageUrl(piece.image);

  return (
    <Link to={`/artwork/${piece.documentId || piece.id}`} className="group block">
      {imageUrl && (
        <img
          src={imageUrl}
          alt=""
          className="framed w-full transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:-rotate-1"
        />
      )}
      <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight underline-offset-4 group-hover:underline">
        {piece.title || 'Untitled'}
      </h2>
      <p className="mt-2 line-clamp-2 leading-relaxed">{piece.description}</p>
    </Link>
  );
};

export default ArtPiece;
