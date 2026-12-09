
let galleryImages = [
  {
    name: "Pizza",
    url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
  },
  {
    name: "Burger",
    url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    name: "Pasta",
    url: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
  },
  {
    name: "Healthy Food",
    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"
  },
  {
    name: "Sandwich",
    url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
  },
  {
    name: "Dessert",
    url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600"
  },
  {
    name: "Restaurant Food",
    url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600"
  },
  {
    name: "Delicious Meal",
    url: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
  },
  {
    name: "Coffee",
    url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600"
  }
];

/* GALLERY */

export function Gallery() {
  return `
    <style>
      .gallery-page {
        padding: 15px;
      }

      .gallery-header h2 {
        margin: 0;
        font-size: 23px;
      }

      .gallery-header p {
        color: gray;
        font-size: 14px;
      }

      .gallery-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 5px;
      }

      .gallery-item {
        aspect-ratio: 1;
        overflow: hidden;
        border-radius: 5px;
        background: #eee;
      }

      .gallery-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        cursor: pointer;
        transition: 0.3s;
      }

      .gallery-item img:active {
        transform: scale(0.95);
      }

      #gallery-viewer {
        position: fixed;
        inset: 0;
        background: #000;
        z-index: 99999;
        display: none;
        align-items: center;
        justify-content: center;
      }

      #gallery-preview {
        max-width: 100%;
        max-height: 85vh;
        object-fit: contain;
      }

      #gallery-close {
        position: absolute;
        top: 20px;
        right: 20px;
        background: #222;
        color: white;
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 24px;
      }

      #gallery-image-name {
        position: absolute;
        bottom: 20px;
        color: white;
      }
    </style>

    <section class="gallery-page">

      <div class="gallery-header">
        <h2>Our Gallery</h2>
        <p>Explore our delicious food collection</p>
      </div>

      <div class="gallery-grid" id="gallery-grid"></div>

      <div id="gallery-viewer">
        <button id="gallery-close">×</button>
        <img id="gallery-preview" src="" alt="Preview">
        <div id="gallery-image-name"></div>
      </div>

    </section>
  `;
}

/* INIT GALLERY */

export function initGallery() {
  const grid = document.getElementById("gallery-grid");
  const viewer = document.getElementById("gallery-viewer");
  const preview = document.getElementById("gallery-preview");
  const close = document.getElementById("gallery-close");
  const imageName = document.getElementById("gallery-image-name");

  if (!grid) return;

  galleryImages.forEach(image => {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = image.url;
    img.alt = image.name;
    img.loading = "lazy";

    img.onclick = () => {
      preview.src = image.url;
      imageName.textContent = image.name;
      viewer.style.display = "flex";
    };

    item.appendChild(img);
    grid.appendChild(item);
  });

  close.onclick = () => {
    viewer.style.display = "none";
    preview.src = "";
  };

  viewer.onclick = (e) => {
    if (e.target === viewer) {
      viewer.style.display = "none";
      preview.src = "";
    }
  };
}
