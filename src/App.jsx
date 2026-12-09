import { useEffect, useState } from 'react';
import PictureGallery from './components/PictureGallery';
import PictureForm from './components/PictureForm';
import './App.css';

const photos_url = 'https://jsonplaceholder.typicode.com/photos';

function App() {
  const [pictures, setPictures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const [form, setForm] = useState(null);
  const [message, setMessage] = useState('');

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
          setLoadError('Could not load the pictures. Please try again.');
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

  function openForm(picture = null) {
    setMessage('');
    setForm({ picture });
  }

  function savePicture(values) {
    const selectedPicture = form.picture;

    if (selectedPicture) {
      setPictures((current) =>
        current.map((picture) =>
          picture.id === selectedPicture.id
            ? {
                ...picture,
                ...values,
                thumbnailUrl:
                  values.url === picture.url ? picture.thumbnailUrl : '',
              }
            : picture
        )
      );
      setMessage('Picture updated successfully.');
    } else {
      const newPicture = { id: crypto.randomUUID(), ...values };

      setPictures((current) => [newPicture, ...current]);
      setMessage('Picture added successfully.');
    }

    setForm(null);
  }

  function deletePicture(picture) {
    if (!window.confirm(`Delete "${picture.title}"?`)) return;

    setPictures((current) =>
      current.filter((item) => item.id !== picture.id)
    );
    setMessage('Picture deleted successfully.');
  }

  function retryLoad() {
    setLoading(true);
    setLoadError('');
    setRetryCount((current) => current + 1);
  }

  return (
    <main className="gallery-app">
      <header className="page-header">
        <div>
          <h1>Picture Gallery</h1>
          {!loading && !loadError && (
            <p>{pictures.length.toLocaleString()} pictures</p>
          )}
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => openForm()}
          disabled={loading || Boolean(loadError)}
        >
          + Add Picture
        </button>
      </header>

      <div role="status" aria-atomic="true">
        {message && <p className="success-message">{message}</p>}
      </div>

      {loading && <p role="status">Loading pictures…</p>}

      {loadError && (
        <div>
          <p role="alert">{loadError}</p>
          <button type="button" onClick={retryLoad}>Try again</button>
        </div>
      )}

      {!loading && !loadError && (
        <PictureGallery
          pictures={pictures}
          onEdit={openForm}
          onDelete={deletePicture}
        />
      )}

      {form && (
        <PictureForm
          picture={form.picture}
          onSave={savePicture}
          onClose={() => setForm(null)}
        />
      )}
    </main>
  );
}

export default App;