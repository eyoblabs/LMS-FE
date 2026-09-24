/** Animation targets for the hero card stack's deck-slide / card-peel rotation. */

import type { Target } from "framer-motion";

export type CardAnimation = Target;

export function frontAnimate(offsetX: number, offsetY: number): CardAnimation {
  return {
    x: -offsetX,
    y: offsetY,
    scale: 1,
    rotateY: 0,
    rotateX: 0,
    rotateZ: 0,
    opacity: 1,
    filter: "blur(0px)",
    zIndex: 20,
  };
}

export function backResting(): CardAnimation {
  return {
    x: 0,
    y: 0,
    scale: 0.95,
    rotateY: 0,
    rotateX: 0,
    rotateZ: 0.8,
    opacity: 0.88,
    filter: "blur(2px)",
    zIndex: 10,
  };
}

export function cardPeelAnimate(offsetX: number, offsetY: number): CardAnimation {
  return {
    x: [-offsetX, -offsetX - 95, -offsetX - 40, 0],
    y: [offsetY, offsetY - 35, offsetY * 0.35, 0],
    scale: [1, 1.03, 0.96, 0.95],
    rotateZ: [0, -6, -2, 0.8],
    rotateY: 0,
    rotateX: 0,
    opacity: [1, 0.95, 0.9, 0.88],
    filter: ["blur(0px)", "blur(0px)", "blur(1px)", "blur(2px)"],
    zIndex: [30, 30, 10, 10],
  };
}

export function hiddenAnimate(): CardAnimation {
  return {
    x: 10,
    y: -10,
    scale: 0.9,
    rotateY: 0,
    rotateX: 0,
    rotateZ: 0.8,
    opacity: 0,
    filter: "blur(4px)",
    zIndex: 1,
  };
}