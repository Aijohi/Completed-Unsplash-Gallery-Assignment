import { useState } from "react";
import LoadingPhotos from "./Loadingphotos";
import { FcLike, FcLikePlaceholder } from "react-icons/fc";
import {VscChevronLeft, VscChevronRight, VscChromeClose,} from "react-icons/vsc";

const PhotoGrid = ({
  photos,
  isLoading,
  error,
  addToGallery,
  removeFromGallery,
  isInGallery,
  emptyMessage = "No photos yet. Click Randomise to load photos.",
}) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const openModal = (index) => setSelectedPhotoIndex(index);
  const closeModal = () => setSelectedPhotoIndex(null);

  const showPrevious = () => {
    setSelectedPhotoIndex((prevIndex) =>
      prevIndex === 0 ? photos.length - 1 : prevIndex - 1
    );
  };

  const showNext = () => {
    setSelectedPhotoIndex((prevIndex) =>
      prevIndex === photos.length - 1 ? 0 : prevIndex + 1
    );
  };

  if (isLoading) return <LoadingPhotos />;

  if (error) {
    return <div className="text-center text-red-500">Error: {error}</div>;
  }

  if (!photos || photos.length === 0) {
    return <div className="text-center text-gray-600">{emptyMessage}</div>;
  }

  const selectedPhoto =
    selectedPhotoIndex !== null ? photos[selectedPhotoIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            onClick={() => openModal(index)}
          >
            <img
              src={photo.urls.small}
              alt={photo.alt_description || "Unsplash photo"}
              className="w-full h-56 object-cover"
            />

            <div className="p-4 flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-800 font-medium truncate">
                  {photo.user.name}
                </p>
                <p className="text-xs text-gray-500">Photographer</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();

                  if (isInGallery(photo.id)) {
                    removeFromGallery(photo.id);
                  } else {
                    addToGallery(photo);
                  }
                }}
                className="text-2xl"
              >
                {isInGallery(photo.id) ? <FcLike /> : <FcLikePlaceholder />}
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
    
        <button
            onClick={closeModal}
            className="absolute top-6 right-8 text-white text-4xl hover:scale-110 transition"
        >
        <VscChromeClose />
        </button>

        <button
            onClick={showPrevious}
            className="absolute left-5 md:left-10 text-white text-5xl hover:scale-110 transition"
        >
        <VscChevronLeft />
        </button>

          <div className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full">
            <img
              src={selectedPhoto.urls.regular}
              alt={selectedPhoto.alt_description || "Unsplash photo"}
              className="w-full max-h-[75vh] object-cover"
            />

            <div className="p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-900">
                  {selectedPhoto.user.name}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedPhoto.alt_description || "Beautiful Unsplash photo"}
                </p>
              </div>

            </div>
          </div>

          <button
            onClick={showNext}
            className="absolute right-5 md:right-10 text-white text-5xl hover:scale-110 transition"
        >
        <VscChevronRight />
        </button>
        </div>
      )}
    </>
  );
};

export default PhotoGrid;