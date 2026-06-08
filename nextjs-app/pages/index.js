import { useState, useEffect } from "react";

export default function Home({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers || []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const addUser = async (e) => {
    e.preventDefault();
    setStatus("Adding...");
    try {
      const res = await fetch("/api/proxy/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const newUser = await res.json();
      setUsers([...users, newUser]);
      setName(""); setEmail("");
      setStatus("User added!");
    } catch {
      setStatus("Error adding user.");
    }
  };

  return (
    <main style={{ fontFamily: "monospace", maxWidth: 700, margin: "60px auto", padding: "0 20px" }}>
      <h1 style={{ fontSize: 32, marginBottom: 8 }}>🐳 Docker Stack Demo</h1>
      <p style={{ color: "#666", marginBottom: 32 }}>Next.js → Flask API → MySQL</p>

      <section style={{ background: "#f5f5f5", borderRadius: 8, padding: 24, marginBottom: 32 }}>
        <h2 style={{ marginTop: 0 }}>Add User</h2>
        <form onSubmit={addUser}>
          <input
            value={name} onChange={e => setName(e.target.value)}
            placeholder="Name" required
            style={{ display: "block", marginBottom: 10, padding: "8px 12px", width: "100%", boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
          />
          <input
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Email" type="email" required
            style={{ display: "block", marginBottom: 10, padding: "8px 12px", width: "100%", boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
          />
          <button type="submit" style={{ padding: "8px 24px", background: "#0070f3", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Add
          </button>
          {status && <span style={{ marginLeft: 16, color: "#555" }}>{status}</span>}
        </form>
      </section>

      <section>
        <h2>Users in MySQL</h2>
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #000" }}>
                <th style={{ textAlign: "left", padding: "8px 12px" }}>ID</th>
                <th style={{ textAlign: "left", padding: "8px 12px" }}>Name</th>
                <th style={{ textAlign: "left", padding: "8px 12px" }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "8px 12px" }}>{u.id}</td>
                  <td style={{ padding: "8px 12px" }}>{u.name}</td>
                  <td style={{ padding: "8px 12px" }}>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

export async function getServerSideProps() {
  try {
    const apiUrl = process.env.API_URL || "http://flask-api:5000";
    const res = await fetch(`${apiUrl}/api/users`);
    const users = await res.json();
    return { props: { initialUsers: users } };
  } catch {
    return { props: { initialUsers: [] } };
  }
}
