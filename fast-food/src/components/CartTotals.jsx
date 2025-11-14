export default function CartTotals({ items, total, fmt }) {
  return (
    <div>
      <div className="d-grid gap-2 small">
        {items.map((it) => (
          <div key={it.id} className="d-flex justify-content-between border-bottom border-dashed pb-1">
            <span>{it.name}</span>
            <span>{fmt(it.qty * it.price)}</span>
          </div>
        ))}
      </div>

      <div className="d-flex justify-content-between align-items-baseline mt-3">
        <span className="fw-semibold">Total</span>
        <span className="fs-3 fw-bold">{fmt(total)}</span>
      </div>
    </div>
  );
}
