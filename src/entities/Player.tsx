export class Player {
  x: number;
  y: number;
  radius: number;
  step: number;
  angle: number;
  isFrozen: boolean = false;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.radius = 12;
    this.step = 0;
    this.angle = 0;
  }

  update(mouse: { x: number; y: number; } | null) {
    if (!mouse || this.isFrozen) return;

    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    this.x += dx * 0.05;
    this.y += dy * 0.05;

    // walk-cycle
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 1) this.step += 0.2;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);

    // kropp
    ctx.fillStyle = '#cfd8ff';
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();

    // walk-cycle: fötter
    const footOffset = Math.sin(this.step) * 4;
    ctx.fillStyle = '#9aa4ff';
    ctx.beginPath();
    ctx.arc(-6, this.radius - 2 + footOffset, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6, this.radius - 2 - footOffset, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
