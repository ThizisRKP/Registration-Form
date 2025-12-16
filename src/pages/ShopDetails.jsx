import { useParams } from "react-router-dom";

function ShopDetails() {
  const { id } = useParams();

  return (
    <section style={{ padding: "2rem" }}>
      <h2>Shop Details - #{id}</h2>
      <p>Size, rent, mall details shown here.</p>
      <button>Book Shop</button>
    </section>
  );
}

export default ShopDetails;
