"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import BentoCard from "@/components/dashboard/BentoCard";
import Modal from "@/components/dashboard/Modal";
import Sidebar from "@/components/dashboard/Sidebar";
import AboutCard from "@/components/dashboard/cards/AboutCard";
import BlogCard from "@/components/dashboard/cards/BlogCard";
import CareerCard from "@/components/dashboard/cards/CareerCard";
import ContactCard from "@/components/dashboard/cards/ContactCard";
import ServicesCard from "@/components/dashboard/cards/ServicesCard";
import ShopCard from "@/components/dashboard/cards/ShopCard";
import SkillsCard from "@/components/dashboard/cards/SkillsCard";
import WorksCard from "@/components/dashboard/cards/WorksCard";
import AboutModal from "@/components/dashboard/modals/AboutModal";
import BlogModal from "@/components/dashboard/modals/BlogModal";
import CareerModal from "@/components/dashboard/modals/CareerModal";
import ContactModal from "@/components/dashboard/modals/ContactModal";
import ServicesModal from "@/components/dashboard/modals/ServicesModal";
import ShopModal from "@/components/dashboard/modals/ShopModal";
import SkillsModal from "@/components/dashboard/modals/SkillsModal";
import WorksModal from "@/components/dashboard/modals/WorksModal";
import ForgeWelcome, { subscribeWelcome, welcomeSnapshot, welcomeServerSnapshot } from "@/components/dashboard/ForgeWelcome";
import WorkshopScene from "@/components/dashboard/WorkshopScene";
import ForgeItem from "@/components/dashboard/ForgeItem";
import {
  defaultOrder,
  panelsById,
  panelsFor,
  type Discipline,
  type PanelId,
} from "@/lib/dashboard";

// pointer-driven and client-only, so it is not worth any server weight
const CursorTrail = dynamic(
  () => import("@/components/dashboard/CursorTrail"),
  { ssr: false },
);

const cardsFor = (
  discipline: Discipline,
): Record<PanelId, React.ReactNode> => ({
  about: <AboutCard />,
  works: <WorksCard category={discipline.category} />,
  services: <ServicesCard />,
  career: <CareerCard />,
  skills: <SkillsCard />,
  contact: <ContactCard />,
  blog: <BlogCard />,
  shop: <ShopCard />,
});

const modalsFor = (
  discipline: Discipline,
): Record<
  PanelId,
  { node: React.ReactNode; size: "md" | "lg" | "xl"; tall?: boolean }
> => ({
  about: { node: <AboutModal />, size: "lg" },
  works: {
    node: <WorksModal category={discipline.category} />,
    size: "xl",
    tall: true,
  },
  services: { node: <ServicesModal />, size: "lg" },
  career: { node: <CareerModal />, size: "xl" },
  skills: { node: <SkillsModal />, size: "lg" },
  contact: { node: <ContactModal />, size: "md" },
  blog: { node: <BlogModal />, size: "lg" },
  shop: { node: <ShopModal />, size: "lg" },
});

