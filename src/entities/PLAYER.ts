export class Player {
  x: number;
  y: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  update(mouse: { x: number; y: number; }) {
    this.x += (mouse.x - this.x) * 0.05;
    this.y += (mouse.y - this.y) * 0.05;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#cfd8ff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}
