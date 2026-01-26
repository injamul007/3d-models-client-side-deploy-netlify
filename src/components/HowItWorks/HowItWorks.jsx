import { Upload, Eye, Download } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Model",
    desc: "Add GLB, GLTF or OBJ models with thumbnail & info"
  },
  {
    icon: Eye,
    title: "Preview Online",
    desc: "Instantly view your model directly in browser"
  },
  {
    icon: Download,
    title: "Share & Download",
    desc: "Others can explore and download your assets"
  }
];

export default function HowItWorks() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-14">How It Works</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, i) => {
            const Icon = step.icon;

            return (
              <div key={i} className="bg-base-200 rounded-2xl p-10 shadow">
                <Icon size={42} className="mx-auto text-primary mb-5" />
                <h3 className="font-semibold text-lg">{step.title}</h3>
                <p className="text-sm opacity-70 mt-2">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
