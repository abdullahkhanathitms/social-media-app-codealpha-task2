import React, { useState, useRef } from "react";
import { api } from "../../services/api";
import { X, Image as ImageIcon } from "lucide-react";

export function CreatePostModal({ onClose, onCreated }) {
  const [image, setImage] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  function handleFileSelect(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      setImage(evt.target?.result || "");
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!image) return;
    setLoading(true);
    try {
      const post = await api.createPost({ image, caption });
      if (onCreated) onCreated(post);
      onClose();
    } catch (err) {
      alert(err.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal__panel">
        <div className="modal__header">
          <button type="button" className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
          <h2>Create new post</h2>
          <span style={{ width: 34 }}></span>
        </div>

        <form onSubmit={handleSubmit} className="modal__body">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileSelect}
            style={{ display: "none" }}
          />

          {!image ? (
            <div
              className="dropzone"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImageIcon size={48} />
              <p>
                <strong>Click to upload</strong> or select a photo
              </p>
            </div>
          ) : (
            <div className="create-preview">
              <img src={image} alt="Preview" />
              <button
                type="button"
                className="create-preview__change"
                onClick={() => fileInputRef.current?.click()}
              >
                Change photo
              </button>
            </div>
          )}

          <textarea
            className="create-caption"
            placeholder="Write a caption..."
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
          />

          <div className="create-actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={!image || loading}
            >
              {loading ? "Sharing..." : "Share"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
