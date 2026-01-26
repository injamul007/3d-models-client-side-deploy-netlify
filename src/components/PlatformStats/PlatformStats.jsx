export default function PlatformStats() {
  const stats = [
    { label: "Models Uploaded", value: "2,500+" },
    { label: "Active Creators", value: "900+" },
    { label: "Downloads", value: "12K+" },
    { label: "Categories", value: "25+" }
  ];

  return (
    <section className="py-20 bg-primary text-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {stats.map((stat, i) => (
          <div key={i}>
            <h3 className="text-3xl font-bold">{stat.value}</h3>
            <p className="opacity-90 mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
