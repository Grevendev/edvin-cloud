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

    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    window.addEventListener('wheel', e => {
      depth += e.deltaY * 0.5;
      depth = Math.max(0, Math.min(depth, canvas.height * 2)); // begränsa djup
    });

    canvas.addEventListener('click', () => {
      doors.forEach(d => {
        if (d.isNear(player)) setActiveDoor(d);
      });
    });

    function loop() {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // draw “background layers” – gruvväggar
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = `rgba(30,30,40,${0.1 + i * 0.1})`;
        ctx.fillRect(50 * i, depth + 100 * i, canvas.width - 100 * i, 150);
      }

      ctx.save();
      ctx.translate(0, -depth);

      // doors
      doors.forEach(d => d.draw(ctx));
      // player
      player.update(mouse);
      player.draw(ctx);

      ctx.restore();

      requestAnimationFrame(loop);
    }

    loop();
  }, []);

  return (
    <>
      <canvas ref={canvasRef} />
      {activeDoor && (
        <InfoPanel door={activeDoor} onClose={() => setActiveDoor(null)} />
      )}
    </>
  );
}
