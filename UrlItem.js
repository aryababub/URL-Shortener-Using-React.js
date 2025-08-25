
const UrlItem = ({ url, refresh }) => {
  const handleDelete = () => {
    axios.delete(`/api/url/${url.id}`).then(() => refresh());
  };
  const handleEdit = () => {
    const newTitle = prompt("Edit title:", url.title);
    if (newTitle) {
      axios.put(`/api/url/${url.id}`, { title: newTitle }).then(() => refresh());
    }
  };

  return (
    <div>
      <span>{url.title} — {url.shortUrl}</span>
      <button onClick={handleEdit}>Edit</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};
