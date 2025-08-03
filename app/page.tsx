'use client';
import { useState } from "react";
import { motion } from "framer-motion";

const hatAliases: Record<string, string> = {
  "pirate hat": "Piratenhut",
  "wizard hat": "Zauberhut",
  "cowboy hat": "Cowboyhut",
  "beret": "Barett",
  "bishop hat": "Bischofsmütze",
  "fedora": "Fedora",
  "top hat": "Tophat",
  "beanie": "Beanie",
  "cap": "Baseball Cap",
  "baseball cap": "Baseball Cap",
  "bucket hat": "Eimerhut",
  "sombrero": "Sombrero",
  "trilby": "Schiebermütze",
  "tyrolean hat": "Tirolerhut",
  "aviator hat": "Fliegerkappe",
  "safari hat": "Safarihut",
  "bowler": "Melone"
};

const hatTypes = [
  "Beanie",
  "Baseball Cap",
  "Fedora",
  "Piratenhut",
  "Zauberhut",
  "Cowboyhut",
  "Melone",
  "Sombrero",
  "Eimerhut",
  "Tophat",
  "Safarihut",
  "Barett",
  "Fliegerkappe",
  "Schiebermütze",
  "Tirolerhut",
  "Bischofsmütze"
];

const materials = ["Wool", "Cotton", "Leather", "Synthetic", "Felt"];

export default function Home() {
  const [hatColor, setHatColor] = useState("#000000");
  const [material, setMaterial] = useState("Wool");
  const [selectedHat, setSelectedHat] = useState(hatTypes[0]);
  const [customInput, setCustomInput] = useState("");

  const handleCustomHatInput = () => {
    const input = customInput.trim().toLowerCase();
    const mapped = hatAliases[input];
    if (mapped && hatTypes.includes(mapped)) {
      setSelectedHat(mapped);
    }
  };

  return (
    <main className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">🎩 Hat Generator (SVG)</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block font-semibold">1. Color</label>
          <input
            type="color"
            value={hatColor}
            onChange={(e) => setHatColor(e.target.value)}
            className="w-24 h-12 border"
          />

          <label className="block font-semibold mt-4">2. Material</label>
          <select
            className="border p-2 w-full"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          >
            {materials.map((mat) => (
              <option key={mat} value={mat}>{mat}</option>
            ))}
          </select>

          <label className="block font-semibold mt-4">3. Choose Hat Type</label>
          <select
            className="border p-2 w-full"
            value={selectedHat}
            onChange={(e) => setSelectedHat(e.target.value)}
          >
            {hatTypes.map((hat) => (
              <option key={hat} value={hat}>{hat}</option>
            ))}
          </select>

          <label className="block font-semibold mt-4">Or enter English name:</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              className="border p-2 w-full"
              placeholder="e.g. wizard hat"
            />
            <button
              onClick={handleCustomHatInput}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Apply
            </button>
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative w-[500px] h-[500px] border rounded-xl overflow-hidden"
          >
            <img
              src="/base.png"
              alt="Dog"
              className="absolute w-full h-full object-cover"
            />

            <svg
              className="absolute top-0 left-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              {selectedHat === "Beanie" && (
                <path d="M25 50 Q 50 10 75 50 Q 50 30 25 50 Z" fill={hatColor} />
              )}
              {selectedHat === "Baseball Cap" && (
                <path d="M20 50 Q 50 15 80 50 Q 70 30 50 35 Q 30 30 20 50 Z" fill={hatColor} />
              )}
              {selectedHat === "Fedora" && (
                <path d="M20 55 Q 50 20 80 55 Q 65 40 35 40 Q 20 45 20 55 Z" fill={hatColor} />
              )}
              {selectedHat === "Piratenhut" && (
                <path d="M10 60 C 30 10, 70 10, 90 60 Q 50 30 10 60 Z" fill={hatColor} />
              )}
              {selectedHat === "Zauberhut" && (
                <path d="M50 10 L70 60 H30 Z" fill={hatColor} />
              )}
              {selectedHat === "Cowboyhut" && (
                <path d="M15 55 Q 30 30 50 35 Q 70 30 85 55 Q 65 45 35 45 Q 15 50 15 55 Z" fill={hatColor} />
              )}
              {selectedHat === "Melone" && (
                <ellipse cx="50" cy="40" rx="30" ry="15" fill={hatColor} />
              )}
              {selectedHat === "Sombrero" && (
                <path d="M10 60 Q 50 20 90 60 Q 70 50 30 50 Q 10 55 10 60 Z" fill={hatColor} />
              )}
              {selectedHat === "Eimerhut" && (
                <path d="M35 30 H65 L75 60 H25 Z" fill={hatColor} />
              )}
              {selectedHat === "Tophat" && (
                <path d="M30 20 H70 V50 H30 Z M20 50 H80 V55 H20 Z" fill={hatColor} />
              )}
              {selectedHat === "Safarihut" && (
                <path d="M20 50 Q 50 15 80 50 Q 70 40 30 40 Q 20 45 20 50 Z" fill={hatColor} />
              )}
              {selectedHat === "Barett" && (
                <path d="M30 35 Q 50 10 70 35 Q 50 25 30 35 Z" fill={hatColor} />
              )}
              {selectedHat === "Fliegerkappe" && (
                <path d="M30 30 Q 50 10 70 30 Q 75 55 25 55 Q 30 40 30 30 Z" fill={hatColor} />
              )}
              {selectedHat === "Schiebermütze" && (
                <path d="M25 40 Q 50 15 75 40 Q 60 35 25 40 Z" fill={hatColor} />
              )}
              {selectedHat === "Tirolerhut" && (
                <path d="M25 45 Q 50 20 75 45 Q 50 35 25 45 Z" fill={hatColor} />
              )}
              {selectedHat === "Bischofsmütze" && (
                <path d="M50 10 Q 60 25 50 60 Q 40 25 50 10 Z" fill={hatColor} />
              )}
            </svg>
          </motion.div>

          <p className="text-sm mt-2 text-gray-500">
            Material: <strong>{material}</strong>
          </p>
        </div>
      </div>
    </main>
  );
}
