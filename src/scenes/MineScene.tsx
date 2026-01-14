import { useRef, useEffect, useState } from 'react';
import { Player } from '../entities/Player.tsx';
import { Door } from '../entities/Door.tsx';
import InfoPanel from '../ui/InfoPanel';

export default function MineScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeDoor, setActiveDoor] = useState<Door | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number; } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const player = new Player(canvas.width / 2, canvas.height / 2);
    const doors = [
      new Door(400, 300, 'About Me'),
      new Door(700, 500, 'Projects'),
      new Door(500, 700, 'Contact')
    ];

    let depth = 0;

    const particles = Array.from({ length: 150 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      speed: Math.random() * 0.3 + 0.1
    }));

    // Facklor fixerade per våning/lager
    const layers = 6;
    const torches: { x: number; y: number; flicker: number; }[] = [];
    for (let i = 0; i < layers; i++) {
      torches.push({ x: 100 + i * 200, y: 100 + i * 200, flicker: Math.random() * Math.PI * 2 });
      torches.push({ x: canvas.width - 100 - i * 150, y: 120 + i * 200, flicker: Math.random() * Math.PI * 2 });
    }

    // musposition
    const mouseHandler = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', mouseHandler);

    // freeze om musen lämnar
    const leaveHandler = () => (player.isFrozen = true);
    const enterHandler = () => (player.isFrozen = false);
    window.addEventListener('mouseleave', leaveHandler);
    window.addEventListener('mouseenter', enterHandler);

    // scroll = djup
    const wheelHandler = (e: WheelEvent) => {
      depth += e.deltaY * 0.3;
      depth = Math.max(0, Math.min(depth, canvas.height * 3));
    };
    window.addEventListener('wheel', wheelHandler);

    // klick på dörr
    canvas.addEventListener('click', () => {
      doors.forEach(d => {
        if (d.isNear(player)) setActiveDoor(d);
      });
    });

    function loop() {
      ctx.fillStyle = '#07080b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // parallax-lager
      for (let i = 0; i < layers; i++) {
        const gradient = ctx.createLinearGradient(
          0,
          depth * 0.2 + i * 150,
          0,
          depth * 0.2 + i * 150 + 150
        );
        gradient.addColorStop(0, `rgba(30,30,40,${0.1 + i * 0.1})`);
        gradient.addColorStop(1, `rgba(10,10,20,${0.1 + i * 0.1})`);
        ctx.fillStyle = gradient;
        ctx.fillRect(50 * i, depth * 0.2 + i * 150, canvas.width - 100 * i, 150);
      }

      // dammpartiklar
      particles.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(200,200,220,0.05)';
        ctx.arc(p.x, (p.y - depth * 0.15) % canvas.height, p.radius, 0, Math.PI * 2);
        ctx.fill();
        p.x += (Math.random() - 0.5) * 0.2;
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;
      });

      // facklor / ljus
      torches.forEach(t => {
        t.flicker += 0.1;
        const glow = 20 + Math.sin(t.flicker) * 5;
        const gradient = ctx.createRadialGradient(t.x, t.y - depth * 0.2, 0, t.x, t.y - depth * 0.2, glow);
        gradient.addColorStop(0, 'rgba(255,180,100,0.6)');
        gradient.addColorStop(1, 'rgba(255,180,100,0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(t.x, t.y - depth * 0.2, glow, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.save();
      ctx.translate(0, -depth);

      // uppdatera dörrar
      doors.forEach(d => {
        d.update(player);
        d.draw(ctx);
      });

      // update + draw player
      player.update(mousePos);
      player.draw(ctx);

      ctx.restore();
      requestAnimationFrame(loop);
    }

    loop();

    return () => {
      window.removeEventListener('mousemove', mouseHandler);
      window.removeEventListener('mouseleave', leaveHandler);
      window.removeEventListener('mouseenter', enterHandler);
      window.removeEventListener('wheel', wheelHandler);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} />
      {activeDoor && <InfoPanel door={activeDoor} onClose={() => setActiveDoor(null)} />}
    </>
  );
}
