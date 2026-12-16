import { useState } from "react";
import galleryItems, { galleryCategories } from "../data/galleryData";
import Lightbox from "../components/Lightbox";
import usePageTitle from "../hooks/usePageTitle";


export default function Gallery() {
usePageTitle("Gallery");
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(null); // index inside the visible list, or null

  const visible =
    category === "All"
      ? galleryItems
      : galleryItems.filter((i) => i.category === category);

  const changeCategory = (c) => {
    setCategory(c);
    setActive(null);
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">Moments in the air</p>
          <h1>Gallery</h1>
          <p>Helicopters, jets, weddings and pilgrimage flights. Click any photo to enlarge it.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter gallery by category">
            {galleryCategories.map((c) => (
              <button
                key={c}
                className={`filter-btn ${category === c ? "is-active" : ""}`}
                onClick={() => changeCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p style={{ textAlign: "center" }}>No photos in this category yet.</p>
          ) : (
            <div className="gallery">
              {visible.map((item, i) => (
                <button
                  key={item.id}
                  className="gallery__item"
                  onClick={() => setActive(i)}
                  aria-label={`Open ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                  />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {active !== null && (
        <Lightbox
          items={visible}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
        />
      )}
    </>
  );
}