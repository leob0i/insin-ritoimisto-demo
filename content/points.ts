/** Laskettu 3D-mallista (render/points.py). [x, y] prosentteina kuvan leveydestä ja korkeudesta. */
import type { Project } from "./projects";

export const heroPins: Record<"desktop" | "mobile", [number, number][]> = {
  desktop: [[26.4, 13.6], [59.6, 15.8], [25.8, 44.4], [83.6, 44.5]],
  mobile: [[38.0, 15.4], [60.4, 32.0], [22.7, 31.3], [69.1, 59.9]],
};

export const partPoints: Record<Project["id"], [number, number][]> = {
  kutomo: [[75.7, 49.1], [42.4, 28.4], [36.1, 52.9], [17.8, 53.0], [48.7, 73.4]],
  puukerrostalo: [[54.1, 9.5], [73.4, 29.8], [65.4, 40.4], [42.8, 50.9], [47.4, 63.3]],
  rinnetalo: [[69.8, 20.7], [32.9, 28.3], [49.3, 38.3], [69.1, 42.8], [44.6, 51.9]],
  terashalli: [[39.9, 32.2], [55.7, 23.4], [25.6, 34.2], [58.0, 62.2]],
};
