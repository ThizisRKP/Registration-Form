import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();

  return (
    <section style={{ padding: "2rem" }}>
      <h2>Login</h2>
      <button onClick={() => login("user")}>Login as User</button>
      <button onClick={() => login("admin")}>Login as Admin</button>
    </section>
  );
}

export default Login;
