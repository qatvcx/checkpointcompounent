import product from "./product";

function Name() {
  return (
    <h2 className="text-2xl font-extrabold tracking-tight text-slate-800">
      {product.name}
    </h2>
  );
}

export default Name;