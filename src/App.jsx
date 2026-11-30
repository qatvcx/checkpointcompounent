
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./image";

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 p-6">
      <div className="group w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-purple-900/40">
        <div className="overflow-hidden">
          <Image />
        </div>

        <div className="space-y-4 p-6">
          <div className="flex items-start justify-between gap-3">
            <Name />
            <Price />
          </div>

          <Description />

          <button className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700 active:scale-95">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;