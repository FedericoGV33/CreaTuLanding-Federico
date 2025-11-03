import { FaShoppingCart } from "react-icons/fa";

export default function CartWidget() {
  const hardcodedCount = 3;
  return (
    <button type="button" className="btn position-relative">
      <FaShoppingCart size={20} aria-label="Carrito" />
      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-success">
        {hardcodedCount}
      </span>
    </button>
  );
}
