import { Link } from "react-router-dom";

function ShopCard({ shop }) {
  return (
    <div style={styles.card}>
      <h3>Shop #{shop.id}</h3>
      <p>Mall: {shop.mall}</p>
      <p>Rent: ₹{shop.rent}</p>
      <Link to={`/shops/${shop.id}`}>View Details</Link>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "1rem",
    borderRadius: "8px",
  },
};

export default ShopCard;
