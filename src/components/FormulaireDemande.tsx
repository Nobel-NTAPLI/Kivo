"use client";

import { useState, type FormEvent } from "react";
import { envoyerDemande, telValide, type Demande } from "@/commandes";
import { Champ, NoteDemo, viserErreur } from "./Champs";

type Question = { nom: string; titre: string; tel?: boolean; long?: boolean; facultatif?: boolean; auto?: string };

/** Formulaire de contact ou de demande de partenariat. */
export function FormulaireDemande({ type, questions, bouton, merci, vous }: { type: Demande["type"]; questions: Question[]; bouton: string; merci: string; vous?: boolean }) {
  const [reponses, setReponses] = useState<Record<string, string>>({});
  const [verifie, setVerifie] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const erreur = (q: Question) => {
    const r = (reponses[q.nom] ?? "").trim();
    if (!r) return q.facultatif ? undefined : vous ? "Remplissez ce champ." : "Remplis ce champ.";
    if (q.tel && !telValide(r)) return vous ? "Écrivez un numéro complet." : "Écris un numéro complet.";
  };
  const envoyer = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifie(true);
    if (questions.some(erreur)) return viserErreur(e.currentTarget);
    envoyerDemande({ type, champs: questions.flatMap((q) => (reponses[q.nom]?.trim() ? [[q.titre, reponses[q.nom].trim()] as [string, string]] : [])) });
    setEnvoye(true);
  };
  if (envoye) {
    return (
      <div role="status" className="rounded-xl bg-white p-5 text-texte md:p-8">
        <p className="sous-titre text-prune">{merci}</p>
        <NoteDemo className="mt-4">le message est gardé sur cet appareil, il n&apos;est pas encore envoyé à l&apos;équipe.</NoteDemo>
      </div>
    );
  }
  return (
    <form onSubmit={envoyer} noValidate className="grid gap-5 rounded-xl bg-white p-5 text-texte md:p-8">
      {questions.map((q) => (
        <Champ key={q.nom} titre={q.facultatif ? `${q.titre} (facultatif)` : q.titre} long={q.long} type={q.tel ? "tel" : "text"} autoComplete={q.auto} maxLength={q.long ? 1000 : 100} value={reponses[q.nom] ?? ""} onChange={(e) => setReponses({ ...reponses, [q.nom]: e.target.value })} erreur={verifie ? erreur(q) : undefined} />
      ))}
      <button type="submit" className="bouton min-h-14 bg-fuchsia text-lg text-white hover:bg-prune">{bouton}</button>
    </form>
  );
}
