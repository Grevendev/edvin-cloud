export default function InfoPanel({ door, onClose }: any) {
  return (
    <div className="panel" onMouseLeave={onClose}>
      <h2>{door.label}</h2>
      <p>This is info about {door.label}.</p>
    </div>
  );
}
