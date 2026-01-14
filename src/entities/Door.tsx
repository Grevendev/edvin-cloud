export class Door {
  x: number;
  y: number;
  label: string;
  radius: number;
  openProgress: number;

  constructor(x: number, y: number, label: string) {
    this.x = x;
    this.y = y;
    this.label = label;
    this.radius = 18;
    this.openProgress = 0;
  }

  isNear(player: { x: number; y: number; }) {
    const dx = this.x - player.x;
    const dy = this.y - player.y;
    return Math.sqrt(dx * dx + dy * dy) < this.radius + player.radius;
  }

  update(player: { x: number; y: number; }) {
    if (this.isNear(player)) this.openProgress += 0.05;
    else this.openProgress -= 0.05;
    this.openProgress = Math.min(Math.max(this.openProgress, 0), 1);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = '#9aa4ff';
    ctx.lineWidth = 2;

    // “öppnings-animation”
    const angle = this.openProgress * Math.PI / 2;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, -angle, angle);
    ctx.stroke();
    ctx.restore();
  }
}
