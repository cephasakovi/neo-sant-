"use client"

import type { FormEvent } from "react"
import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardPlus,
  Database,
  FlaskConical,
  HeartPulse,
  Save,
  Send,
  Stethoscope,
  User,
  UserPlus,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type ClinicalForm = {
  patientId: string
  patientName: string
  age: string
  sex: string
  region: string
  systolic: string
  diastolic: string
  heartRate: string
  weight: string
  creatinine: string
  glycemia: string
  symptoms: string
  treatmentNotes: string
  urgency: string
}

type ConsultationRecord = ClinicalForm & {
  consultationId: string
  savedAt: string
}

type PatientRecord = {
  patientId: string
  patientName: string
  age: string
  sex: string
  region: string
  lastUpdatedAt: string
  consultations: ConsultationRecord[]
}

const PATIENT_STORAGE_KEY = "neo-sante-patients"

const emptyForm: ClinicalForm = {
  patientId: "",
  patientName: "",
  age: "",
  sex: "",
  region: "",
  systolic: "",
  diastolic: "",
  heartRate: "",
  weight: "",
  creatinine: "",
  glycemia: "",
  symptoms: "",
  treatmentNotes: "",
  urgency: "routine",
}

const seedPatients: PatientRecord[] = [
  {
    patientId: "NS-TG-00284",
    patientName: "Afi Mensah",
    age: "58",
    sex: "Femme",
    region: "Plateaux",
    lastUpdatedAt: "2026-06-01T09:30:00.000Z",
    consultations: [
      {
        patientId: "NS-TG-00284",
        patientName: "Afi Mensah",
        age: "58",
        sex: "Femme",
        region: "Plateaux",
        systolic: "162",
        diastolic: "96",
        heartRate: "88",
        weight: "79",
        creatinine: "1.8",
        glycemia: "142",
        symptoms: "Cephalees, fatigue inhabituelle, oedemes legers des chevilles.",
        treatmentNotes: "Observance irreguliere du traitement antihypertenseur depuis deux semaines.",
        urgency: "teleexpertise",
        consultationId: "CONS-20260601-0930",
        savedAt: "2026-06-01T09:30:00.000Z",
      },
    ],
  },
  {
    patientId: "NS-TG-00152",
    patientName: "Kossi Adom",
    age: "63",
    sex: "Homme",
    region: "Maritime",
    lastUpdatedAt: "2026-05-28T14:15:00.000Z",
    consultations: [
      {
        patientId: "NS-TG-00152",
        patientName: "Kossi Adom",
        age: "63",
        sex: "Homme",
        region: "Maritime",
        systolic: "148",
        diastolic: "91",
        heartRate: "76",
        weight: "84",
        creatinine: "1.4",
        glycemia: "128",
        symptoms: "Dyspnee a l'effort moderee, pas de douleur thoracique.",
        treatmentNotes: "Traitement antihypertenseur pris regulierement. Controle dans quatre semaines.",
        urgency: "close",
        consultationId: "CONS-20260528-1415",
        savedAt: "2026-05-28T14:15:00.000Z",
      },
    ],
  },
]

function getLatestConsultation(patient: PatientRecord): ClinicalForm {
  const latest = patient.consultations[0]

  if (!latest) {
    return {
      ...emptyForm,
      patientId: patient.patientId,
      patientName: patient.patientName,
      age: patient.age,
      sex: patient.sex,
      region: patient.region,
    }
  }

  const { consultationId, savedAt, ...form } = latest
  return form
}

function createPatientId() {
  return `NS-TG-${Math.floor(10000 + Math.random() * 90000)}`
}

function createConsultationId(date: Date) {
  const stamp = date.toISOString().replace(/\D/g, "").slice(0, 12)
  return `CONS-${stamp}`
}

function readPatientsFromStorage() {
  if (typeof window === "undefined") return seedPatients

  try {
    const raw = window.localStorage.getItem(PATIENT_STORAGE_KEY)
    if (!raw) return seedPatients

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return seedPatients

    return parsed as PatientRecord[]
  } catch {
    return seedPatients
  }
}

function writePatientsToStorage(patients: PatientRecord[]) {
  window.localStorage.setItem(PATIENT_STORAGE_KEY, JSON.stringify(patients))
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  unit,
  inputMode,
  required = false,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: string
  unit?: string
  inputMode?: "decimal" | "numeric"
  required?: boolean
}) {
  return (
    <label className="space-y-2 text-xs font-medium text-white/64">
      {label}
      <div className="flex h-11 items-center rounded-md border border-cyan-200/10 bg-black/24 focus-within:border-[#35d6ca]/60">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          type={type}
          inputMode={inputMode}
          required={required}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm font-semibold text-white outline-none"
        />
        {unit && <span className="border-l border-white/10 px-3 text-xs text-white/42">{unit}</span>}
      </div>
    </label>
  )
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="space-y-2 text-xs font-medium text-white/64">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full resize-none rounded-md border border-cyan-200/10 bg-black/24 px-3 py-3 text-sm leading-6 text-white outline-none focus:border-[#35d6ca]/60"
      />
    </label>
  )
}

