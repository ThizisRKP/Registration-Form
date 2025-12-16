import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return <h2>Access Denied</h2>;
  }

  return (
    <section style={{ padding: "2rem" }}>
      <h1>Admin Dashboard</h1>
      <p>Manage shops, bookings, announcements</p>
    </section>
  );
}

export default Dashboard;
