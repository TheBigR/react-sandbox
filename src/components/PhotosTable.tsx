import type { Photo } from "../types/photo.types";
import { useVirtualList } from "../hooks/useVirtualList";

interface Props {
  photos: Photo[];
}

const ROW_HEIGHT = 80;
const CONTAINER_HEIGHT = 500;

export const PhotosTable = ({ photos }: Props) => {
  const { startIndex, endIndex, offsetY, totalHeight, onScroll } =
    useVirtualList({
      itemHeight: ROW_HEIGHT,
      containerHeight: CONTAINER_HEIGHT,
      itemCount: photos.length,
    });

  const visibleItems = photos.slice(startIndex, endIndex);

  return (
    <div
      style={{
        height: CONTAINER_HEIGHT,
        overflowY: "auto",
        border: "1px solid #ccc",
      }}
      onScroll={onScroll}
    >
      <div style={{ height: totalHeight, position: "relative" }}>
        <table
          style={{
            position: "absolute",
            top: offsetY,
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Album</th>
              <th>Title</th>
              <th>Thumb</th>
              <th>Link</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((photo) => (
              <tr key={photo.id} style={{ height: ROW_HEIGHT }}>
                <td>{photo.id}</td>
                <td>{photo.albumId}</td>
                <td>{photo.title}</td>
                <td>
                  <img src={photo.thumbnailUrl} alt={photo.title} />
                </td>
                <td>
                  <a href={photo.url} target="_blank" rel="noreferrer">
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
