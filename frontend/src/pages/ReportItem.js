import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { reportItem } from "../api";

const CATEGORIES = [
  "Electronics",
  "Clothing",
  "Accessories",
  "Books",
  "Keys",
  "Wallet / ID",
  "Sports Equipment",
  "Other",
];

function ReportItem() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    location_found: "",
    reporter_name: "",
    reporter_email: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await reportItem(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Report a Lost Item</h2>
      <div className="form-card">
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Item Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Blue Nike Backpack"
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the item in detail..."
            />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Where was it found / last seen?</label>
            <input
              name="location_found"
              value={form.location_found}
              onChange={handleChange}
              placeholder="e.g. Library 2nd floor, Room 204"
            />
          </div>
          <div className="form-group">
            <label>Your Name *</label>
            <input
              name="reporter_name"
              value={form.reporter_name}
              onChange={handleChange}
              placeholder="Full name"
              required
            />
          </div>
          <div className="form-group">
            <label>Your Email *</label>
            <input
              type="email"
              name="reporter_email"
              value={form.reporter_email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Report Item"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ReportItem;
