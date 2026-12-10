import { useEffect, useRef } from "react";

export default function InteractiveWaveGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };
    let time = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("mouseleave", handlePointerLeave);

    const spacing = 38;
    const radius = 190;

    const render = () => {
      time += 0.03;
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;

      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      const points = [];
      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing;
          const baseY = r * spacing;

          // Subtle ambient wave
          const ambientWave = Math.sin(c * 0.35 + r * 0.35 + time) * 2.2;

          let offsetX = 0;
          let offsetY = ambientWave;
          let influence = 0;

          if (pointer.active) {
            const dx = baseX - pointer.x;
            const dy = baseY - pointer.y;
            const dist = Math.hypot(dx, dy);

            if (dist < radius) {
              influence = 1 - dist / radius;
              const wave = Math.sin(dist * 0.045 - time * 2.4) * 10 * influence;
              const pull = influence * influence * 14;
              const angle = Math.atan2(dy, dx);
              offsetX += Math.cos(angle) * (wave - pull * 0.35);
              offsetY += Math.sin(angle) * (wave - pull * 0.35) + pull * 0.45;
            }
          }

          rowArr.push({
            x: baseX + offsetX,
            y: baseY + offsetY,
            influence,
          });
        }
        points.push(rowArr);
      }

      // Draw grid lines
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          const alpha = isDark
            ? 0.22 + p.influence * 0.52
            : 0.24 + p.influence * 0.52;
          ctx.strokeStyle = isDark
            ? `rgba(192, 132, 252, ${alpha})`
            : `rgba(126, 34, 206, ${alpha})`;
          ctx.lineWidth = 1.2 + p.influence * 1.3;

          if (c < cols - 1) {
            const right = points[r][c + 1];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
          }
          if (r < rows - 1) {
            const down = points[r + 1][c];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(down.x, down.y);
            ctx.stroke();
          }

          if (p.influence > 0.08) {
            ctx.fillStyle = isDark
              ? `rgba(232, 121, 249, ${Math.min(p.influence * 0.95, 1)})`
              : `rgba(126, 34, 206, ${Math.min(p.influence * 0.85, 1)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2 + p.influence * 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}