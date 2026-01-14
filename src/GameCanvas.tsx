import { useRef, useEffect, useState } from 'react';
import { Player } from './entities/Player';
import { Door } from './entities/Door';
import InfoPanel from '../UI/INFOPANEL';

export default function GameCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeDoor, setActiveDoor] = useState<Door | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const player = new Player(canvas.width / 2, canvas.height / 2);
    const doors = [
      new Door(400, 300, 'About'),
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
      depth += e.deltaY * 0.3;
    });

    canvas.addEventListener('click', () => {
      doors.forEach(d => {
        if (d.isNear(player)) setActiveDoor(d);
      });
    });

    function loop() {
      ctx.fillStyle = '#05070d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.translate(0, -depth);

      doors.forEach(d => d.draw(ctx));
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
