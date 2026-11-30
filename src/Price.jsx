import product from "./product";

function Price() {
  return (
    <p className="inline-block rounded-full bg-emerald-100 px-4 py-1 text-lg font-bold text-emerald-700">
      ${product.price}
    </p>
  );
}

export default Price;