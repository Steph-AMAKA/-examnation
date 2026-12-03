"use client"

import { useState } from "react"
import { FileText, Search, Send, CheckCircle, Clock, Truck, Package, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { mockDiplomaRequests, type DiplomaRequest } from "@/lib/mock-data"

function getStatusBadge(status: DiplomaRequest["status"]) {
  switch (status) {
    case "En attente":
      return <Badge variant="outline" className="border-accent text-accent"><Clock className="mr-1 h-3 w-3" />{status}</Badge>
    case "En traitement":
      return <Badge className="bg-primary text-primary-foreground"><Package className="mr-1 h-3 w-3" />{status}</Badge>
    case "Prêt":
      return <Badge className="bg-secondary text-secondary-foreground"><CheckCircle className="mr-1 h-3 w-3" />{status}</Badge>
    case "Livré":
      return <Badge variant="outline" className="border-muted-foreground text-muted-foreground"><Truck className="mr-1 h-3 w-3" />{status}</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

function getStatusStep(status: DiplomaRequest["status"]) {
  switch (status) {
    case "En attente": return 1
    case "En traitement": return 2
    case "Prêt": return 3
    case "Livré": return 4
    default: return 0
  }
}

export function DiplomaModule() {
  const [activeTab, setActiveTab] = useState("demande")
  const [submitted, setSubmitted] = useState(false)
  const [trackingMatricule, setTrackingMatricule] = useState("")
  const [trackedRequests, setTrackedRequests] = useState<DiplomaRequest[]>([])
  const [searchedTracking, setSearchedTracking] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  function handleTrack(e: React.FormEvent) {
    e.preventDefault()
    const found = mockDiplomaRequests.filter(
      (r) => r.matricule.toLowerCase() === trackingMatricule.trim().toLowerCase()
    )
    setTrackedRequests(found)
    setSearchedTracking(true)
  }

  return (
    <section className="bg-background px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8 grid w-full grid-cols-2">
            <TabsTrigger value="demande" className="gap-2">
              <FileText className="h-4 w-4" />
              Nouvelle Demande
            </TabsTrigger>
            <TabsTrigger value="suivi" className="gap-2">
              <Search className="h-4 w-4" />
              Suivi de Dossier
            </TabsTrigger>
          </TabsList>

          <TabsContent value="demande">
            {submitted ? (
              <Card className="border-secondary/30 bg-secondary/5">
                <CardContent className="flex flex-col items-center gap-4 p-10 text-center">
                  <CheckCircle className="h-16 w-16 text-secondary" />
                  <h3 className="text-2xl font-bold text-foreground">Demande soumise avec succes</h3>
                  <p className="max-w-md text-muted-foreground">
                    Votre demande a ete enregistree. Vous recevrez une notification par email et SMS lors de la mise a disposition de votre diplome.
                  </p>
                  <p className="font-mono text-sm text-foreground">
                    Numero de suivi : <strong>DR-2025-{String(Math.floor(Math.random() * 9000) + 1000)}</strong>
                  </p>
                  <Button variant="outline" onClick={() => { setSubmitted(false); setActiveTab("suivi") }}>
                    Suivre ma demande
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <Card className="border-border bg-card">
                <CardHeader className="border-b border-border px-6 py-4">
                  <CardTitle className="text-lg">Formulaire de Demande de Diplome</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="d-nom">Nom</Label>
                        <Input id="d-nom" placeholder="RAKOTOARISOA" required className="bg-background" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="d-prenom">Prenom</Label>
                        <Input id="d-prenom" placeholder="Jean" required className="bg-background" />
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="d-matricule">Numero de Matricule</Label>
                        <Input id="d-matricule" placeholder="BAC2025000001" required className="bg-background" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="d-exam">Type d{"'"}examen</Label>
                        <Select required>
                          <SelectTrigger id="d-exam" className="bg-background">
                            <SelectValue placeholder="Selectionnez" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CEPE">CEPE</SelectItem>
                            <SelectItem value="BEPC">BEPC</SelectItem>
                            <SelectItem value="BAC">BAC</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="d-session">Session</Label>
                        <Select required>
                          <SelectTrigger id="d-session" className="bg-background">
                            <SelectValue placeholder="Annee" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2025">2025</SelectItem>
                            <SelectItem value="2024">2024</SelectItem>
                            <SelectItem value="2023">2023</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="d-email">Adresse Email</Label>
                        <Input id="d-email" type="email" placeholder="jean@email.com" required className="bg-background" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label htmlFor="d-phone">Numero de Telephone</Label>
                      <Input id="d-phone" type="tel" placeholder="+261 34 XX XXX XX" required className="bg-background" />
                    </div>

                    <div className="flex flex-col gap-2">
                      <Label htmlFor="d-motif">Motif de la demande (optionnel)</Label>
                      <Textarea
                        id="d-motif"
                        placeholder="Decrivez le motif de votre demande..."
                        className="bg-background"
                        rows={3}
                      />
                    </div>

                    <div className="rounded-lg border border-border bg-muted/50 p-4">
                      <p className="text-sm text-muted-foreground">
                        <strong>Pieces a fournir :</strong> Copie de la carte d{"'"}identite nationale, Recu de paiement (le cas echeant), Photo d{"'"}identite recente.
                      </p>
                    </div>

                    <Button type="submit" size="lg" className="self-start">
                      <Send className="mr-2 h-4 w-4" />
                      Soumettre la Demande
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="suivi">
            <Card className="border-border bg-card">
              <CardHeader className="border-b border-border px-6 py-4">
                <CardTitle className="text-lg">Suivi de Demande</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleTrack} className="mb-6 flex gap-3">
                  <Input
                    placeholder="Entrez votre matricule (ex: BAC2025000001)"
                    value={trackingMatricule}
                    onChange={(e) => setTrackingMatricule(e.target.value)}
                    required
                    className="bg-background"
                  />
                  <Button type="submit">
                    <Search className="mr-2 h-4 w-4" />
                    Rechercher
                  </Button>
                </form>

                <div className="mb-4 rounded-lg border border-border bg-muted/50 p-3">
                  <p className="text-xs text-muted-foreground">
                    <strong>Matricules de demo :</strong> BAC2025000001, BPC2025000003, BAC2025000005, CEP2025000002
                  </p>
                </div>

                {searchedTracking && trackedRequests.length === 0 && (
                  <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    <p className="text-sm text-foreground">Aucune demande trouvee pour ce matricule.</p>
                  </div>
                )}

                {trackedRequests.map((req) => (
                  <Card key={req.id} className="mt-4 border-border">
                    <CardContent className="p-6">
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="text-lg font-semibold text-foreground">{req.prenom} {req.nom}</p>
                          <p className="text-sm text-muted-foreground">{req.examType} - Session {req.session}</p>
                          <p className="mt-1 text-xs text-muted-foreground">Demande du {req.dateRequest}</p>
                        </div>
                        {getStatusBadge(req.status)}
                      </div>

                      {/* Status timeline */}
                      <div className="mt-6">
                        <div className="flex items-center justify-between">
                          {["En attente", "En traitement", "Pret", "Livre"].map((step, idx) => {
                            const currentStep = getStatusStep(req.status)
                            const isActive = idx + 1 <= currentStep
                            return (
                              <div key={step} className="flex flex-1 flex-col items-center gap-2">
                                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                                  isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground"
                                }`}>
                                  {idx + 1}
                                </div>
                                <span className={`text-center text-xs ${isActive ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                                  {step}
                                </span>
                              </div>
                            )
                          })}
                        </div>
                        <div className="relative mx-4 mt-[-28px] mb-6">
                          <div className="h-0.5 bg-muted" />
                          <div
                            className="absolute left-0 top-0 h-0.5 bg-primary transition-all"
                            style={{ width: `${((getStatusStep(req.status) - 1) / 3) * 100}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
