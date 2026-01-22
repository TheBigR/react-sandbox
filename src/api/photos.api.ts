import type { Photo } from "../types/photo.types";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const getPhotos = async (limit = 200): Promise<Photo[]> => {
  const res = await fetch(`${BASE_URL}/photos?_limit=${limit}`);
  if (!res.ok) {
    throw new Error("Failed to fetch photos");
  }
  return res.json();
};
