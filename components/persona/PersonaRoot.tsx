import PanelProvider from "@/components/persona/PanelProvider";
import type { PersonaId } from "@/lib/personas";

/**
 * The persona's token scope. Portalled layers (modal, player, live preview)
 * mount inside it, so they inherit the same palette and type.
 */
export default function PersonaRoot({
  persona,
  fonts,
  className = "",
  children,
}: {
  persona: PersonaId;
  fonts: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-persona-root
      data-persona={persona === "web" ? undefined : persona}
      className={`persona-root relative isolate ${fonts} ${className}`}
    >
      <PanelProvider persona={persona}>{children}</PanelProvider>
    </div>
  );
}
