import ShopCard from "../components/ShopCard";

const shops = [
  { id: 1, mall: "Marriage Mall A", rent: 15000 },
  { id: 2, mall: "Marriage Mall B", rent: 18000 },
];

function Shops() {
  return (
    <section style={{ padding: "2rem" }}>
      <h2>Available Shops</h2>
      <div style={{ display: "grid", gap: "1rem" }}>
        {shops.map((shop) => (
          <ShopCard key={shop.id} shop={shop} />
        ))}
      </div>
    </section>
  );
}

export default Shops;

