export default function DessertOrderingDemo() {
  const categories = ["热门", "汤圆", "糖水", "麻薯", "Waffle"];

  const products = [
    {
      name: "黑糖麻薯 Waffle",
      price: "RM 14.90",
      image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?q=80&w=1200&auto=format&fit=crop",
      tags: ["热门", "可加冰淇淋"]
    },
    {
      name: "芋圆糖水",
      price: "RM 10.90",
      image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200&auto=format&fit=crop",
      tags: ["少糖", "冷饮"]
    },
    {
      name: "流心芝麻汤圆",
      price: "RM 9.90",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
      tags: ["热卖", "黑芝麻"]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white flex justify-center p-4">
      <div className="w-full max-w-sm bg-neutral-950 rounded-[40px] overflow-hidden border border-neutral-800 shadow-2xl">
        <div className="relative h-64 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt="Sweet Bowl"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl text-sm">
              Sweet Bowl
            </div>

            <div className="bg-white text-black px-4 py-2 rounded-2xl text-sm font-semibold">
              24 Orders
            </div>
          </div>

          <div className="absolute bottom-5 left-5 right-5">
            <h1 className="text-4xl font-black leading-tight">
              Dessert
              <br />
              Ordering App
            </h1>

            <p className="text-neutral-300 mt-2 text-sm">
              汤圆 · 糖水 · 麻薯 · Waffle
            </p>
          </div>
        </div>

        <div className="p-5 space-y-6">
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-2xl whitespace-nowrap text-sm ${
                  category === "热门"
                    ? "bg-white text-black font-semibold"
                    : "bg-neutral-900 border border-neutral-800 text-neutral-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.name}
                className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden"
              >
                <img
                  src={product.image}
                  className="w-full h-44 object-cover"
                  alt={product.name}
                />

                <div className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold leading-tight">
                        {product.name}
                      </h2>

                      <div className="flex gap-2 mt-3 flex-wrap">
                        {product.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-neutral-800 text-neutral-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-lg font-black">
                        {product.price}
                      </div>
                    </div>
                  </div>

                  <button className="w-full mt-5 bg-white text-black py-4 rounded-2xl font-bold hover:opacity-90 transition">
                    Customize & Add
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-yellow-400 rounded-3xl p-5 text-black">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">今日优惠</p>
                <h3 className="text-2xl font-black mt-1">
                  买 2 送 1
                </h3>
              </div>

              <div className="text-5xl">🧇</div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-black/90 backdrop-blur-xl border-t border-neutral-800 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-neutral-400">当前订单</p>
              <h3 className="font-bold text-lg">2 Items</h3>
            </div>

            <div className="text-right">
              <p className="text-sm text-neutral-400">Total</p>
              <h3 className="font-black text-2xl">RM 26.80</h3>
            </div>
          </div>

          <button className="w-full py-4 rounded-2xl bg-white text-black font-black text-lg hover:opacity-90 transition">
            Proceed To Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
