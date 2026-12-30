"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Fenêtre au-dessus de la page. Le navigateur gère le focus et la touche Échap. */
export function Fenetre({ ouverte, fermer, titre, className, children }: { ouverte: boolean; fermer: () => void; titre: string; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (ouverte) ref.current?.showModal();
    else ref.current?.close();
  }, [ouverte]);
  return (
    <dialog
      ref={ref}
      aria-label={titre}
      onClose={fermer}
      onClick={(e) => e.target === e.currentTarget && fermer()}
      className={`overscroll-contain bg-white text-texte backdrop:bg-nuit/70 ${className}`}
    >
      {children}
    </dialog>
  );
}
