import { useEffect } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];
  const total = items.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % total);
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // stop the page scrolling behind

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, total, onClose, onChange]);

  const stop = (e) => e.stopPropagation();

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview" onClick={onClose}>
      <button className="lightbox__btn lightbox__close" onClick={onClose} aria-label="Close preview">
        <FiX size={22} />
      </button>
      <button
        className="lightbox__btn lightbox__prev"
        onClick={(e) => { stop(e); onChange((index - 1 + total) % total); }}
        aria-label="Previous image"
      >
        <FiChevronLeft size={24} />
      </button>

      <figure onClick={stop}>
        <img src={item.src} alt={item.title} />
        <figcaption>
          {item.title} · {item.category} · {index + 1} of {total}
        </figcaption>
      </figure>

      <button
        className="lightbox__btn lightbox__next"
        onClick={(e) => { stop(e); onChange((index + 1) % total); }}
        aria-label="Next image"
      >
        <FiChevronRight size={24} />
      </button>
    </div>
  );
}