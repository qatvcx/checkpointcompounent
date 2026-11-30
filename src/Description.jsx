import product from "./product";

function Description() {
  return (
    <p className="leading-relaxed text-slate-600">{product.description}</p>
  );
}

export default Description;