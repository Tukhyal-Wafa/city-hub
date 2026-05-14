import React, { useEffect, useState } from "react";
import { Camera, Edit3, Trash2, UploadCloud } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useApp } from "../../contexts/AppContext";
import "./Photos.css";

export default function Photos() {
  const { currentUser } = useAuth();
  const { sharedPhotos, addSharedPhoto, updateSharedPhoto, removeSharedPhoto } =
    useApp();
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [previewSrc, setPreviewSrc] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!editingId) {
      setError("");
    }
  }, [editingId]);

  const resetForm = () => {
    setTitle("");
    setCaption("");
    setImageUrl("");
    setPreviewSrc("");
    setEditingId(null);
    setError("");
  };

  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPreviewSrc(reader.result);
      setImageUrl("");
      setError("");
    };
    reader.readAsDataURL(file);
  };

  const handleEdit = (photo) => {
    setEditingId(photo.id);
    setTitle(photo.title);
    setCaption(photo.caption);
    setPreviewSrc(photo.image);
    setImageUrl("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Remove this photo from the shared gallery?")) {
      removeSharedPhoto(id);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const finalImage = previewSrc || imageUrl.trim();
    if (!title.trim() || !finalImage) {
      setError("Please add a title and an image before saving.");
      return;
    }

    const newPhoto = {
      id: editingId || `ph_${Date.now()}`,
      title: title.trim(),
      caption: caption.trim(),
      image: finalImage,
      author: currentUser?.name || "Guest",
      createdAt: new Date().toLocaleString("en-PK", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    };

    if (editingId) {
      updateSharedPhoto(editingId, newPhoto);
    } else {
      addSharedPhoto(newPhoto);
    }

    resetForm();
  };

  return (
    <div className="photos-page">
      <header className="photos-header">
        <div>
          <div className="photos-hero-icon">
            <Camera size={22} />
          </div>
          <h1>Photo Wall</h1>
          <p>
            Upload your captured scenes, edit captions, and let everyone enjoy
            the shared Lahore gallery.
          </p>
        </div>
      </header>

      <section className="photos-panel">
        <form className="photo-form" onSubmit={handleSubmit}>
          <div className="photo-form-heading">
            <div>
              <h2>{editingId ? "Edit Shared Photo" : "Share Your Photo"}</h2>
              <p>
                Choose an image from your device and add a note for other users.
              </p>
            </div>
            <button
              type="button"
              className="clear-form-btn"
              onClick={resetForm}
            >
              Clear
            </button>
          </div>

          <label className="photo-input-label" htmlFor="photo-file-input">
            <span>Upload image</span>
            <input
              id="photo-file-input"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </label>

          <label className="photo-field-label">
            <span>Title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="E.g. Sunset at Badshahi Mosque"
            />
          </label>

          <label className="photo-field-label">
            <span>Caption</span>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Add a short note about the photo"
              rows={4}
            />
          </label>

          <label className="photo-field-label">
            <span>Or paste image URL</span>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/photo.jpg"
            />
          </label>

          {previewSrc && (
            <div className="photo-preview-card">
              <img src={previewSrc} alt="Preview" />
              <div className="photo-preview-note">Preview ready to upload</div>
            </div>
          )}

          {error && <div className="photo-error">{error}</div>}

          <button type="submit" className="photo-submit-btn">
            <UploadCloud size={18} />{" "}
            {editingId ? "Update Photo" : "Add to Gallery"}
          </button>
        </form>

        <div className="photo-gallery-shell">
          <div className="photos-list-header">
            <h2>Shared Gallery</h2>
            <p>Photos shared by CityHub users and the community.</p>
          </div>

          <div className="photos-grid">
            {sharedPhotos.map((photo) => (
              <article key={photo.id} className="photo-card card-hover">
                <img src={photo.image} alt={photo.title} loading="lazy" />
                <div className="photo-card-body">
                  <div className="photo-card-title">{photo.title}</div>
                  <p className="photo-card-caption">{photo.caption}</p>
                  <div className="photo-card-meta">
                    <span>{photo.author}</span>
                    <span>{photo.createdAt}</span>
                  </div>
                </div>
                <div className="photo-card-actions">
                  <button type="button" onClick={() => handleEdit(photo)}>
                    <Edit3 size={16} /> Edit
                  </button>
                  <button
                    type="button"
                    className="danger"
                    onClick={() => handleDelete(photo.id)}
                  >
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
