import { useState } from "react";
import PictureCard from './components/PictureCard.jsx';

const page_size = 24;

export default function PictureGallery({ pictures, onDelete, onOpenEdit }) {
    const [page, setPage] = useState(1);

    if (pictures.length === 0) {
        return (
            <p className="Notice">
                Your gallery is empty.
            </p>
        );
    }

    const pageCount = Math.ceil(pictures.length / page_size);
    const currentPage = Math.min(page, pageCount);
    const start = (currentPage - 1) * page_size;
    const visiblePictures = pictures.slice(start, start + page_size);

    function changePage(nextPage) {
        setPage(nextPage);
        window.scrollTo({ top: 0 });
    }

    function handleDelete(picture) {
        if (onDelete(picture)) {
            const remainingPages = Math.ceil((pictures.length - 1) / page_size);
            setPage(Math.max(1, Math.min(currentPage, remainingPages)));
        }
    }

    return (
        <>
            <section className="picture-grid" aria-label="Picures">
                {visiblePictures.map((picture) => (
                    <PictureCard>
                        key={picture.id}
                        picture = {picture}
                        onDelete = {handleDelete}
                        onOpenEdit={onOpenEdit}
                    </PictureCard>
                ))}
            </section>

            {pageCount > 1 && (
                <nav className="pagination" aria-label="Gallery pages">
                    <button
                        type="button"
                        className="button"
                        disabled={currentPage === 1}
                        onClick={() => changePage(currentPage - 1)}
                    >
                        Previous
                    </button>

                    <span>Page {currentPage} of {pageCount} </span>

                    <button
                        type="button"
                        className="button"
                        disabled={currentPage === pageCount}
                        onClick={() => changePage(currentPage + 1)}
                    >
                        Next
                    </button>
                </nav>
            )}
        </>
    )
}