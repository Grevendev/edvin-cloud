export class Door {
  x: number;
  y: number;
  label: string;
  radius: number;

  constructor(x: number, y: number, label: string) {
    this.x = x;
    this.y = y;
    this.label = label;
    this.radius = 15;
  }

  isNear(player: { x: number; y: number; }) {
    const dx = this.x - player.x;
    const dy = this.y - player.y;
    return Math.sqrt(dx * dx + dy * dy) < this.radius + player.radius;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.strokeStyle = '#9aa4ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();
  }
}
