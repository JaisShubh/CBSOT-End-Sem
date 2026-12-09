import { useState, useRef, useEffect } from "react";

function isWeburl(value) {
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:'
    }

    catch {
        return false;
    }
}

function canLoad(url) {
    return new Promise((resolve) => {
        const image = new Image();
        const timeout = setTimeout(() => finish(false), 10_000);

        function finish(loaded) {
            clearTimeout(timeout);
            image.onload = null;
            image.onerror = null;
            resolve(loaded);
        }

        image.onload = () => finish(true);
        image.onerror = () => finish(false);
        image.src = url;
    });
}

export default function PictureForm({ picture, onSave, onClose }) {
    const dialogRef = useRef(null);
    const active = useRef(false);
    const [title, setTitle] = useState(picture?.title ?? '');
    const [url, setUrl] = useState(picture?.url ?? '');
    const [errors, setErrors] = useState({});
    const [checking, setChecking] = useState(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        active.current = true;
        dialog.showModal();

        return () => {
            active.current = false;
            dialog.close();
        };
    }, []);

    async function handleSubmit(event) {
        event.preventDefault();

        const values = { title: title.trim(), url: url.trim() };
        const nextErrors = {};

        if (!values.title) {
            nextErrors.title = 'Enter a picture title.';
        }

        if (!isWebUrl(values.url)) {
            nextErrors.url = 'Enter a URL starting with https:// or http://.';
        }

        setErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) return;

        // A title-only edit can keep the picture's existing URL.
        if (values.url !== picture?.url) {
            setChecking(true);
            const loaded = await canLoadImage(values.url);

            if (!active.current) return;

            setChecking(false);

            if (!loaded) {
                setErrors({ url: 'This URL couldn’t load an image. Try a direct image link.' });
                return;
            }
        }

        onSave(values);
    }

    return (
        <dialog
            ref={dialogRef}
            className="picture-dialog"
            aria-labelledby="form-heading"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <h2 id="form-heading">{picture ? 'Edit picture' : 'Add picture'}</h2>

            <form onSubmit={handleSubmit} noValidate>
                <label htmlFor="picture-title">Picture Title</label>
                <input
                    id="picture-title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    aria-invalid={Boolean(errors.title)}
                    aria-describedby={errors.title ? 'title-error' : undefined}
                    disabled={checking}
                    required
                />
                {errors.title && (
                    <p id="title-error" className="field-error" role="alert">
                        {errors.title}
                    </p>
                )}

                <label htmlFor="picture-url">Picture URL</label>
                <input
                    id="picture-url"
                    type="url"
                    value={url}
                    placeholder="https://example.com/photo.jpg"
                    onChange={(event) => setUrl(event.target.value)}
                    aria-invalid={Boolean(errors.url)}
                    aria-describedby={errors.url ? 'url-error' : undefined}
                    disabled={checking}
                    required
                />
                {errors.url && (
                    <p id="url-error" className="field-error" role="alert">
                        {errors.url}
                    </p>
                )}

                <div className="form-actions">
                    <button type="button" className="button" onClick={onClose}>
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button button-primary"
                        disabled={checking}
                    >
                        {checking ? 'Checking image…' : picture ? 'Save changes' : 'Add picture'}
                    </button>
                </div>
            </form>
        </dialog>
    );
}