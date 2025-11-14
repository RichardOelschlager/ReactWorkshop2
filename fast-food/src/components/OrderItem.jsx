export default function OrderItem({ item, onInc, onDec, fmt, dark }) {
  const frameBorder = dark ? "border-light" : "border-dark";

  return (
    <li className={`border ${frameBorder} p-2`}>
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-3">
          <span className="fw-medium">{item.name}</span>
          <div className="btn-group btn-group-sm" role="group" aria-label="qty">
            <button className={`btn btn-outline-secondary`} onClick={() => onInc(item.id)}>+</button>
            <span className="btn btn-outline-secondary disabled">{item.qty}</span>
            <button className={`btn btn-outline-secondary`} onClick={() => onDec(item.id)}>-</button>
          </div>
        </div>
        <div className="small fw-semibold">{fmt(item.qty * item.price)}</div>
      </div>
    </li>
  );
}
