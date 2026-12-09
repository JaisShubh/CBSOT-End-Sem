import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './App.css';

const root = createRoot(document.getElementById('root'));
const photosUrl = 'https://jsonplaceholder.typicode.com/photos';

function loadPhotos() {
  root.render(
    <main className="gallery-app">
      <h1>Picture Gallery</h1>
      <p role="status">Loading pictures…</p>
    </main>
  );

  fetch(photosUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Could not load pictures.');
      }

      return response.json();
    })
    .then((photos) => {
      root.render(
        <StrictMode>
          <BrowserRouter>
            <App initialPictures={photos} />
          </BrowserRouter>
        </StrictMode>
      );
    })
    .catch(() => {
      root.render(
        <main className="gallery-app">
          <h1>Picture Gallery</h1>
          <p role="alert">Could not load the pictures. Please try again.</p>
          <button type="button" className="button" onClick={loadPhotos}>
            Try again
          </button>
        </main>
      );
    });
}

loadPhotos();
