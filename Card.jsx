
import "./assets/Card.css";

function Card({
  image,
  name,
  category,
  price,
  oldPrice,
  discount,
  rating
}) {
  return (
    <div className="card">

      <div className="image-box">
        <span className="discount">
          {discount}% OFF
        </span>

        <img src={image} alt={name} />
      </div>

      <div className="product-info">
        <p className="category">{category}</p>

        <h3>{name}</h3>

        <div className="rating">
          ★★★★★ <span>({rating} reviews)</span>
        </div>

        <div className="price">
          <h2>${price}</h2>
          <del>${oldPrice}</del>
        </div>

        <button className="add-cart">
          🛒 Add to Cart
        </button>
      </div>

    </div>
  );
}

export default Card;
