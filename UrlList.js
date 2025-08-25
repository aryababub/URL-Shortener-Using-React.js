// src/components/UrlList.js
import React, { useEffect, useState } from "react";
import { getUrls, deleteUrl } from "../api/api";

function UrlList() {
  const [urls, setUrls] = useState([]);

  const fetchUrls = async () => {
    try {
      const response = await getUrls();
      setUrls(response.data); // 🔄 updates list
    } catch (error) {
      console.error(error);
      alert("Failed to fetch URLs");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteUrl(id);
      fetchUrls(); // 🔁 refresh list after deletion
    } catch (error) {
      console.error(error);
      alert("Failed to delete URL");
    }
  };

  useEffect(() => {
    fetchUrls(); // ⏱ loads URLs when component mounts
  }, []);

  return (
    <ul>
      {urls.map((item) => (
        <li key={item.id}>
          {item.url}
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default UrlList;
