import { useRef, useEffect, useState } from 'react';
import { Player } from '../entities/Player.tsx';
import { Door } from '../entities/Door.tsx';
import InfoPanel from '../ui/InfoPanel';

export default function MineScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeDoor, setActiveDoor] = useState<Door | null>(null);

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

    let mouse = { x: player.x, y: player.y };
    let depth = 0;

    // damm-partiklar
    const particles = Array.from({ length: 100 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      speed: Math.random() * 0.3 + 0.1
    }));

    // mus för spelare
    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    // scroll = djup
    window.addEventListener('wheel', e => {
      depth += e.deltaY * 0.5;
      depth = Math.max(0, Math.min(depth, canvas.height * 3));
    });

    // klick på dörr
    canvas.addEventListener('click', () => {
      doors.forEach(d => {
        if (d.isNear(player)) setActiveDoor(d);
      });
    });

    function loop() {
      // bakgrund
      ctx.fillStyle = '#07080b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // gruvväggar / lager
      for (let i = 0; i < 5; i++) {
        const gradient = ctx.createLinearGradient(0, depth + i * 150, 0, depth + i * 150 + 150);
        gradient.addColorStop(0, `rgba(30,30,40,${0.2 + i * 0.1})`);
        gradient.addColorStop(1, `rgba(10,10,20,${0.2 + i * 0.1})`);
        ctx.fillStyle = gradient;
        ctx.fillRect(50 * i, depth + i * 150, canvas.width - 100 * i, 150);
      }

      // dammpartiklar
      particles.forEach(p => {
        ctx.beginPath();
        ctx.fillStyle = 'rgba(200,200,220,0.05)';
        ctx.arc(p.x, (p.y - depth * 0.1) % canvas.height, p.radius, 0, Math.PI * 2);
        ctx.fill();
        p.x += (Math.random() - 0.5) * 0.2;
        p.y += p.speed;
        if (p.y > canvas.height) p.y = 0;
      });

      // draw doors
      doors.forEach(d => d.draw(ctx));

      // update + draw player
      player.update(mouse);
      player.draw(ctx);

      requestAnimationFrame(loop);
    }

    loop();
  }, []);

  return (
    <>
      <canvas ref={canvasRef} />
      {activeDoor && <InfoPanel door={activeDoor} onClose={() => setActiveDoor(null)} />}
    </>
  );
}
