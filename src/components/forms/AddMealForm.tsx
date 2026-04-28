"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function AddMealForm() {
  const [name, setName] = useState("");
  const [calories, setCalories] = useState(0);
  const [proteinG, setProteinG] = useState(0);
  const [carbsG, setCarbsG] = useState(0);
  const [fatG, setFatG] = useState(0);
  const [saved, setSaved] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/diet", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, calories, proteinG, carbsG, fatG }),
    }).catch(() => {});
    setSaved(true);
    setName("");
    setCalories(0); setProteinG(0); setCarbsG(0); setFatG(0);
    setTimeout(() => setSaved(false), 1500);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="block">
        <div className="stat-label mb-1">Meal</div>
        <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Chicken rice bowl" />
      </label>
      <div className="grid grid-cols-4 gap-2">
        <label className="block">
          <div className="stat-label mb-1">kcal</div>
          <input className="input" type="number" value={calories} onChange={(e) => setCalories(+e.target.value)} />
        </label>
        <label className="block">
          <div className="stat-label mb-1">P (g)</div>
          <input className="input" type="number" value={proteinG} onChange={(e) => setProteinG(+e.target.value)} />
        </label>
        <label className="block">
          <div className="stat-label mb-1">C (g)</div>
          <input className="input" type="number" value={carbsG} onChange={(e) => setCarbsG(+e.target.value)} />
        </label>
        <label className="block">
          <div className="stat-label mb-1">F (g)</div>
          <input className="input" type="number" value={fatG} onChange={(e) => setFatG(+e.target.value)} />
        </label>
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary">Log meal</Button>
        {saved && <span className="text-xs text-signal-good">Logged ✓</span>}
        <span className="text-xs text-ink-faint">Barcode + photo coming when integrations ship.</span>
      </div>
    </form>
  );
}
