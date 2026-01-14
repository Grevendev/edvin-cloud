export class Door {
  x: number;
  y: number;
  label: string;

  constructor(x: number, y: number, label: string) {
    this.x = x;
    this.y = y;
    this.label = label;
  }

  isNear(player: { x: number; y: number; }) {
    return Math.hypot(this.x - player.x, this.y - player.y) < 30;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.strokeStyle = '#9aa4ff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
}
