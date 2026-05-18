"use client";
import { useEffect, useRef } from "react";

const GRID_SIZE = 40;
const CONNECTION_DISTANCE = 150;
const MAX_CONNECTIONS = 5;

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const points = useRef<{ x: number; y: number }[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        
        // Regenerate grid points on resize
        const cols = Math.ceil(window.innerWidth / GRID_SIZE);
        const rows = Math.ceil(window.innerHeight / GRID_SIZE);
        const newPoints = [];
        for (let i = 0; i <= cols; i++) {
          for (let j = 0; j <= rows; j++) {
            newPoints.push({
              x: i * GRID_SIZE + (Math.random() - 0.5) * 20,
              y: j * GRID_SIZE + (Math.random() - 0.5) * 20,
            });
          }
        }
        points.current = newPoints;
      }
    };

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };

    const draw = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const { x, y } = mouse.current;
      
      // Find closest points
      const closestPoints = points.current
        .map(p => ({ ...p, dist: Math.hypot(p.x - x, p.y - y) }))
        .filter(p => p.dist < CONNECTION_DISTANCE)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, MAX_CONNECTIONS);

      ctx.beginPath();
      ctx.strokeStyle = "rgba(232, 66, 26, 0.2)";
      ctx.lineWidth = 1;

      closestPoints.forEach(p => {
        ctx.moveTo(x, y);
        ctx.lineTo(p.x, p.y);
        
        // Draw a tiny dot at the point
        ctx.fillStyle = "rgba(232, 66, 26, 0.4)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x, y); // Reset for next line
      });
      
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    const onEnter = () => {
      cursorRef.current?.classList.add("hovering");
    };
    const onLeave = () => {
      cursorRef.current?.classList.remove("hovering");
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("mousemove", onMove);
    handleResize();
    rafRef.current = requestAnimationFrame(draw);

    const interactables = document.querySelectorAll("a, button, [data-hover]");
    interactables.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9997]"
        style={{ opacity: 0.6 }}
      />
      <div id="cursor" ref={cursorRef} className="z-[9999]" />
    </>
  );
}
