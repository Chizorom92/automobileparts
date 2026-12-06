import { useState, useMemo, useEffect } from "react";
import "./Product.css";
import allproducts from "../../Data/Product";

const WHATSAPP_NUMBER = "2348028682900";
const PRODUCTS_PER_PAGE = 10;

function Products() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("category");
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique categories from product data
  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(
        allproducts.map((product) => product.category).filter(Boolean),
      ),
    ];
  }, []);

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let products = [...allproducts];

    // Search by product name or category
    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase().trim();

      products = products.filter(
        (product) =>
          product.name?.toLowerCase().includes(search) ||
          product.category?.toLowerCase().includes(search),
      );
    }

    // Filter by selected category
    if (selectedCategory !== "All") {
      products = products.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Sort products
    if (sortBy === "category") {
      products.sort((a, b) =>
        (a.category || "").localeCompare(b.category || ""),
      );
    } else if (sortBy === "name") {
      products.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    return products;
  }, [searchTerm, selectedCategory, sortBy]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE,
  );

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  // WhatsApp enquiry
  const enquireOnWhatsApp = (productName) => {
    const message = `Hello, I am interested in ${productName}. Please provide more details and pricing.`;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  // Pagination navigation
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      document.querySelector(".products-toolbar")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="products-page">
      {/* PAGE HEADER */}
      <div className="products-header">
        <span>OUR COLLECTION</span>

        <h1>Explore Our Products</h1>

        <p>
          Discover quality machine components, motor parts, engine accessories
          and equipment solutions.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="products-controls">
        <div className="product-search">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search for a product or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        {/* CATEGORY FILTERS */}
        <div className="product-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-filter ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* PRODUCTS TOOLBAR */}
      <div className="products-toolbar">
        <div className="products-count">
          <strong>{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"} found
        </div>

        <div className="products-sort">
          <label htmlFor="product-sort">Sort by:</label>

          <select
            id="product-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="category">Category</option>
            <option value="name">Product Name</option>
          </select>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      {displayedProducts.length > 0 ? (
        <div className="products-grid">
          {displayedProducts.map((product) => (
            <div className="product-card" key={product.id}>
              {/* PRODUCT IMAGE */}
              <div className="product-image">
                {product.image ? (
                  <img src={product.image} alt={product.name} loading="lazy" />
                ) : (
                  <div className="product-image-placeholder">
                    <span>Image coming soon</span>
                  </div>
                )}
              </div>

              {/* PRODUCT INFORMATION */}
              <div className="product-info">
                <span className="product-category">{product.category}</span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                {/* WHATSAPP ENQUIRY */}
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
      ) : (
        /* EMPTY SEARCH RESULT */
        <div className="products-empty">
          <span>⌕</span>
          <h3>No products found</h3>
          <p>
            We couldn't find any products matching your search. Try another
            product name or category.
          </p>

          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="products-pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => goToPage(currentPage - 1)}
          >
            ← Previous
          </button>

          <div className="pagination-numbers">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={`pagination-number ${
                    currentPage === page ? "active" : ""
                  }`}
                  onClick={() => goToPage(page)}
                >
                  {page}
                </button>
              ),
            )}
          </div>

          <button
            className="pagination-btn"
            disabled={currentPage === totalPages}
            onClick={() => goToPage(currentPage + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}

export default Products;
