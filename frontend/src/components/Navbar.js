import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h1>🔍 Lost & Found</h1>
      <div>
        <Link to="/">All Items</Link>
        <Link to="/report">Report Item</Link>
      </div>
    </nav>
  );
}

export default Navbar;
