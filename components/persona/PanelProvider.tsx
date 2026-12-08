"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import PanelModal from "@/components/persona/PanelModal";
import AboutPanel from "@/components/persona/panels/AboutPanel";
import BlogPanel from "@/components/persona/panels/BlogPanel";
import CareerPanel from "@/components/persona/panels/CareerPanel";
import ContactPanel from "@/components/persona/panels/ContactPanel";
import ServicesPanel from "@/components/persona/panels/ServicesPanel";
import ShopPanel from "@/components/persona/panels/ShopPanel";
import SkillsPanel from "@/components/persona/panels/SkillsPanel";
import WorksPanel from "@/components/persona/panels/WorksPanel";
import { panelNames, type PanelId, type PersonaId } from "@/lib/personas";

type OpenOptions = {
  /** works only: open straight onto this project's detail */
  work?: string;
};

type Ctx = {
  persona: PersonaId;
  openPanel: (id: PanelId, options?: OpenOptions) => void;
  name: (id: PanelId) => string;
};

const PanelContext = createContext<Ctx | null>(null);

export function usePanels() {
  const ctx = useContext(PanelContext);
  if (!ctx) throw new Error("usePanels needs a PanelProvider");
  return ctx;
}

const SIZE: Record<PanelId, { size: "md" | "lg" | "xl"; tall?: boolean }> = {
  about: { size: "lg" },
  works: { size: "xl", tall: true },
  career: { size: "xl" },
  skills: { size: "lg" },
  services: { size: "lg" },
  contact: { size: "md" },
  blog: { size: "lg" },
  shop: { size: "lg" },
};

/**
 * Owns the one open panel for a persona page and renders it in the shared
 * modal. Layouts only call openPanel(); they never touch modal state.
 */
export default function PanelProvider({
  persona,
  children,
}: {
  persona: PersonaId;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState<{ id: PanelId; options?: OpenOptions } | null>(null);

  const openPanel = useCallback(
    (id: PanelId, options?: OpenOptions) => setOpen({ id, options }),
    [],
  );
  const name = useCallback((id: PanelId) => panelNames[persona][id], [persona]);
  const value = useMemo(() => ({ persona, openPanel, name }), [persona, openPanel, name]);

  const body = (id: PanelId) => {
    switch (id) {
      case "about":
        return <AboutPanel persona={persona} />;
      case "works":
        return <WorksPanel persona={persona} initial={open?.options?.work} />;
      case "career":
        return <CareerPanel />;
      case "skills":
        return <SkillsPanel persona={persona} />;
      case "services":
        return <ServicesPanel persona={persona} />;
      case "contact":
        return <ContactPanel />;
      case "blog":
        return <BlogPanel />;
      case "shop":
        return <ShopPanel />;
    }
  };

  return (
    <PanelContext.Provider value={value}>
      {children}
      {open && (
        <PanelModal
          // a fresh modal per panel, so works opens on the requested project
          key={`${open.id}-${open.options?.work ?? ""}`}
          open
          onClose={() => setOpen(null)}
          title={panelNames[persona][open.id]}
          size={SIZE[open.id].size}
          tall={SIZE[open.id].tall}
        >
          {body(open.id)}
        </PanelModal>
      )}
    </PanelContext.Provider>
  );
}
