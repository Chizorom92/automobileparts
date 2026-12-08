const products = [
  {
    name: "Motorcyle Tyres",
    category: "Tyres & Wheels",
    description:
      "Get reliable grip, stability and durability with our quality motorcycle tyres, designed for smooth rides and dependable roof performance. Availabble in different trusted brands, sizes and tread patterns to suit various motorcycle models and riding needs",
    image: "/images//parts/ele-tyres.png",
  },
  {
    name: "Rel Tiger Engine Oil",
    category: "Engine Oil & Lubricants",
    description:
      "High-quality engine oils designed to protect engine components, reduce friction, improve perfomance and extend engine life. Available in trusted brands and different grades for motocycles, cars, trucks and othe vehicles",
    image: "/images/tiger6.jpg",
  },
  {
    name: "Motorcycle Components",
    category: "MOTOR PARTS",
    description: "Reliable motor components and replacement parts.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Electrical Parts",
    category: "Vehicle Electrical Components",
    description:
      "Keep your vehicle's electrical dydtems working efficiently with reliable electrical components. From batterirs and alternators to spark plugs, wiring smooth operation and dependable performance.",
    image: "images/Vehicle-motorcycle-electrical-components.png",
  },
];

function FeaturedProducts({ setPage }) {
  const whatsappNumber = "2348028682900";

  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <div>
          <span className="section-tag">WHAT WE OFFER</span>
          <h2>
            Explore Our <span>Products</span>
          </h2>
          <p>
            Discover quality components and parts for your machines, motors and
            equipment.
          </p>
        </div>

        <a
          target="_blank"
          type="button"
          className="text-link"
          onClick={() => setPage("allproducts")}
        >
          View All Products <span>→</span>
        </a>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <article className="product-card" key={product.name}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <span className="product-number">0{index + 1}</span>
            </div>

            <div className="product-info">
              <span className="product-category">{product.category}</span>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  `Hello, I am interested in your ${product.name}. Please i need more information.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="product-link"
              >
                Enquire on WhatsApp <span>↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
