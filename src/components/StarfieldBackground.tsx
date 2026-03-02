import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  speed: number; // kecepatan kedip
  phase: number; // fase animasi awal (biar tidak kedip bersamaan)
};

const StarfieldBackground = () => {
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

    // Generate bintang-bintang
    const STAR_COUNT = 200;
    const stars: Star[] = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.8 + 0.3,
      opacity: Math.random(),
      speed: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Opacity naik-turun pakai sin untuk efek kerlip
        const twinkle = Math.sin(time * star.speed * 60 + star.phase);
        const opacity = 0.3 + ((twinkle + 1) / 2) * 0.7; // range 0.3 - 1.0

        // Sesekali bintang "flash" lebih terang
        const glowSize = star.radius * (1 + ((twinkle + 1) / 2) * 1.5);

        // Glow efek
        const gradient = ctx.createRadialGradient(
          star.x, star.y, 0,
          star.x, star.y, glowSize * 3
        );
        gradient.addColorStop(0, `rgba(255, 255, 220, ${opacity})`);
        gradient.addColorStop(0.4, `rgba(200, 220, 255, ${opacity * 0.4})`);
        gradient.addColorStop(1, `rgba(200, 220, 255, 0)`);

        ctx.beginPath();
        ctx.arc(star.x, star.y, glowSize * 3, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Inti bintang
        ctx.beginPath();
        ctx.arc(star.x, star.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      });

      time += 0.016;
      animationId = requestAnimationFrame(draw);
    };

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
        background: "linear-gradient(to bottom, #020818, #0a1628, #050d1a)",
        pointerEvents: "none",
      }}
    />
  );
};

export default StarfieldBackground;
