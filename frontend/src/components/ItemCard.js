import { claimItem } from "../api";

function ItemCard({ item, onUpdate }) {
  const handleClaim = async () => {
    if (window.confirm("Mark this item as claimed?")) {
      await claimItem(item.id);
      onUpdate();
    }
  };

  return (
    <div className="item-card">
      <span className={`status-badge status-${item.status}`}>
        {item.status.toUpperCase()}
      </span>
      <h3>{item.title}</h3>
      {item.description && <p>{item.description}</p>}
      {item.category && <p>📁 {item.category}</p>}
      {item.location_found && <p>📍 {item.location_found}</p>}
      <p>👤 Reported by {item.reporter_name}</p>
      <p style={{ fontSize: "0.75rem", color: "#a0aec0", marginTop: "0.5rem" }}>
        {new Date(item.created_at).toLocaleDateString()}
      </p>
      {item.status === "lost" && (
        <button
          className="btn btn-success"
          style={{ marginTop: "0.75rem" }}
          onClick={handleClaim}
        >
          Mark as Claimed
        </button>
      )}
    </div>
  );
}

export default ItemCard;
