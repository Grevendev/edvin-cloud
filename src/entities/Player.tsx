export class Player {
  x: number;
  y: number;
  radius: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.radius = 10;
  }

  update(mouse: { x: number; y: number; }) {
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    this.x += dx * 0.05;
    this.y += dy * 0.05;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#cfd8ff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9aa4ff';
    ctx.stroke();
  }
}
