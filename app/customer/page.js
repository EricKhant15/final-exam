"use client";
import { useEffect, useState } from "react";

export default function CustomerPage() {
  const [items, setItems] = useState([]);
  const [editMode, setEditMode] = useState(false);

  // toggle for DOB field in the Add form
  const [showDobPicker, setShowDobPicker] = useState(false);

  const [form, setForm] = useState({
    name: "",
    dateOfBirth: "",
    memberNumber: "",
    interests: "",
  });

  function fmtDate(d) {
    if (!d) return "";
    try { return new Date(d).toLocaleDateString(); } catch { return d; }
  }

  async function load() {
    const r = await fetch("/api/customer", { cache: "no-store" });
    setItems(await r.json());
  }
  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    await fetch("/api/customer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        memberNumber: Number(form.memberNumber || 0),
      }),
    });
    setForm({ name: "", dateOfBirth: "", memberNumber: "", interests: "" });
    setShowDobPicker(false);
    load();
  }

  function onRowChange(id, field, value) {
    setItems(prev => prev.map(x => (x._id === id ? { ...x, [field]: value } : x)));
  }

  async function updateRow(id) {
    const row = items.find(x => x._id === id);
    await fetch(`/api/customer/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...row,
        memberNumber: Number(row.memberNumber || 0),
      }),
    });
    load();
  }

  async function deleteRow(id) {
    await fetch(`/api/customer/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <main style={{ padding: 12 }}>
      <div
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  }}
>
  <h1 style={{ margin: 0 }}>Customers</h1>
  <button onClick={() => setEditMode(s => !s)}>
    {editMode ? "Done Editing" : "Edit Customers"}
  </button>
</div>


      <table cellPadding="6">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Member Number</th>
            <th>Interests</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(c => (
            <tr key={c._id}>
              <td>
                {editMode ? (
                  <input
                    value={c.name || ""}
                    onChange={e => onRowChange(c._id, "name", e.target.value)}
                  />
                ) : (
                  <a href={`/customer/${c._id}`}>{c.name}</a>
                )}
              </td>
              <td>
                {editMode ? (
                  <input
                    type="date"
                    value={(c.dateOfBirth || "").slice(0, 10)}
                    onChange={e => onRowChange(c._id, "dateOfBirth", e.target.value)}
                  />
                ) : c.dateOfBirth ? (
                  fmtDate(c.dateOfBirth)
                ) : (
                  ""
                )}
              </td>
              <td>
                {editMode ? (
                  <input
                    type="number"
                    value={c.memberNumber ?? ""}
                    onChange={e => onRowChange(c._id, "memberNumber", e.target.value)}
                  />
                ) : (
                  c.memberNumber
                )}
              </td>
              <td>
                {editMode ? (
                  <input
                    value={c.interests || ""}
                    onChange={e => onRowChange(c._id, "interests", e.target.value)}
                  />
                ) : (
                  c.interests
                )}
              </td>
              <td>
                {editMode ? (
                  <>
                    <button onClick={() => updateRow(c._id)}>Update</button>{" "}
                    <button onClick={() => deleteRow(c._id)}>Delete</button>
                  </>
                ) : (
                  <a href={`/customer/${c._id}`}>View</a>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add form with placeholders only; DOB shows text until focused */}
      <h3 style={{ marginTop: 16 }}>Add</h3>
      <form onSubmit={create} style={{ display: "grid", gap: 6, maxWidth: 360 }}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />

        {/* DOB: shows "Date of Birth" placeholder; calendar opens on click */}
        {showDobPicker ? (
          <input
            type="date"
            value={form.dateOfBirth}
            onChange={e => setForm({ ...form, dateOfBirth: e.target.value })}
            onBlur={() => setShowDobPicker(false)}
            required
          />
        ) : (
          <input
            type="text"
            placeholder="Date of Birth"
            value={form.dateOfBirth ? fmtDate(form.dateOfBirth) : ""}
            onFocus={() => setShowDobPicker(true)}
            readOnly
            required
          />
        )}

        <input
          type="number"
          placeholder="Member Number"
          value={form.memberNumber}
          onChange={e => setForm({ ...form, memberNumber: e.target.value })}
          required
        />
        <input
          placeholder="Interests"
          value={form.interests}
          onChange={e => setForm({ ...form, interests: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>
    </main>
  );
}
