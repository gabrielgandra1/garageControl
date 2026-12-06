export default function Campo({ id, label, children, ...props }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{label}</label>
      {children ?? <input id={id} name={id} required {...props} />}
    </div>
  );
}
