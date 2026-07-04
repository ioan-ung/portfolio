"use client";

/**
 * HeroGridGlow — hero background.
 * Structural donor: "GridGlowBackground" (canvas grid + drifting radial glows).
 * Ported per CLAUDE.md: DESIGN.md tokens only, hero-scoped, reduced-motion safe.
 */

import { useRef, useEffect } from "react";

const GRID_LINE = "rgba(230, 233, 239, 0.04)"; // text-primary at 4%
const GLOW_COLORS = ["#e63ee0", "#9d4dff"]; // accent magenta + accent violet
const GRID_SIZE = 48;
const GLOW_COUNT = 3;

export default function HeroGridGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const cv = canvas; // narrowed refs for closures below
    const c2d = ctx;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = 0;

    const snap = (v: number) => Math.floor(v / GRID_SIZE) * GRID_SIZE;

    class Glow {
      x = snap(Math.random() * cv.width);
      y = snap(Math.random() * cv.height);
      targetX = 0;
      targetY = 0;
      radius = Math.random() * 70 + 50;
      speed = Math.random() * 0.008 + 0.004;
      color = GLOW_COLORS[Math.floor(Math.random() * GLOW_COLORS.length)];
      alpha = 0;

      constructor() {
        this.setNewTarget();
      }

      setNewTarget() {
        this.targetX = snap(Math.random() * cv.width);
        this.targetY = snap(Math.random() * cv.height);
      }

      update() {
        this.x += (this.targetX - this.x) * this.speed;
        this.y += (this.targetY - this.y) * this.speed;
        if (
          Math.abs(this.targetX - this.x) < 1 &&
          Math.abs(this.targetY - this.y) < 1
        ) {
          this.setNewTarget();
        }
        if (this.alpha < 1) this.alpha += 0.008;
      }

      draw(c: CanvasRenderingContext2D) {
        c.globalAlpha = this.alpha;
        const grad = c.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.radius
        );
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, "transparent");
        c.fillStyle = grad;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
      }
    }

    let glows: Glow[] = [];

    const drawGrid = () => {
      c2d.strokeStyle = GRID_LINE;
      c2d.lineWidth = 1;
      for (let x = 0; x <= cv.width; x += GRID_SIZE) {
        c2d.beginPath();
        c2d.moveTo(x, 0);
        c2d.lineTo(x, cv.height);
        c2d.stroke();
      }
      for (let y = 0; y <= cv.height; y += GRID_SIZE) {
        c2d.beginPath();
        c2d.moveTo(0, y);
        c2d.lineTo(cv.width, y);
        c2d.stroke();
      }
    };

    const resize = () => {
      cv.width = parent.offsetWidth;
      cv.height = parent.offsetHeight;
      glows = Array.from({ length: GLOW_COUNT }, () => new Glow());
      if (reducedMotion) {
        c2d.clearRect(0, 0, cv.width, cv.height);
        drawGrid();
      }
    };

    const animate = () => {
      c2d.clearRect(0, 0, cv.width, cv.height);
      drawGrid();
      for (const g of glows) {
        g.update();
        g.draw(ctx);
      }
      frameId = requestAnimationFrame(animate);
    };

    resize();
    if (!reducedMotion) animate();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero-canvas" />;
}
