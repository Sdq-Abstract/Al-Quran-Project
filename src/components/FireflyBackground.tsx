import { useEffect, useRef } from "react";

type Firefly = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  speed: number;
  trail: { x: number; y: number; opacity: number }[];
};

const FireflyBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const FIREFLY_COUNT = 35;
    const TRAIL_LENGTH = 8;

    const fireflies: Firefly[] = Array.from({ length: FIREFLY_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.2 + 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.006,
      trail: [],
    }));

    let time = 0;

    const draw = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      fireflies.forEach((f) => {
        f.vx += (Math.random() - 0.5) * 0.03;
        f.vy += (Math.random() - 0.5) * 0.03;

        const maxSpeed = 0.5;
        const spd = Math.sqrt(f.vx * f.vx + f.vy * f.vy);
        if (spd > maxSpeed) {
          f.vx = (f.vx / spd) * maxSpeed;
          f.vy = (f.vy / spd) * maxSpeed;
        }

        f.x += f.vx;
        f.y += f.vy;

        if (f.x < -10) f.x = canvas.width + 10;
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.y < -10) f.y = canvas.height + 10;
        if (f.y > canvas.height + 10) f.y = -10;

        const twinkle = Math.sin(time * f.speed * 60 + f.phase);
        const opacity = 0.25 + ((twinkle + 1) / 2) * 0.75;

        f.trail.push({ x: f.x, y: f.y, opacity });
        if (f.trail.length > TRAIL_LENGTH) f.trail.shift();

        // Trail tipis
        for (let i = 1; i < f.trail.length; i++) {
          const t = i / f.trail.length;
          ctx.beginPath();
          ctx.moveTo(f.trail[i - 1].x, f.trail[i - 1].y);
          ctx.lineTo(f.trail[i].x, f.trail[i].y);
          ctx.strokeStyle = `rgba(150, 30, 220, ${t * opacity * 0.2})`;
          ctx.lineWidth = t * f.radius * 0.4;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Glow luar — kecil dan tipis
        const glowOuter = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 6);
        glowOuter.addColorStop(0, `rgba(160, 40, 230, ${opacity * 0.18})`);
        glowOuter.addColorStop(0.6, `rgba(180, 80, 240, ${opacity * 0.06})`);
        glowOuter.addColorStop(1, `rgba(180, 80, 240, 0)`);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 6, 0, Math.PI * 2);
        ctx.fillStyle = glowOuter;
        ctx.fill();

        // Glow tengah
        const glowMid = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 2.5);
        glowMid.addColorStop(0, `rgba(200, 100, 255, ${opacity * 0.7})`);
        glowMid.addColorStop(1, `rgba(170, 50, 230, 0)`);
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = glowMid;
        ctx.fill();

        // Inti — titik kecil tajam
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      });

      time += 0.016;
      animationId = requestAnimationFrame(draw);
    };

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        background: "#ffffff",
        pointerEvents: "none",
      }}
    />
  );
};

export default FireflyBackground;
