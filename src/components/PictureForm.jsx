import { useState } from 'react';

export default function PictureForm({ picture, onSave, onClose }) {
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const title = data.get('title').trim();
    const url = data.get('url').trim();
    const nextErrors = {};

    if (!title) {
      nextErrors.title = 'Enter a picture title.';
    }

    if (
      !form.elements.url.validity.valid ||
      (!url.startsWith('https://') && !url.startsWith('http://'))
    ) {
      nextErrors.url = 'Enter a valid image URL starting with https:// or http://.';
    }

    setErrors(nextErrors);

    if (nextErrors.title || nextErrors.url) {
      return;
    }

    onSave({ title, url });
  }

  return (
    <section className="picture-form" aria-labelledby="form-heading">
      <h2 id="form-heading">{picture ? 'Edit picture' : 'Add picture'}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="picture-title">Picture Title</label>
        <input
          id="picture-title"
          name="title"
          type="text"
          defaultValue={picture ? picture.title : ''}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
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
          name="url"
          type="url"
          defaultValue={picture ? picture.url : ''}
          placeholder="https://example.com/photo.jpg"
          aria-invalid={Boolean(errors.url)}
          aria-describedby={errors.url ? 'url-error' : undefined}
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
          <button type="submit" className="button button-primary">
            {picture ? 'Save changes' : 'Add picture'}
          </button>
        </div>
      </form>
    </section>
  );
}