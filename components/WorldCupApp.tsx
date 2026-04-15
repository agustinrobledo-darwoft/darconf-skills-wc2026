"use client";

import { useState } from "react";
import { groups } from "@/data/groups";
import { GroupCard } from "@/components/GroupCard";
import { usePredictions, GroupPredictions } from "@/lib/predictions-store";

type Tab = "grupos" | "eliminatorias" | "final";

const tabs: { id: Tab; label: string }[] = [
  { id: "grupos", label: "Fase de Grupos" },
  { id: "eliminatorias", label: "Eliminatorias" },
  { id: "final", label: "Final / Campeón" },
];

export function WorldCupApp() {
  const [activeTab, setActiveTab] = useState<Tab>("grupos");
  const { predictions, setScore } = usePredictions();

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* ── Header ─────────────────────────────────────────── */}
      <header
        className="animate-header border-b"
        style={{ borderColor: "var(--border)" }}
      >
        {/* Top stripe */}
        <div
          className="h-1 w-full"
          style={{
            background:
              "linear-gradient(90deg, var(--crimson) 0%, var(--gold) 50%, var(--crimson) 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-0">
          {/* Brand */}
          <div className="flex items-end justify-between mb-5">
            <div>
              <p
                className="text-xs tracking-[0.22em] uppercase mb-0.5"
                style={{
                  color: "var(--gold)",
                  fontFamily: "var(--font-barlow-condensed)",
                  fontWeight: 600,
                }}
              >
                FIFA · USA · México · Canadá
              </p>
              <h1
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontWeight: 900,
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.01em",
                  color: "var(--text)",
                }}
              >
                DARCONF WORLD CUP
                <span style={{ color: "var(--gold)" }}> 2026</span>
              </h1>
              <p
                className="mt-1.5"
                style={{
                  fontFamily: "var(--font-barlow-condensed)",
                  fontWeight: 600,
                  fontSize: "1rem",
                  letterSpacing: "0.12em",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                }}
              >
                Predicciones de Fixture
              </p>
            </div>

            {/* Trophy accent */}
            <div
              className="hidden sm:flex flex-col items-center justify-center w-14 h-14 rounded-full"
              style={{
                background: "var(--gold-dim)",
                border: "1px solid var(--border-gold)",
              }}
            >
              <span className="text-2xl leading-none select-none">🏆</span>
            </div>
          </div>

          {/* Tabs */}
          <nav className="flex gap-0" role="tablist">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-6 py-3 text-sm relative cursor-pointer outline-none transition-colors duration-150 ${
                    isActive ? "tab-active" : ""
                  }`}
                  style={{
                    fontFamily: "var(--font-barlow-condensed)",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: isActive ? "var(--gold)" : "var(--text-muted)",
                    background: "none",
                    border: "none",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* ── Content ────────────────────────────────────────── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        {activeTab === "grupos" && (
          <GruposTab predictions={predictions} onScoreChange={setScore} />
        )}
        {activeTab === "eliminatorias" && (
          <PlaceholderTab
            icon="⚡"
            title="Eliminatorias"
            desc="Disponible en la próxima fase de desarrollo"
          />
        )}
        {activeTab === "final" && (
          <PlaceholderTab
            icon="🏆"
            title="Final · Campeón"
            desc="Elegí tu campeón del mundo"
          />
        )}
      </main>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer
        className="text-center py-6 text-xs tracking-widest uppercase"
        style={{
          color: "var(--text-muted)",
          fontFamily: "var(--font-barlow-condensed)",
          borderTop: "1px solid var(--border)",
        }}
      >
        FIFA World Cup 2026 · 48 equipos · 12 grupos · 104 partidos
        <br />
        <br />
        <span style={{ color: "var(--gold)", opacity: 0.7 }}>
          Hecho por Agustin Robledo
        </span>
      </footer>
    </div>
  );
}

/* ── Grupos tab ──────────────────────────────────────────── */
function GruposTab({
  predictions,
  onScoreChange,
}: {
  predictions: GroupPredictions;
  onScoreChange: (
    matchId: string,
    side: "home" | "away",
    value: number | null,
  ) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <h2
          style={{
            fontFamily: "var(--font-barlow-condensed)",
            fontWeight: 800,
            fontSize: "1.35rem",
            letterSpacing: "0.06em",
            color: "var(--text)",
            textTransform: "uppercase",
          }}
        >
          12 Grupos
        </h2>
        <span
          className="text-xs px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(200,168,75,0.12)",
            color: "var(--gold)",
            fontFamily: "var(--font-barlow-condensed)",
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          48 EQUIPOS
        </span>
      </div>

      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        }}
      >
        {groups.map((group, i) => (
          <GroupCard
            key={group.id}
            group={group}
            index={i}
            predictions={predictions}
            onScoreChange={onScoreChange}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Placeholder tab ─────────────────────────────────────── */
function PlaceholderTab({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 animate-header">
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
        style={{
          background: "var(--gold-dim)",
          border: "1px solid var(--border-gold)",
        }}
      >
        {icon}
      </div>
      <div className="text-center">
        <h2
          style={{
            fontFamily: "var(--font-barlow-condensed)",
            fontWeight: 900,
            fontSize: "1.8rem",
            letterSpacing: "0.05em",
            color: "var(--text)",
            textTransform: "uppercase",
          }}
        >
          {title}
        </h2>
        <p
          className="mt-2"
          style={{
            color: "var(--text-muted)",
            fontFamily: "var(--font-barlow-condensed)",
            fontWeight: 500,
            letterSpacing: "0.06em",
          }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}
