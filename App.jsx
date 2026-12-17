
import { useState } from "react";
import Card from "./Card";
import "./assets/App.css";

function App() {
  const [category, setCategory] = useState("All Products");
  const [search, setSearch] = useState("");

  const products = [
    {
      name: "iPhone 15 Pro Max",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
      price: "999",
      oldPrice: "1200",
      discount: "20",
      rating: "120"
    },
    {
      name: "Samsung Galaxy",
      category: "Phones",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      price: "799",
      oldPrice: "900",
      discount: "11",
      rating: "90"
    },
    {
      name: "MacBook Laptop",
      category: "Laptops",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
      price: "1299",
      oldPrice: "1500",
      discount: "13",
      rating: "150"
    },
    {
      name: "Wireless Headphones",
      category: "Headphones",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      price: "85",
      oldPrice: "100",
      discount: "15",
      rating: "85"
    },
    {
      name: "Smart Watch",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
      price: "135",
      oldPrice: "150",
      discount: "10",
      rating: "95"
    },
    {
      name: "Gaming Laptop",
      category: "Laptops",
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500",
      price: "1499",
      oldPrice: "1700",
      discount: "12",
      rating: "110"
    }
  ];

  const categories = [
    "All Products",
    "Phones",
    "Laptops",
    "Headphones",
    "Accessories"
  ];

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      category === "All Products" ||
      product.category === category;

    const matchSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="store">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">
          PHINNA<span>STORE</span>
        </h2>

        <ul>
          <li>Home</li>
          <li>Products</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button className="cart-btn">🛒 Cart</button>
      </nav>

      {/* Hero */}
      <section className="hero">
        <p className="tag">WELCOME TO PHINNA STORE</p>
        <h1>Find Your Favorite Products</h1>
        <p>Discover amazing products at the best prices.</p>

        <button
          className="shop-btn"
          onClick={() =>
            document.getElementById("products").scrollIntoView({
              behavior: "smooth"
            })
          }
        >
          Shop Now
        </button>
      </section>

      {/* Search */}
      <div className="search">
        <input
          type="text"
          placeholder="Search your favorite products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-list">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="products" id="products">
        <div className="section-title">
          <div>
            <h2>Popular Products</h2>
            <p>Explore our best-selling products</p>
          </div>

          <span>{filteredProducts.length} Products</span>
        </div>

        <div className="product-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Card
                key={product.name}
                {...product}
              />
            ))
          ) : (
            <p className="no-products">No products found!</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <h2>PHINNA STORE</h2>
        <p>Quality products. Best prices. Happy shopping.</p>
        <p>© 2026 PHINNA STORE. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
