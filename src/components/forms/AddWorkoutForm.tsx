"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function AddWorkoutForm() {
  const [type, setType] = useState("strength");
  const [title, setTitle] = useState("");
  const [durationMin, setDurationMin] = useState(45);
  const [rpe, setRpe] = useState(6);
  const [saved, setSaved] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/workouts", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type, title, durationMin, rpe }),
    }).catch(() => {});
    setSaved(true);
    setTitle("");
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <div className="stat-label mb-1">Type</div>
          <select className="input" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="strength">Strength</option>
            <option value="run">Run</option>
            <option value="ride">Ride</option>
            <option value="mobility">Mobility</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block">
          <div className="stat-label mb-1">Title</div>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Push day" />
        </label>
        <label className="block">
          <div className="stat-label mb-1">Duration (min)</div>
          <input className="input" type="number" value={durationMin} onChange={(e) => setDurationMin(+e.target.value)} />
        </label>
        <label className="block">
          <div className="stat-label mb-1">RPE</div>
          <input className="input" type="number" min={1} max={10} value={rpe} onChange={(e) => setRpe(+e.target.value)} />
        </label>
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary">Save workout</Button>
        {saved && <span className="text-xs text-signal-good">Saved ✓</span>}
      </div>
    </form>
  );
}
