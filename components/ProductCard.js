export default function ProductCard({ name, subtitle, img, sizes, onChoose, onAdd }) {
  return (
    <div className="card">
      <img src={img} alt={name} />
      <div>
        <div className="title">{name}</div>
        <div className="subtitle">{subtitle}</div>
        <div className="badge">Мужской аромат</div>
      </div>
      <div className="sizes">
        {sizes.map((s) => (
          <button
            key={s.label}
            className="size"
            onClick={(e) => {
              const parent = e.currentTarget.parentElement;
              parent.querySelectorAll('button').forEach(b => b.classList.remove('active'));
              e.currentTarget.classList.add('active');
              onChoose(s);
            }}
          >
            {s.label} — {s.price} ₽
          </button>
        ))}
      </div>
      <button className="add" onClick={onAdd}>Добавить в заказ</button>
    </div>
  );
}
