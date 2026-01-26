
const categories = [
  { name: "Characters", emoji: "🧍" },
  { name: "Vehicles", emoji: "🚗" },
  { name: "Architecture", emoji: "🏢" },
  { name: "Props", emoji: "📦" },
  { name: "Environment", emoji: "🌍" },
  { name: "Weapons", emoji: "⚔️" }
];

export default function CategoriesExplorer() {
  return (
    <section className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Browse by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {categories.map(cat => (
            <p
              key={cat.name}
              // to={`/models?category=${cat.name}`}
              className="rounded-2xl bg-base-100 p-8 shadow-md hover:shadow-xl hover:scale-105 transition"
            >
              <p className="text-4xl">{cat.emoji}</p>
              <p className="mt-3 font-semibold">{cat.name}</p>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
