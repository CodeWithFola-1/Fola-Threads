

function Card({ img, name, rating, price, onAddToCart }) {
  return (
    <div className="card">
      <img src={img} className="card-img" alt={name} />
      <h2 className="Name">{name}</h2>
      <h3 className="Rating">{rating}</h3>
      <button className="price-btn" onClick={onAddToCart}>
        🛒${price}
      </button>
    </div>
  );
}

export default Card;