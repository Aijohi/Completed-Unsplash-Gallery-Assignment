import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import { useUnsplash } from "./hooks/useUnsplash";
import PhotoGrid from "./components/photoGrid";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [gallery, setGallery] = useLocalStorage("gallery", []);
  const { fetchRandomPhotos, photos, isLoading, error } = useUnsplash(12);

  const addToGallery = (photo) => {
    if (!gallery.some((saved) => saved.id === photo.id)) {
      setGallery([...gallery, photo]);
    }
  };

  const removeFromGallery = (photoId) => {
    setGallery(gallery.filter((photo) => photo.id !== photoId));
  };

  const isInGallery = (photoId) => {
    return gallery.some((photo) => photo.id === photoId);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-10">
          <Link to="/" className="text-2xl font-bold text-gray-800">
            🖼️ Unsplash Gallery
          </Link>

          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>

            <Link to="/liked" className="hover:text-blue-600">
              Liked Photos
            </Link>

            <button
              onClick={fetchRandomPhotos}
              className="px-5 py-2 bg-black text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
            >
              Randomise 📋
            </button>
          </div>
        </nav>

        <section className="text-center py-10 px-5">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Discover Beautiful Photography
          </h1>
          <p className="text-gray-600">
            View, like, and explore random photos powered by Unsplash.
          </p>
        </section>

        <main className="px-6 pb-10">
          <Routes>
            <Route
              path="/"
              element={
                <PhotoGrid
                  photos={photos}
                  isLoading={isLoading}
                  error={error}
                  addToGallery={addToGallery}
                  removeFromGallery={removeFromGallery}
                  isInGallery={isInGallery}
                />
              }
            />

            <Route
              path="/liked"
              element={
                <PhotoGrid
                  photos={gallery}
                  isLoading={false}
                  error={null}
                  addToGallery={addToGallery}
                  removeFromGallery={removeFromGallery}
                  isInGallery={isInGallery}
                  emptyMessage="No liked photos yet. Go back home and like some photos."
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;