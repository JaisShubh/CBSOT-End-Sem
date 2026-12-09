import { useState } from 'react';
import { Link } from 'react-router-dom';

function PictureImage({ title, url, thumbnailUrl }) {
  const [source, setSource] = useState(thumbnailUrl || url);

  function handleImageError() {
    if (source === url) {
      setSource('');
    } else {
      setSource(url);
    }
  }

  if (!source) {
    return <div className="image-fallback">Image unavailable</div>;
  }

  return (
    <img
      className="card-image"
      src={source}
      alt={title}
      onError={handleImageError}
    />
  );
}

export default function PictureCard({ picture, onDelete, onOpenEdit }) {
  return (
    <article className="picture-card">
      <PictureImage
        key={picture.url}
        title={picture.title}
        url={picture.url}
        thumbnailUrl={picture.thumbnailUrl}
      />

      <div className="card-content">
        <h2>{picture.title}</h2>

        <div className="card-actions">
          <Link
            to="/pictures/edit"
            className="button"
            onClick={() => onOpenEdit(picture)}
            aria-label={`Edit ${picture.title}`}
          >
            Edit
          </Link>

          <button
            type="button"
            className="button button-delete"
            onClick={() => onDelete(picture)}
            aria-label={`Delete ${picture.title}`}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}