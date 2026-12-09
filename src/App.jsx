import { useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import PictureGallery from './components/PictureGallery.jsx';
import PictureForm from './components/PictureForm.jsx';
import './App.css';

const PHOTOS_URL = 'https://jsonplaceholder.typicode.com/photos';

function EditPicture({ pictures, onSave, onClose }) {
  const { pictureId } = useParams();
  const picture = pictures.find((item) => String(item.id) === pictureId);

  if (!picture) {
    return (
      <p className="notice" role="status">
        This picture couldn’t be found. <Link to="/">Back to gallery</Link>
      </p>
    );
  }

  return (
    <PictureForm
      key={picture.id}
      picture={picture}
      onSave={(values) => onSave(values, picture)}
      onClose={onClose}
    />
  );
}

export default function App() {
  const navigate = useNavigate();
  const [pictures, setPictures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [message, setMessage] = useState('');
  const [galleryVersion, setGalleryVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPictures() {
      try {
        const response = await fetch(PHOTOS_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const photos = await response.json();

        if (!controller.signal.aborted) {
          setPictures(photos);
        }
      } catch {
        if (!controller.signal.aborted) {
          setLoadError('Couldn’t load the pictures. Please try again.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPictures();
    return () => controller.abort();
  }, [retryCount]);

  function retryLoad() {
    setLoading(true);
    setLoadError('');
    setRetryCount((current) => current + 1);
  }

  function closeForm() {
    navigate('/', { replace: true });
  }

  function savePicture(values, existingPicture) {
    if (existingPicture) {
      setPictures((current) =>
        current.map((picture) =>
          picture.id === existingPicture.id
            ? {
                ...picture,
                ...values,
                thumbnailUrl:
                  values.url === picture.url ? picture.thumbnailUrl : '',
              }
            : picture
        )
      );
      setMessage('Picture updated.');
    } else {
      const picture = { id: crypto.randomUUID(), ...values };

      setPictures((current) => [picture, ...current]);
      setGalleryVersion((current) => current + 1);
      setMessage('Picture added.');
      window.scrollTo({ top: 0 });
    }

    closeForm();
  }

  function deletePicture(picture) {
    const confirmed = window.confirm(`Delete "${picture.title}"?`);

    if (!confirmed) return false;

    setPictures((current) =>
      current.filter((item) => item.id !== picture.id)
    );
    setMessage('Picture deleted.');
    return true;
  }

  const galleryReady = !loading && !loadError;

  return (
    <main className="gallery-app">
      <header className="page-header">
        <div>
          <h1>Picture Gallery</h1>

          {galleryReady && (
            <p>
              {pictures.length.toLocaleString()}{' '}
              {pictures.length === 1 ? 'picture' : 'pictures'}
            </p>
          )}
        </div>

        {galleryReady && (
          <Link
            to="/pictures/new"
            className="button button-primary"
            onClick={() => setMessage('')}
          >
            + Add picture
          </Link>
        )}
      </header>

      <div role="status" aria-atomic="true">
        {message && <p className="notice notice-success">{message}</p>}
      </div>

      {loading && <p role="status">Loading pictures…</p>}

      {loadError && (
        <section className="notice">
          <p role="alert">{loadError}</p>
          <button type="button" className="button" onClick={retryLoad}>
            Try again
          </button>
        </section>
      )}

      {galleryReady && (
        <>
          <PictureGallery
            key={galleryVersion}
            pictures={pictures}
            onDelete={deletePicture}
            onOpenEdit={() => setMessage('')}
          />

          <Routes>
            <Route path="/" element={null} />

            <Route
              path="/pictures/new"
              element={
                <PictureForm
                  onSave={savePicture}
                  onClose={closeForm}
                />
              }
            />

            <Route
              path="/pictures/:pictureId/edit"
              element={
                <EditPicture
                  pictures={pictures}
                  onSave={savePicture}
                  onClose={closeForm}
                />
              }
            />

            <Route
              path="*"
              element={
                <p className="notice" role="status">
                  Page not found. <Link to="/">Back to gallery</Link>
                </p>
              }
            />
          </Routes>
        </>
      )}
    </main>
  );
}