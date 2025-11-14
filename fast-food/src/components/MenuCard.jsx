export default function MenuCard({ item, onAdd, dark }) {
  return (
    <article>   
      <div className={`mb-3 ${dark ? 'border border-light' : 'border border-dark'}`}>
        <img
          src={item.img}
          alt={item.name}
          className="img-fluid w-100 object-fit-cover"
          style={{ height: 260 }}   
          loading="lazy"
        />
      </div>


      <div className={`p-3 border ${dark ? 'border-light' : 'border-dark'}`}>
        <h3 className="h4 fw-semibold">{item.name}</h3>
        <p className="mb-2 small">{item.desc}</p>
        <div className="d-flex align-items-center justify-content-between">
          <div className="small fw-semibold">
            {item.price.toLocaleString('sv-SE', { style: 'currency', currency: 'SEK' })}
          </div>
          <button className="btn btn-sm btn-sketch" onClick={() => onAdd(item.id)}>
            Add to order
          </button>
        </div>
      </div>
    </article>
  );
}
