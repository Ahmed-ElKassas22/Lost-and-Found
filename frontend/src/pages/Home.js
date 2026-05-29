import { useState, useEffect } from "react";
import { getItems } from "../api";
import ItemCard from "../components/ItemCard";

const CATEGORIES = [
  "All Categories",
  "Electronics",
  "Clothing",
  "Accessories",
  "Books",
  "Keys",
  "Wallet / ID",
  "Sports Equipment",
  "Other",
];

function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("all");

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await getItems();
      setItems(res.data);
    } catch (err) {
      setError("Failed to load items. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const filtered = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      (item.description &&
        item.description.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory =
      category === "All Categories" || item.category === category;

    const matchesStatus = status === "all" || item.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  if (loading) return <div className="container"><p>Loading items...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;

  return (
    <div className="container">
      <h2 className="page-title">Lost Items</h2>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search by title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="lost">Lost</option>
          <option value="claimed">Claimed</option>
        </select>
      </div>

      <p className="results-count">
        Showing {filtered.length} of {items.length} items
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No items match your search.</p>
        </div>
      ) : (
        <div className="items-grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} onUpdate={fetchItems} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;