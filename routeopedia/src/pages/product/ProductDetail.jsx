import { useParams, Link, useNavigate } from "react-router-dom";
import { allProducts } from "../../data/product";
function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = allProducts.find((p) => p.id == parseInt(id));
  if (!product) {
    return (
      <div className="m-3 p-3 border">
        <h1>❌ Product Not Found</h1>
        <p>Product with ID:{id} doesn't exist</p>
        <Link to="/products" className="btn btn-outline-success my-2">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <div className="m-3 p-3 border">
      <button
        onClick={() => navigate(-1)}
        className="btn btn-outline-success my-2"
      >
        Back to products
      </button>
      <h1>{product.name}</h1>
      <p>Price: {product.price}</p>
      <p>Category: {product.category}</p>
      <p>Dynamic route with ID: {id}</p>
    </div>
  );
}

export default ProductDetail;
