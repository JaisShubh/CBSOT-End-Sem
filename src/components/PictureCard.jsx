import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PictureCard({ picture, onDelete, onOpenEdit }) {
  const [failedUrl, setFailedUrl] = useState('');

  return (
    <article className="picture-card">
      {failedUrl === picture.url ? (
        <div className="image-fallback">Image unavailable</div>
      ) : (
        <img
          className="card-image"
          src={picture.url}
          alt={picture.title}
          onError={() => setFailedUrl(picture.url)}
        />
      )}

      <div className="card-content">
        <h2>{picture.title}</h2>

        <div className="card-actions">
          <Link
            to="/pictures/edit"
            className="button"
            onClick={() => onOpenEdit(picture)}
          >
            Edit
          </Link>

          <button
            type="button"
            className="button button-delete"
            onClick={() => onDelete(picture)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}