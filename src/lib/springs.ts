import { SpringConfig } from "remotion";

export const standardSpring: SpringConfig = {
  damping: 18,
  stiffness: 120,
  mass: 1,
  overshootClamping: false,
};

export const gentleSpring: SpringConfig = {
  damping: 25,
  stiffness: 80,
  mass: 1,
  overshootClamping: false,
};

export const snappySpring: SpringConfig = {
  damping: 14,
  stiffness: 180,
  mass: 0.8,
  overshootClamping: false,
};
