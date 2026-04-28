"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function AddGoalForm() {
  const [category, setCategory] = useState("TRAINING");
  const [title, setTitle] = useState("");
  const [targetValue, setTargetValue] = useState<number | "">("");
  const [unit, setUnit] = useState("");
  const [saved, setSaved] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/goals", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ category, title, targetValue, unit }),
    }).catch(() => {});
    setSaved(true);
    setTitle(""); setTargetValue(""); setUnit("");
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <div className="stat-label mb-1">Category</div>
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="SLEEP">Sleep</option>
            <option value="RECOVERY">Recovery</option>
            <option value="TRAINING">Training</option>
            <option value="NUTRITION">Nutrition</option>
            <option value="BODY">Body</option>
            <option value="HABIT">Habit</option>
          </select>
        </label>
        <label className="block">
          <div className="stat-label mb-1">Title</div>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Run 25k per week" />
        </label>
        <label className="block">
          <div className="stat-label mb-1">Target value</div>
          <input className="input" type="number" value={targetValue} onChange={(e) => setTargetValue(e.target.value === "" ? "" : +e.target.value)} />
        </label>
        <label className="block">
          <div className="stat-label mb-1">Unit</div>
          <input className="input" value={unit} onChange={(e) => setUnit(e.target.value)} placeholder="km/week" />
        </label>
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary">Create goal</Button>
        {saved && <span className="text-xs text-signal-good">Created ✓</span>}
      </div>
    </form>
  );
}
