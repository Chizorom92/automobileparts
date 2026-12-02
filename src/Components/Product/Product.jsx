
import "./Product.css";
import allproducts from "../../Data/Product";

const WHATSAPP_NUMBER = "2348028682900";

function Products() {
  const enquireOnWhatsApp = (productName) => {
    const message = `Hello, I am interested in ${productName}. Please provide more details and pricing.`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="products-page">
      <div className="products-header">
        <span>OUR COLLECTION</span>
        <h1>Explore Our Products</h1>
        <p>
          Discover quality machine components, motor parts,
          engine accessories and equipment solutions.
        </p>
      </div>

      <div className="products-grid">
        {allproducts.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <span className="product-category">
                {product.category}
              </span>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <button
                onClick={() => enquireOnWhatsApp(product.name)}
                className="product-enquiry-btn"
              >
                Enquire on WhatsApp ↗
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
