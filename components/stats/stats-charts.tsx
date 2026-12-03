"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts"
import type { ExamStats } from "@/lib/mock-data"

const COLORS = ["hsl(215, 70%, 38%)", "hsl(145, 55%, 38%)", "hsl(38, 90%, 52%)", "hsl(0, 72%, 51%)"]

const seriesData = [
  { name: "A", taux: 68.5, admis: 1250, total: 1825 },
  { name: "A4", taux: 72.3, admis: 980, total: 1355 },
  { name: "B", taux: 75.8, admis: 1100, total: 1452 },
  { name: "C", taux: 82.1, admis: 1560, total: 1900 },
  { name: "D", taux: 79.4, admis: 1420, total: 1788 },
  { name: "S", taux: 85.2, admis: 1680, total: 1972 },
  { name: "G1", taux: 71.6, admis: 890, total: 1242 },
  { name: "G2", taux: 73.9, admis: 920, total: 1245 },
  { name: "G3", taux: 76.4, admis: 780, total: 1021 },
  { name: "GE", taux: 69.8, admis: 650, total: 931 },
  { name: "GM", taux: 72.1, admis: 580, total: 805 },
  { name: "GC", taux: 74.5, admis: 620, total: 832 },
]

export function StatsCharts({ stats, selectedSeries }: { stats: ExamStats; selectedSeries?: string }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card">
          <CardContent className="flex items-center justify-center p-12">
            <div className="text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
              <p className="text-muted-foreground">Chargement...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const mentionData = [
    { name: "Tres Bien", value: stats.mentionTresBien },
    { name: "Bien", value: stats.mentionBien },
    { name: "Assez Bien", value: stats.mentionAssezBien },
    { name: "Passable", value: stats.mentionPassable },
  ]

  const genderData = [
    { name: "Filles", taux: stats.tauxFilles },
    { name: "Garcons", taux: stats.tauxGarcons },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Evolution annuelle */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Evolution du Taux de Reussite</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.evolutionAnnuelle}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
              <XAxis dataKey="year" fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} />
              <YAxis fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
              />
              <Line
                type="monotone"
                dataKey="taux"
                stroke="hsl(215, 70%, 38%)"
                strokeWidth={3}
                dot={{ fill: "hsl(215, 70%, 38%)", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Repartition des mentions */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Repartition des Mentions</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mentionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                fontSize={11}
              >
                {mentionData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Taux par region */}
      <Card className="border-border bg-card lg:col-span-2">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Taux de Reussite par Region</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={stats.regionales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
              <XAxis type="number" fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
              <YAxis dataKey="region" type="category" fontSize={11} width={120} tick={{ fill: "hsl(215, 12%, 50%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
              />
              <Bar dataKey="tauxReussite" fill="hsl(215, 70%, 38%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Taux par genre */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Taux de Reussite par Sexe</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={genderData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
              <XAxis dataKey="name" fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} />
              <YAxis fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
              />
              <Bar dataKey="taux" radius={[4, 4, 0, 0]}>
                <Cell fill="hsl(215, 70%, 38%)" />
                <Cell fill="hsl(145, 55%, 38%)" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Matieres faibles */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Matieres les plus Faibles</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            {stats.matieresFaibles
              .sort((a, b) => a.moyenne - b.moyenne)
              .map((m) => (
                <div key={m.matiere} className="flex items-center gap-4">
                  <span className="w-32 flex-shrink-0 text-sm font-medium text-foreground">{m.matiere}</span>
                  <div className="flex-1">
                    <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-destructive transition-all"
                        style={{ width: `${(m.moyenne / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="w-16 text-right text-sm font-semibold text-foreground">
                    {m.moyenne.toFixed(1)}/20
                  </span>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Statistiques par serie - BAC uniquement */}
      {selectedSeries === "all" && (
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader className="border-b border-border px-6 py-4">
            <CardTitle className="text-base font-semibold text-foreground">Statistiques par Serie - BAC</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={seriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
                <XAxis dataKey="name" fontSize={11} tick={{ fill: "hsl(215, 12%, 50%)" }} />
                <YAxis fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 18%, 88%)",
                    borderRadius: "8px",
                    fontSize: 13,
                  }}
                  formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
                />
                <Bar dataKey="taux" fill="hsl(215, 70%, 38%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Details serie selectionnee */}
      {selectedSeries !== "all" && (
        <Card className="border-border bg-card lg:col-span-2">
          <CardHeader className="border-b border-border px-6 py-4">
            <CardTitle className="text-base font-semibold text-foreground">Details - Serie {selectedSeries}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {seriesData
                .filter(s => s.name === selectedSeries)
                .map((s) => (
                  <div key={s.name} className="rounded-lg bg-muted/50 p-4 text-center">
                    <p className="text-sm text-muted-foreground">Taux de Reussite</p>
                    <p className="text-2xl font-bold text-primary">{s.taux.toFixed(1)}%</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {s.admis} admis sur {s.total} candidats
                    </p>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
