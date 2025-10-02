"use client";
import { useEffect, useState } from "react";

export default function CustomerDetail({ params }) {
  const { id } = params;
  const [doc, setDoc] = useState(null);

  useEffect(() => {
    fetch(`/api/customer/${id}`).then(r=>r.json()).then(setDoc);
  }, [id]);

  if (!doc) return <main>Loading…</main>;

  async function save() {
    await fetch(`/api/customer/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doc),
    });
    alert("Updated");
  }

  async function remove() {
    await fetch(`/api/customer/${id}`, { method: "DELETE" });
    location.href = "/customer";
  }

  return (
    <main>
      <h1>Edit Customer</h1>
      <input value={doc.name} onChange={e=>setDoc({...doc, name:e.target.value})}/>
      <input type="date" value={(doc.dateOfBirth||"").slice(0,10)}
             onChange={e=>setDoc({...doc, dateOfBirth:e.target.value})}/>
      <input type="number" value={doc.memberNumber}
             onChange={e=>setDoc({...doc, memberNumber:Number(e.target.value)})}/>
      <input value={doc.interests||""}
             onChange={e=>setDoc({...doc, interests:e.target.value})}/>
      <button onClick={save}>Save</button>
      <button onClick={remove}>Delete</button>
    </main>
  );
}
