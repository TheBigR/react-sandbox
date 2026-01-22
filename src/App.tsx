import "./App.css";
import { PhotosTable } from "./components/PhotosTable";
import { usePhotosStore } from "./store/photos.store";

function App() {
  const { photos, loading, error } = usePhotosStore();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }
  return (
    <div style={{ padding: 24 }}>
      <h1>Photos</h1>
      <PhotosTable photos={photos} />
    </div>
  );
}

export default App;
