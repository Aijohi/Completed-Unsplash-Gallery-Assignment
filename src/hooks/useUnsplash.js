import { useState, useEffect, useCallback } from "react";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const BASE_URL = "https://api.unsplash.com/photos/random";

export const useUnsplash = (count = 12) => {
  const [photos, setPhotos] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRandomPhotos = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${BASE_URL}?count=${count}`, {
        headers: {
          Authorization: `Client-ID ${ACCESS_KEY}`,
        },
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setPhotos(data);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching photos:", error);
    } finally {
      setLoading(false);
    }
  }, [count]);

  useEffect(() => {
    fetchRandomPhotos();
  }, [fetchRandomPhotos]);

  return {
    photos,
    isLoading,
    error,
    fetchRandomPhotos,
  };
};