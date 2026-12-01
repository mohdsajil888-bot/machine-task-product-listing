import axios from "axios";
import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const productsPerPage = 10;
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products?limit=0",
        );
        setProducts(response.data.products);
      } catch (error) {
        console.log("Failed to load products:", error);
        setError("unable to load the information")
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);
  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const currentProducts = products.slice(
    startIndex,
    startIndex + productsPerPage,
  );
  if(loading) {
    return <h3>Loading products...</h3>;
  }
  return (
    <>
      <h3>Product Listing</h3>
      {currentProducts.map((product) => (
        <ProductCard
        key={product.id}
        product={product}/>
      ))}
      <div>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((page) => page - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((page) => page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
}
export default App;
