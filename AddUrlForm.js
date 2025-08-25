// src/components/AddUrlForm.js
import React, { useState } from "react";
import { addUrl } from "../api/api"; // 👈 connects to api.js

function AddUrlForm() {
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addUrl({ url });   // 📬 sends URL to server
      setUrl("");              // ✅ clears input on success
      alert("URL added successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to add URL");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter a URL"
        required
      />
      <button type="submit">Add URL</button>
    </form>
  );
}

export default AddUrlForm;
