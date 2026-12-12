export type StageId = "dev" | "video" | "art";

type V3 = [number, number, number];

/** Look target and camera position for each scroll stop. */
export type Shot = { target: V3; cam: V3 };

const FACE: V3 = [0, 1.68, 0];
const HERO: Shot = { target: [0, 1.49, 0.03], cam: [0.18, 1.68, 2.55] };
const WORKS: Shot = { target: [0, 0.9, -0.2], cam: [0, 3.6, 6.4] };
const FACE_RIGHT: Shot = { target: FACE, cam: [0.7, 1.75, 2.6] };
const FACE_LEFT: Shot = { target: FACE, cam: [-0.9, 1.7, 2.5] };

/** Hero, five experience entries, then the works section. */
export const shots: Record<StageId, Shot[]> = {
  dev: [
    HERO,
    FACE_RIGHT,
    { target: [1.2, 1.12, -0.25], cam: [0.5, 1.42, 1.55] },
    { target: [-1.35, 0.75, -0.6], cam: [-1.75, 1.5, 1.55] },
    { target: [-0.62, 0.62, 0.95], cam: [-1.35, 1.3, 2.35] },
    FACE_LEFT,
    WORKS,
  ],
  video: [
    HERO,
    FACE_RIGHT,
    { target: [1.05, 1.36, 0.35], cam: [0.3, 1.55, 1.95] },
    { target: [-1.2, 1.08, -0.48], cam: [-0.45, 1.45, 1.45] },
    { target: [-0.55, 0.6, 0.8], cam: [-1.4, 1.25, 2.25] },
    FACE_LEFT,
    WORKS,
  ],
  art: [
    HERO,
    FACE_RIGHT,
    { target: [1.1, 1.24, 0.1], cam: [0.45, 1.5, 1.8] },
    { target: [-1.05, 0.82, 0.25], cam: [-0.35, 1.45, 1.95] },
    { target: [0.4, 1.55, -1.38], cam: [0.95, 1.8, 0.85] },
    FACE_LEFT,
    WORKS,
  ],
};

export const FOV = 29;
