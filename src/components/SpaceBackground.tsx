/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";

interface Star {
  x: number; // Normalized coordinate (0 to 1)
  y: number; // Normalized coordinate (0 to 1)
  size: number;
  color: string;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  isTwinkling: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  dx: number;
  dy: number;
  color: string;
  life: number;
  decay: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
}

interface CosmicCloud {
  x: number; // Normalized center x (0 to 1)
  y: number; // Normalized center y (0 to 1)
  radius: number;
  color: string;
  angle: number;
  speed: number;
  rangeX: number;
  rangeY: number;
}

export default function SpaceBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, lastX: -1000, lastY: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Cosmic colors palette
    const STAR_COLORS = [
      "rgba(255, 255, 255, ",  // Pure White
      "rgba(165, 243, 252, ",  // Soft Cyan (Vite/Tailwind sky)
      "rgba(196, 181, 253, ",  // Light Violet
      "rgba(254, 240, 138, ",  // Soft Amber
      "rgba(253, 164, 186, ",  // Faint Pink
    ];

    const DUST_COLORS = [
      "#38bdf8", // Sky blue
      "#818cf8", // Indigo
      "#c084fc", // Purple
      "#2dd4bf", // Teal
    ];

    // Initialize stars
    const stars: Star[] = [];
    const starCount = Math.min(200, Math.floor((width * height) / 8000));
    for (let i = 0; i < starCount; i++) {
      const isTwinkling = Math.random() > 0.4;
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size: Math.random() * 1.5 + 0.5,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        alpha: Math.random() * 0.7 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
        isTwinkling,
      });
    }

    // Initialize cosmic clouds (nebulae)
    const clouds: CosmicCloud[] = [
      {
        x: 0.8,
        y: 0.2,
        radius: 450,
        color: "rgba(139, 92, 246, 0.035)", // Subtle violet
        angle: 0,
        speed: 0.0003,
        rangeX: 0.05,
        rangeY: 0.05,
      },
      {
        x: 0.2,
        y: 0.7,
        radius: 550,
        color: "rgba(20, 184, 166, 0.025)", // Subtle teal
        angle: Math.PI,
        speed: 0.0002,
        rangeX: 0.06,
        rangeY: 0.04,
      },
      {
        x: 0.5,
        y: 0.5,
        radius: 650,
        color: "rgba(244, 63, 94, 0.015)", // Very faint cosmic pink
        angle: Math.PI * 0.5,
        speed: 0.0001,
        rangeX: 0.04,
        rangeY: 0.07,
      },
    ];

    // Active arrays
    let shootingStars: ShootingStar[] = [];
    let dustParticles: DustParticle[] = [];

    // Resize canvas with pixel ratio backing
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    // Track mouse coordinates
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.active = true;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // Helper to spawn shooting stars
    const spawnShootingStar = () => {
      const startFromLeft = Math.random() > 0.5;
      const length = Math.random() * 80 + 60;
      const speed = Math.random() * 10 + 10;
      
      // Moving down-right or down-left
      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.2; // approx 45 degrees
      const dx = Math.cos(angle) * speed * (startFromLeft ? 1 : -1);
      const dy = Math.sin(angle) * speed;

      shootingStars.push({
        x: startFromLeft ? Math.random() * width * 0.4 : width * (0.6 + Math.random() * 0.4),
        y: Math.random() * height * 0.3 - 50,
        length,
        speed,
        dx,
        dy,
        color: Math.random() > 0.5 ? "rgba(165, 243, 252, 1)" : "rgba(255, 255, 255, 1)",
        life: 1,
        decay: Math.random() * 0.02 + 0.015,
      });
    };

    // Click triggers shooting star
    const handleCanvasClick = (e: MouseEvent) => {
      const length = Math.random() * 100 + 80;
      const speed = Math.random() * 12 + 12;
      const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.15;
      
      shootingStars.push({
        x: e.clientX,
        y: e.clientY - 20,
        length,
        speed,
        dx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
        dy: Math.sin(angle) * speed,
        color: "rgba(196, 181, 253, 1)", // violet highlight for user clicks
        life: 1,
        decay: 0.02,
      });
    };

    window.addEventListener("click", handleCanvasClick);

    // Main render loop
    let lastTime = 0;
    const render = (time: number) => {
      // Background clear
      ctx.fillStyle = "#0A0A0A";
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Nebula Cosmic Clouds
      clouds.forEach((cloud) => {
        cloud.angle += cloud.speed;
        const offsetX = Math.cos(cloud.angle) * cloud.rangeX * width;
        const offsetY = Math.sin(cloud.angle) * cloud.rangeY * height;
        const centerX = cloud.x * width + offsetX;
        const centerY = cloud.y * height + offsetY;

        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, cloud.radius);
        grad.addColorStop(0, cloud.color);
        grad.addColorStop(0.5, cloud.color.replace(/[\d.]+\)$/, "0.005)"));
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, cloud.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Update and Draw Stars
      stars.forEach((star) => {
        let currentAlpha = star.alpha;
        if (star.isTwinkling) {
          star.phase += star.twinkleSpeed;
          currentAlpha = star.alpha * (0.3 + 0.7 * (Math.sin(star.phase) + 1) / 2);
        }

        ctx.fillStyle = `${star.color}${currentAlpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Faint glow around bright stars
        if (star.size > 1.4 && currentAlpha > 0.6) {
          ctx.fillStyle = `${star.color}${(currentAlpha * 0.2).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(star.x * width, star.y * height, star.size * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 3. Generate and Draw Mouse-trail Dust
      const mouse = mouseRef.current;
      if (mouse.active && (mouse.x !== mouse.lastX || mouse.y !== mouse.lastY)) {
        // Only spawn particles if mouse actually moved
        const dist = Math.hypot(mouse.x - mouse.lastX, mouse.y - mouse.lastY);
        if (dist > 2) {
          const spawnCount = Math.min(3, Math.floor(dist / 5) + 1);
          for (let i = 0; i < spawnCount; i++) {
            dustParticles.push({
              x: mouse.x + (Math.random() - 0.5) * 10,
              y: mouse.y + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 1.2,
              vy: (Math.random() - 0.5) * 1.2 - 0.3, // slight upward drift
              size: Math.random() * 2 + 0.8,
              color: DUST_COLORS[Math.floor(Math.random() * DUST_COLORS.length)],
              alpha: 0.8,
              decay: Math.random() * 0.02 + 0.015,
            });
          }
          mouse.lastX = mouse.x;
          mouse.lastY = mouse.y;
        }
      }

      // Update and Draw Dust
      dustParticles = dustParticles.filter((part) => {
        part.x += part.vx;
        part.y += part.vy;
        part.alpha -= part.decay;
        
        if (part.alpha <= 0) return false;

        ctx.fillStyle = part.color;
        ctx.globalAlpha = part.alpha;
        ctx.beginPath();
        ctx.arc(part.x, part.y, part.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;
        return true;
      });

      // 4. Spawn Shooting Stars periodically
      if (Math.random() < 0.0015 && shootingStars.length < 3) {
        spawnShootingStar();
      }

      // Update and Draw Shooting Stars
      shootingStars = shootingStars.filter((meteor) => {
        meteor.x += meteor.dx;
        meteor.y += meteor.dy;
        meteor.life -= meteor.decay;

        if (meteor.life <= 0 || meteor.x < -100 || meteor.x > width + 100 || meteor.y > height + 100) {
          return false;
        }

        // Draw trail using canvas linear gradient
        const trailStartX = meteor.x - meteor.dx * (meteor.length / meteor.speed) * meteor.life;
        const trailStartY = meteor.y - meteor.dy * (meteor.length / meteor.speed) * meteor.life;

        const grad = ctx.createLinearGradient(meteor.x, meteor.y, trailStartX, trailStartY);
        grad.addColorStop(0, meteor.color);
        grad.addColorStop(0.3, "rgba(139, 92, 246, 0.4)"); // purple transition
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.min(2.5, 1.5 * meteor.life);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(trailStartX, trailStartY);
        ctx.stroke();

        // Draw glowing meteor head
        ctx.fillStyle = "rgba(255, 255, 255, " + meteor.life + ")";
        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, Math.min(2.0, 1.2 * meteor.life), 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render(0);

    // Pause animation if page is hidden
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animationFrameId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleCanvasClick);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none block"
      style={{ mixBlendMode: "normal" }}
    />
  );
}
