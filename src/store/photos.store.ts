import { useEffect, useState } from "react";
import { getPhotos } from "../api/photos.api";
import type { Photo } from "../types/photo.types";

export const usePhotosStore = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    getPhotos()
      .then((data) => {
        setPhotos(data);
      })
      .catch((err) => setError(err.message))

      .finally(() => setLoading(false));
  }, []);

  return { photos, loading, error };
};
