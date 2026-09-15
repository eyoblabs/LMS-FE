/** Animation targets for the hero card stack's coin-flip rotation. */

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
    rotateX: 2,
    rotateZ: 0.5,
    opacity: 0.88,
    filter: "blur(2.5px)",
    zIndex: 10,
  };
}

export function coinFlipAnimate(offsetX: number, offsetY: number): CardAnimation {
  return {
    x: [-offsetX, -offsetX * 0.6, -offsetX * 0.2, 0],
    y: [offsetY, offsetY * 0.5, offsetY * 0.15, 0],
    scale: [1, 0.88, 0.85, 0.95],
    rotateY: [0, -120, -240, -360],
    rotateX: [0, 4, 3, 2],
    rotateZ: [0, -1.5, 0.8, 0.5],
    opacity: [1, 0.7, 0.65, 0.88],
    filter: ["blur(0px)", "blur(1.5px)", "blur(2px)", "blur(2.5px)"],
    zIndex: [30, 30, 15, 10],
  };
}

export function hiddenAnimate(): CardAnimation {
  return {
    x: 10,
    y: -10,
    scale: 0.9,
    rotateY: 0,
    rotateX: 2,
    rotateZ: 0.5,
    opacity: 0,
    filter: "blur(4px)",
    zIndex: 1,
  };
}