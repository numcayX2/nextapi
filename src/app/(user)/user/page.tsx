type User = { id: number; name: string; email: string };

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to load users");
  const users: User[] = await res.json();

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 12 }}>Users</h1>
      <ul style={{ display: "grid", gap: 12, listStyle: "none", padding: 0 }}>
        {users.map((u) => (
          <li
            key={u.id}
            style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}
          >
            <div style={{ fontWeight: 700 }}>{u.name}</div>
            <div style={{ opacity: 0.8 }}>{u.email}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
