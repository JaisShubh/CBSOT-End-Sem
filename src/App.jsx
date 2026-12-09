import { useState } from 'react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import PictureGallery from './components/PictureGallery.jsx';
import PictureForm from './components/PictureForm.jsx';

export default function App({ initialPictures }) {
  const navigate = useNavigate();
  const [pictures, setPictures] = useState(initialPictures);
  const [selectedPicture, setSelectedPicture] = useState(null);
  const [message, setMessage] = useState('');
  const [nextId, setNextId] = useState(() => {
    let largestId = 0;

    for (const picture of initialPictures) {
      if (picture.id > largestId) {
        largestId = picture.id;
      }
    }

    return largestId + 1;
  });

  function closeForm() {
    navigate('/', { replace: true });
  }

  function addPicture(values) {
    const newPicture = { id: nextId, ...values };

    setPictures([newPicture, ...pictures]);
    setNextId(nextId + 1);
    setMessage('Picture added.');
    closeForm();
    window.scrollTo(0, 0);
  }

  function openEdit(picture) {
    setSelectedPicture(picture);
    setMessage('');
  }

  function updatePicture(values) {
  const updatedPictures = [];

  for (const picture of pictures) {
    if (picture.id === selectedPicture.id) {
      const editedPicture = {
        ...picture,
        title: values.title,
        url: values.url,
      };

      if (picture.url !== values.url) {
        editedPicture.thumbnailUrl = '';
      }

      updatedPictures.push(editedPicture);
    } else {
      updatedPictures.push(picture);
    }
  }

  setPictures(updatedPictures);
  setMessage('Picture updated.');
  closeForm();
}

  function deletePicture(picture) {
    if (!window.confirm(`Delete "${picture.title}"?`)) {
      return false;
    }

    setPictures(pictures.filter((item) => item.id !== picture.id));
    setMessage('Picture deleted.');
    return true;
  }

  return (
    <main className="gallery-app">
      <header className="page-header">
        <div>
          <h1>Picture Gallery</h1>
          <p>{pictures.length} {pictures.length === 1 ? 'picture' : 'pictures'}</p>
        </div>

        <Link
          to="/pictures/new"
          className="button button-primary"
          onClick={() => setMessage('')}
        >
          + Add picture
        </Link>
      </header>

      <div role="status">
        {message && <p className="notice notice-success">{message}</p>}
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <PictureGallery
              pictures={pictures}
              onDelete={deletePicture}
              onOpenEdit={openEdit}
            />
          }
        />

        <Route
          path="/pictures/new"
          element={<PictureForm key="new" onSave={addPicture} onClose={closeForm} />}
        />

        <Route
          path="/pictures/edit"
          element={
            selectedPicture ? (
              <PictureForm
                key={selectedPicture.id}
                picture={selectedPicture}
                onSave={updatePicture}
                onClose={closeForm}
              />
            ) : (
              <p className="notice">
                Choose a picture to edit. <Link to="/">Back to gallery</Link>
              </p>
            )
          }
        />

        <Route
          path="*"
          element={
            <p className="notice">
              Page not found. <Link to="/">Back to gallery</Link>
            </p>
          }
        />
      </Routes>
    </main>
  );
}