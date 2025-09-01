import { useEffect, useState } from "react";
import axios from "axios";

const AdminDashboard = () => {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const token = sessionStorage.getItem("token");

  const fetchImages = async () => {
    try {
      const response = await axios.get("http://localhost:2000/api/image/getimage", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setImages(response.data.data);
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleImageUpload = async (e) => {
    e.preventDefault();
    if (!selectedImage) return;

    const formData = new FormData();
    formData.append("image", selectedImage);

    try {
      setUploading(true);
      await axios.post("http://localhost:2000/api/image/up", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setSelectedImage(null);
      fetchImages();
    } catch (error) {
      console.error("Error uploading image:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:2000/api/image/deleteimage/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchImages();
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };

  return (
    <div className="min-h-screen bg-yellow-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-yellow-700 mb-6 text-center">Admin Panel - Image Management</h1>

        {/* Upload Section */}
        <form onSubmit={handleImageUpload} className="flex flex-col sm:flex-row gap-4 mb-6 items-center">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelectedImage(e.target.files[0])}
            className="border rounded p-2 flex-1"
            required
          />
          <button
            type="submit"
            disabled={uploading}
            className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 disabled:opacity-60"
          >
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
        </form>

        {/* Image Gallery */}
        {images.length === 0 ? (
          <p className="text-gray-500 text-center">No images uploaded yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((img) => (
              <div key={img._id} className="bg-gray-100 p-3 rounded-xl shadow relative">
                <img src={img.url} alt="Uploaded" className="rounded-xl w-full h-48 object-cover" />
                <button
                  onClick={() => handleDelete(img._id)}
                  className="absolute top-2 right-2 bg-red-500 text-white text-sm px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
