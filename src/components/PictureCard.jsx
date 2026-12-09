import { useState } from "react";
import { Link } from "react-router-dom";

function PictureImage({ title, url, thumbnailurl }) {
    const [source, setSource] = useState(thumbnailurl || url);

    if (!source) {
        return <div className="iamge-fallback">Image - unavailable</div>
    }

    return (
        <img
            className="card-image"
            src={source}
            alt={title}
            loading="lazy"
            onError={() => setSource(source === url ? '' : url)}
        />
    )
}

export default function PictureCard({ picture, onDelete, onOpenEdit }) {
    return (
        <article className="picture-card">
            <PictureImage
                key={JSON.stringify([picture.url, picture.thumbnailurl])}
                title={picture.title}
                url={picture.url}
                thumbnailurl={picture.thumbnailurl}
            />

            <div className="card-content">
                <h2>{picture.title}</h2>

                <div>
                    <Link
                        to={`/pictures/${picture.id}/edit`}
                        className="button"
                        aria-label={`Edit ${picture.title}`}
                        onClick={onOpenEdit}
                    >
                        Edit
                    </Link>

                    <button
                        type="button"
                        className="button button-delete"
                        aria-label={`Delete ${picture.title}`}
                        onClick={() => onDelete(picture)}
                    >
                        Delete 
                    </button>
                </div>
            </div>
        </article>
    );
}