export default function MedicalEntryPage() {
  const [patients, setPatients] = useState<PatientRecord[]>(seedPatients)
  const [selectedPatientId, setSelectedPatientId] = useState(seedPatients[0].patientId)
  const [form, setForm] = useState<ClinicalForm>(getLatestConsultation(seedPatients[0]))
  const [savedForm, setSavedForm] = useState<ClinicalForm>(getLatestConsultation(seedPatients[0]))
  const [saved, setSaved] = useState(false)
  const [isNewPatient, setIsNewPatient] = useState(false)

  useEffect(() => {
    const storedPatients = readPatientsFromStorage()
    const firstPatient = storedPatients[0]

    setPatients(storedPatients)
    if (firstPatient) {
      setSelectedPatientId(firstPatient.patientId)
      setForm(getLatestConsultation(firstPatient))
      setSavedForm(getLatestConsultation(firstPatient))
    }
  }, [])

  const selectedPatient = useMemo(
    () => patients.find((patient) => patient.patientId === selectedPatientId),
    [patients, selectedPatientId],
  )

  const consultationCount = selectedPatient?.consultations.length ?? 0

  const riskSummary = useMemo(() => {
    const systolic = Number(form.systolic)
    const diastolic = Number(form.diastolic)
    const creatinine = Number(form.creatinine)
    const glycemia = Number(form.glycemia)

    let score = 18
    if (systolic >= 160 || diastolic >= 100) score += 30
    else if (systolic >= 140 || diastolic >= 90) score += 18
    if (creatinine >= 1.7) score += 22
    else if (creatinine >= 1.3) score += 12
    if (glycemia >= 140) score += 12

    const boundedScore = Math.min(score, 95)

    if (boundedScore >= 65) {
      return {
        score: boundedScore,
        label: "Risque élevé",
        tone: "border-rose-400/40 bg-rose-500/[0.08] text-rose-200",
        action: "Télé-expertise spécialiste recommandée",
      }
    }

    if (boundedScore >= 40) {
      return {
        score: boundedScore,
        label: "Risque modéré",
        tone: "border-amber-300/35 bg-amber-300/[0.08] text-amber-200",
        action: "Contrôle rapproché et adaptation du traitement",
      }
    }

    return {
      score: boundedScore,
      label: "Risque contrôlé",
      tone: "border-emerald-300/30 bg-emerald-300/[0.08] text-emerald-200",
      action: "Maintenir le suivi régulier",
    }
  }, [form])

  const updateForm = (field: keyof ClinicalForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setSaved(false)
  }

  const handlePatientSelection = (patientId: string) => {
    const patient = patients.find((item) => item.patientId === patientId)
    if (!patient) return

    const latestForm = getLatestConsultation(patient)
    setSelectedPatientId(patient.patientId)
    setForm(latestForm)
    setSavedForm(latestForm)
    setIsNewPatient(false)
    setSaved(false)
  }

  const handleNewPatient = () => {
    const patientId = createPatientId()
    const nextForm = { ...emptyForm, patientId }

    setSelectedPatientId(patientId)
    setForm(nextForm)
    setSavedForm(nextForm)
    setIsNewPatient(true)
    setSaved(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const now = new Date()
    const normalizedForm = {
      ...form,
      patientId: form.patientId.trim() || selectedPatientId || createPatientId(),
      patientName: form.patientName.trim(),
      age: form.age.trim(),
      sex: form.sex.trim(),
      region: form.region.trim(),
    }

    const consultation: ConsultationRecord = {
      ...normalizedForm,
      consultationId: createConsultationId(now),
      savedAt: now.toISOString(),
    }

    const existingPatient = patients.find((patient) => patient.patientId === normalizedForm.patientId)
    const nextPatients = existingPatient
      ? patients.map((patient) =>
          patient.patientId === normalizedForm.patientId
            ? {
                ...patient,
                patientName: normalizedForm.patientName,
                age: normalizedForm.age,
                sex: normalizedForm.sex,
                region: normalizedForm.region,
                lastUpdatedAt: now.toISOString(),
                consultations: [consultation, ...patient.consultations],
              }
            : patient,
        )
      : [
          {
            patientId: normalizedForm.patientId,
            patientName: normalizedForm.patientName,
            age: normalizedForm.age,
            sex: normalizedForm.sex,
            region: normalizedForm.region,
            lastUpdatedAt: now.toISOString(),
            consultations: [consultation],
          },
          ...patients,
        ]

    setPatients(nextPatients)
    writePatientsToStorage(nextPatients)
    setSelectedPatientId(normalizedForm.patientId)
    setForm(normalizedForm)
    setSavedForm(normalizedForm)
    setIsNewPatient(false)
    setSaved(true)
  }

  return (
    <div className="neo-light-theme min-h-screen bg-[#070c14] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(8,145,178,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(8,145,178,0.055)_1px,transparent_1px)] bg-[size:38px_38px] opacity-50" />

      <header className="sticky top-0 z-30 border-b border-cyan-200/10 bg-[#07101b]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-white/75 hover:bg-cyan-300/10 hover:text-white">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#35d6ca] text-[#041015]">
                <ClipboardPlus className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-white">Dashboard de saisie médecin</h1>
                <p className="text-xs font-medium text-[#35d6ca]/75">Sélection patient, création de dossier et enregistrement des consultations</p>
              </div>
            </div>
          </div>

          {saved && (
            <div className="hidden items-center gap-2 rounded-md border border-emerald-300/25 bg-emerald-300/[0.07] px-3 py-2 text-xs font-medium text-emerald-200 md:flex">
              <CheckCircle2 className="h-4 w-4" />
              Données enregistrées dans la base locale
            </div>
          )}
        </div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-7xl gap-5 px-5 py-6 md:px-8 xl:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="space-y-5">
          <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <Database className="h-5 w-5 text-[#35d6ca]" />
                  <h2 className="text-lg font-semibold text-white">Base patients</h2>
                </div>
                <p className="text-sm text-white/52">
                  Sélectionner un patient existant ou créer un nouveau dossier avant la saisie de consultation.
                </p>
              </div>

              <Button
                type="button"
                onClick={handleNewPatient}
                className="h-10 gap-2 rounded-md bg-[#35d6ca] px-4 text-sm font-semibold text-[#041015] hover:bg-[#61eee6]"
              >
                <UserPlus className="h-4 w-4" />
                Nouveau patient
              </Button>
            </div>

            <label className="space-y-2 text-xs font-medium text-white/64">
              Patient existant
              <select
                value={isNewPatient ? "new" : selectedPatientId}
                onChange={(event) => handlePatientSelection(event.target.value)}
                className="h-11 w-full rounded-md border border-cyan-200/10 bg-black/24 px-3 text-sm font-semibold text-white outline-none focus:border-[#35d6ca]/60"
              >
                {isNewPatient && <option value="new">Nouveau patient non enregistré</option>}
                {patients.map((patient) => (
                  <option key={patient.patientId} value={patient.patientId} className="bg-[#0a1421] text-white">
                    {patient.patientName} - {patient.patientId} - {patient.region}
                  </option>
                ))}
              </select>
            </label>
          </Card>

          <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <div className="mb-5 flex items-center gap-3">
              <User className="h-5 w-5 text-[#35d6ca]" />
              <h2 className="text-lg font-semibold text-white">Identification du patient</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              <Field label="ID patient" value={form.patientId} onChange={(value) => updateForm("patientId", value)} required />
              <Field label="Nom complet" value={form.patientName} onChange={(value) => updateForm("patientName", value)} required />
              <Field label="Age" value={form.age} onChange={(value) => updateForm("age", value)} inputMode="numeric" unit="ans" required />
              <Field label="Sexe" value={form.sex} onChange={(value) => updateForm("sex", value)} required />
              <Field label="Région" value={form.region} onChange={(value) => updateForm("region", value)} required />
            </div>
          </Card>

          <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <div className="mb-5 flex items-center gap-3">
              <HeartPulse className="h-5 w-5 text-[#35d6ca]" />
              <h2 className="text-lg font-semibold text-white">Constantes mesurées en consultation</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <Field label="Tension systolique" value={form.systolic} onChange={(value) => updateForm("systolic", value)} inputMode="numeric" unit="mmHg" required />
              <Field label="Tension diastolique" value={form.diastolic} onChange={(value) => updateForm("diastolic", value)} inputMode="numeric" unit="mmHg" required />
              <Field label="Fréquence cardiaque" value={form.heartRate} onChange={(value) => updateForm("heartRate", value)} inputMode="numeric" unit="bpm" />
              <Field label="Poids" value={form.weight} onChange={(value) => updateForm("weight", value)} inputMode="decimal" unit="kg" required />
            </div>
          </Card>

          <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <div className="mb-5 flex items-center gap-3">
              <FlaskConical className="h-5 w-5 text-[#35d6ca]" />
              <h2 className="text-lg font-semibold text-white">Biologie minimale disponible</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Créatininémie" value={form.creatinine} onChange={(value) => updateForm("creatinine", value)} inputMode="decimal" unit="mg/dL" required />
              <Field label="Glycémie" value={form.glycemia} onChange={(value) => updateForm("glycemia", value)} inputMode="decimal" unit="mg/dL" />
            </div>
          </Card>

          <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.24)]">
            <div className="mb-5 flex items-center gap-3">
              <Stethoscope className="h-5 w-5 text-[#35d6ca]" />
              <h2 className="text-lg font-semibold text-white">Observation médicale</h2>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <TextAreaField label="Symptômes rapportés" value={form.symptoms} onChange={(value) => updateForm("symptoms", value)} />
              <TextAreaField label="Traitement, observance et décision clinique" value={form.treatmentNotes} onChange={(value) => updateForm("treatmentNotes", value)} />
            </div>

            <div className="mt-4 rounded-lg border border-cyan-200/10 bg-black/20 p-4">
              <p className="mb-3 text-xs font-medium text-white/64">Orientation décidée par le médecin</p>
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  ["routine", "Suivi routine"],
                  ["close", "Contrôle rapproché"],
                  ["teleexpertise", "Télé-expertise spécialiste"],
                ].map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-3 text-sm font-medium ${
                      form.urgency === value
                        ? "border-[#35d6ca]/60 bg-[#35d6ca]/10 text-[#bffaf5]"
                        : "border-white/10 bg-white/[0.03] text-white/60"
                    }`}
                  >
                    <input
                      type="radio"
                      name="urgency"
                      checked={form.urgency === value}
                      onChange={() => updateForm("urgency", value)}
                      className="h-4 w-4 accent-[#35d6ca]"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl text-xs leading-5 text-white/50">
                Les donnees saisies sont enregistrees dans la base locale du navigateur avec un historique de consultations par patient.
              </p>
              <Button type="submit" className="h-11 shrink-0 gap-2 rounded-md bg-[#35d6ca] px-5 font-semibold text-[#041015] hover:bg-[#61eee6]">
                <Save className="h-4 w-4" />
                Enregistrer patient et consultation
              </Button>
            </div>
          </Card>
        </form>

        <aside className="space-y-5">
          <Card className="rounded-lg border border-cyan-200/10 bg-[#0a1421]/82 p-5 shadow-[0_18px_60px_rgba(0,0,0,0.24)] xl:sticky xl:top-24">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-white">Synthèse jumeau numérique</h2>
                <p className="mt-1 text-xs text-white/50">{form.patientName || "Nouveau patient"} - {form.patientId}</p>
              </div>
              <Badge variant="outline" className={riskSummary.tone}>
                {riskSummary.label}
              </Badge>
            </div>

            <div className="mb-5 rounded-lg border border-white/10 bg-black/24 p-4">
              <div className="mb-2 flex items-center justify-between text-xs text-white/55">
                <span>Score de risque</span>
                <span>{riskSummary.score}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#35d6ca]" style={{ width: `${riskSummary.score}%` }} />
              </div>
              <p className="mt-3 text-sm font-medium text-[#bffaf5]">{riskSummary.action}</p>
            </div>

            <div className="space-y-3">
              {[
                ["TA", `${form.systolic || "-"} / ${form.diastolic || "-"} mmHg`],
                ["Créatininémie", `${form.creatinine || "-"} mg/dL`],
                ["Glycémie", `${form.glycemia || "-"} mg/dL`],
                ["Poids", `${form.weight || "-"} kg`],
                ["Consultations", `${consultationCount}`],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-3 py-3">
                  <span className="text-xs text-white/48">{label}</span>
                  <span className="text-sm font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>

            {saved && (
              <div className="mt-5 rounded-lg border border-emerald-300/30 bg-emerald-300/[0.08] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                  Enregistrement confirmé
                </div>
                <p className="text-xs leading-5 text-white/55">
                  Le dossier {savedForm.patientId} est disponible dans le sélecteur patient et sera conservé au prochain rechargement.
                </p>
              </div>
            )}

            {riskSummary.score >= 65 && (
              <div className="mt-5 rounded-lg border border-rose-400/40 bg-rose-500/[0.08] p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-rose-200">
                  <AlertTriangle className="h-4 w-4" />
                  Alerte spécialiste
                </div>
                <p className="text-xs leading-5 text-white/55">
                  Le profil justifie une revue a distance par un cardiologue ou nephrologue selon disponibilite.
                </p>
              </div>
            )}

            <Button variant="outline" className="mt-5 h-11 w-full gap-2 border-cyan-200/20 bg-transparent text-[#bffaf5] hover:bg-cyan-300/10">
              <Send className="h-4 w-4" />
              Envoyer au spécialiste
            </Button>
          </Card>
        </aside>
      </main>
    </div>
  )
}
