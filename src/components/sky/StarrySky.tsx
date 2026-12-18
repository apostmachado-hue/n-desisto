
import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  speed: number;
  phase: number;
  hue: number;
  glint: boolean;
};

type Mote = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  phase: number;
};

type Shooting = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  len: number;
};

// Estrelas em tons de branco e prata
const STAR_TINTS = [
  "255,255,255",
  "255,255,255",
  "245,249,255",
  "255,255,255"
] as const;

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

/**
 * Céu noturno azul profundo:
 * Estrelas brancas cintilantes, estrelas cadentes,
 * partículas luminosas e lua prateada.
 */
export function StarrySky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");

    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let motes: Mote[] = [];
    let shooting: Shooting[] = [];
    let nextShooting = performance.now() + rand(2500, 5000);
    let frame = 0;
    let running = true;

    // Brilho branco suave das partículas
    const glow = document.createElement("canvas");
    glow.width = glow.height = 64;

    const gctx = glow.getContext("2d");

    if (gctx) {
      const g = gctx.createRadialGradient(
        32, 32, 0,
        32, 32, 32
      );

      g.addColorStop(0, "rgba(255,255,255,0.95)");
      g.addColorStop(0.25, "rgba(210,225,255,0.4)");
      g.addColorStop(1, "rgba(210,225,255,0)");

      gctx.fillStyle = g;
      gctx.fillRect(0, 0, 64, 64);
    }

    const build = () => {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Quantidade de estrelas
      const starCount = Math.min(
        320,
        Math.round((width * height) / 4200)
      );

      stars = Array.from(
        { length: starCount },
        () => {
          const big = Math.random() < 0.06;

          return {
            x: Math.random() * width,
            y: Math.random() * height,
            r: big ? rand(1.3, 2) : rand(0.35, 1.1),
            a: rand(0.35, 0.95),
            speed: rand(0.4, 1.6),
            phase: rand(0, Math.PI * 2),
            hue: Math.floor(
              Math.random() * STAR_TINTS.length
            ),
            glint: big,
          };
        }
      );

      // Pequenas partículas flutuantes
      const moteCount = Math.min(
        34,
        Math.round(width / 38)
      );

      motes = Array.from(
        { length: moteCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: rand(5, 14),
          vx: rand(-0.08, 0.08),
          vy: rand(-0.22, -0.06),
          a: rand(0.25, 0.7),
          phase: rand(0, Math.PI * 2),
        })
      );
    };

    const spawnShooting = () => {
      const fromLeft = Math.random() < 0.5;
      const speed = rand(7, 11);
      const angle = rand(0.3, 0.6);

      shooting.push({
        x: fromLeft
          ? rand(0, width * 0.5)
          : rand(width * 0.5, width),
        y: rand(-20, height * 0.35),
        vx: (fromLeft ? 1 : -1) * Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        max: rand(55, 85),
        len: rand(120, 220),
      });
    };

    const draw = (now: number) => {
      const t = now / 1000;

      ctx.clearRect(0, 0, width, height);

      // Desenho das estrelas
      for (const s of stars) {
        const tw = reduceMotion
          ? 1
          : 0.55 + 0.45 * Math.sin(
              t * s.speed + s.phase
            );

        const alpha = s.a * tw;

        ctx.fillStyle = `rgba(${
          STAR_TINTS[s.hue] ?? STAR_TINTS[0]
        },${alpha})`;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Brilho das estrelas maiores
        if (s.glint) {
          const l = s.r * 5 * tw;

          ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.45})`;
          ctx.lineWidth = 0.6;

          ctx.beginPath();
          ctx.moveTo(s.x - l, s.y);
          ctx.lineTo(s.x + l, s.y);
          ctx.moveTo(s.x, s.y - l);
          ctx.lineTo(s.x, s.y + l);
          ctx.stroke();
        }
      }

      // Partículas luminosas
      for (const m of motes) {
        if (!reduceMotion) {
          m.x += m.vx + Math.sin(
            t * 0.5 + m.phase
          ) * 0.12;

          m.y += m.vy;

          if (m.y < -20) {
            m.y = height + 20;
            m.x = Math.random() * width;
          }

          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
        }

        ctx.globalAlpha =
          m.a * (0.6 + 0.4 * Math.sin(
            t * 0.9 + m.phase
          ));

        ctx.drawImage(
          glow,
          m.x - m.r,
          m.y - m.r,
          m.r * 2,
          m.r * 2
        );
      }

      ctx.globalAlpha = 1;

      // Estrelas cadentes
      if (!reduceMotion) {
        if (now > nextShooting) {
          spawnShooting();
          nextShooting = now + rand(4500, 10000);
        }

        shooting = shooting.filter(
          (s) => s.life < s.max
        );

        for (const s of shooting) {
          s.x += s.vx;
          s.y += s.vy;
          s.life += 1;

          const fade = Math.sin(
            (s.life / s.max) * Math.PI
          );

          const speed = Math.hypot(s.vx, s.vy);

          const tx = s.x - (s.vx / speed) * s.len;
          const ty = s.y - (s.vy / speed) * s.len;

          const grad = ctx.createLinearGradient(
            s.x, s.y, tx, ty
          );

          grad.addColorStop(
            0,
            `rgba(255,255,255,${0.95 * fade})`
          );

          grad.addColorStop(
            0.3,
            `rgba(220,235,255,${0.5 * fade})`
          );

          grad.addColorStop(
            1,
            "rgba(220,235,255,0)"
          );

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";

          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(tx, ty);
          ctx.stroke();

          ctx.globalAlpha = fade;

          ctx.drawImage(
            glow,
            s.x - 7,
            s.y - 7,
            14,
            14
          );

          ctx.globalAlpha = 1;
        }
      }
    };

    const loop = (now: number) => {
      if (!running) return;

      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);

      if (reduceMotion) {
        draw(performance.now());
      } else {
        running = true;
        frame = requestAnimationFrame(loop);
      }
    };

    const onResize = () => {
      build();

      if (reduceMotion) {
        draw(performance.now());
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else {
        start();
      }
    };

    build();
    start();

    window.addEventListener("resize", onResize);

    document.addEventListener(
      "visibilitychange",
      onVisibility
    );

    return () => {
      running = false;
      cancelAnimationFrame(frame);

      window.removeEventListener("resize", onResize);

      document.removeEventListener(
        "visibilitychange",
        onVisibility
      );
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background: `
          radial-gradient(
            ellipse at 50% 35%,
            #142c55 0%,
            transparent 55%
          ),
          radial-gradient(
            ellipse at 85% 15%,
            #10274a 0%,
            transparent 45%
          ),
          linear-gradient(
            180deg,
            #07152e 0%,
            #050f24 55%,
            #020817 100%
          )
        `,
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full"
      />

      {/* Lua prateada */}
      <div className="absolute top-[7%] right-[8%] animate-float sm:right-[10%]">
        <div
          className="moon size-24 sm:size-36 lg:size-44"
          style={{
            borderRadius: "50%",
            background: `
              radial-gradient(
                circle at 35% 30%,
                #ffffff 0%,
                #f5f7ff 35%,
                #dce5f5 70%,
                #aabbd6 100%
              )
            `,
            boxShadow: `
              0 0 20px rgba(255,255,255,0.5),
              0 0 50px rgba(220,235,255,0.35),
              0 0 100px rgba(190,215,255,0.2)
            `,
          }}
        />
      </div>
    </div>
  );
}
