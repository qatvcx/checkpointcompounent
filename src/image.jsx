import product from "./product";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
  );
}

export default Image;