export default function PortfolioDashboard({
  discipline,
}: {
  discipline: Discipline;
}) {
  // the panel copy, the cards and the modals all follow the page's discipline
  const panels = useMemo(() => panelsFor(discipline), [discipline]);
  const panelById = useMemo(() => panelsById(panels), [panels]);
  const CARDS = useMemo(() => cardsFor(discipline), [discipline]);
  const MODALS = useMemo(() => modalsFor(discipline), [discipline]);
  const [order, setOrder] = useState<PanelId[]>(defaultOrder);
  const [focused, setFocused] = useState<PanelId | null>(null);
  const [open, setOpen] = useState<PanelId | null>(null);
  // the modal stays mounted through its exit animation, so it needs to keep
  // rendering the last panel's content after `open` goes back to null
  const [lastOpen, setLastOpen] = useState<PanelId>("about");
  const [dragging, setDragging] = useState<PanelId | null>(null);

  const sensors = useSensors(
    // a short distance threshold keeps a click from registering as a drag
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      // Space picks a card up; Enter stays free for opening the modal
      keyboardCodes: {
        start: ["Space"],
        cancel: ["Escape"],
        end: ["Space"],
      },
    }),
  );

  const rearranged = useMemo(
    () => order.some((id, i) => id !== defaultOrder[i]),
    [order],
  );

  const handleDragStart = (event: DragStartEvent) => {
    setDragging(event.active.id as PanelId);
    setFocused(null);
  };

  // reorder live so the grid re-packs under the pointer - that re-pack *is*
  // the drop-zone indication
  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setOrder((prev) => {
      const from = prev.indexOf(active.id as PanelId);
      const to = prev.indexOf(over.id as PanelId);
      if (from === -1 || to === -1) return prev;
      return arrayMove(prev, from, to);
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setDragging(null);
    if (!over || active.id === over.id) return;
    setOrder((prev) => {
      const from = prev.indexOf(active.id as PanelId);
      const to = prev.indexOf(over.id as PanelId);
      if (from === -1 || to === -1) return prev;
      return arrayMove(prev, from, to);
    });
  };

  // Sidebar controls select a card. Opening its detail modal remains the card's
  // own action, so a sidebar button can be pressed repeatedly without putting a
  // modal layer over the rest of the controls.
  const handleSelect = useCallback((id: PanelId) => {
    setFocused(id);
  }, []);

  // Escape clears focus mode when no modal is in the way
  useEffect(() => {
    if (open || !focused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocused(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, focused]);

  const activePanel = panelById[lastOpen];
  const openPanel = (id: PanelId) => {
    setLastOpen(id);
    setOpen(id);
  };

  const welcoming=useSyncExternalStore(subscribeWelcome,welcomeSnapshot,welcomeServerSnapshot);
  return (
    <>
      {/* a quiet hairline grid, fading out as it falls. Rendered as a sibling
          of <main> rather than a child: inside it, a positioned element would
          paint over the unpositioned sidebar and swallow its clicks. */}
      <div aria-hidden="true" className="page-backdrop" />
      <CursorTrail />
      {welcoming && <ForgeWelcome onSeeWork={() => openPanel("works")} />}

      <main
        data-dashboard
        inert={welcoming}
        className="forge-app relative z-10 flex h-dvh w-full flex-col overflow-hidden"
      >
        <Sidebar
          panels={panels}
          discipline={discipline}
          focused={focused}
          onSelect={handleSelect}
          onReset={() => setOrder(defaultOrder)}
          rearranged={rearranged}
        />

        <WorkshopScene panels={panels} focused={focused} onOpen={openPanel} paused={welcoming || open!==null} />

        <DndContext
          // a stable id keeps dnd-kit's generated aria-describedby ids identical
          // on the server and the client, avoiding a hydration mismatch
          id="bento-grid"
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setDragging(null)}
        >
          <SortableContext items={order} strategy={rectSortingStrategy}>
            <section
              aria-label="portfolio panels"
              data-dragging={dragging || undefined}
              className={`forge-dock ${
                dragging ? "grid-dragging" : ""
              }`}
              style={{ gridAutoFlow: "row dense" }}
            >
              {order.map((id) => (
                <BentoCard
                  key={id}
                  panel={panelById[id]}
                  focused={focused === id}
                  onOpen={() => openPanel(id)}
                  onFocus={() => setFocused(id)}
                >
                  {CARDS[id]}
                </BentoCard>
              ))}
            </section>
          </SortableContext>

          {/* The overlay is removed the moment the card is dropped rather than
            after a drop animation: the grid has already re-packed live during
            the drag, so there is nothing left to animate towards - and tying
            the overlay's removal to an animation completing risks stranding a
            floating card on top of the dashboard. */}
          <DragOverlay dropAnimation={null}>
            {dragging ? (
              <article
                data-overlay
                data-rows={panelById[dragging].span.row}
                className="forge-drag-preview"
              >
                <ForgeItem id={dragging} />
                <span>{panelById[dragging].label}</span>
              </article>
            ) : null}
          </DragOverlay>
        </DndContext>

        {/* compact footer strip - the sidebar footer only exists on large screens */}
        <div className="forge-footer">
          {rearranged && (
            <button
              type="button"
              onClick={() => setOrder(defaultOrder)}
              className="label rounded-md border border-line px-2 py-1 text-muted transition-colors duration-150 hover:text-ink"
            >
              reset layout
            </button>
          )}
          <p>click an object to explore <span aria-hidden="true">·</span> <span className="forge-drag-hint">drag the menu to rearrange <span aria-hidden="true">·</span> </span>© 2026 ron deniele d. paragoso</p>
        </div>

        <Modal
          open={open !== null}
          onClose={() => setOpen(null)}
          index={activePanel.index}
          label={activePanel.label}
          blurb={activePanel.blurb}
          size={MODALS[activePanel.id].size}
          tall={MODALS[activePanel.id].tall}
        >
          {MODALS[activePanel.id].node}
        </Modal>
      </main>
    </>
  );
}
