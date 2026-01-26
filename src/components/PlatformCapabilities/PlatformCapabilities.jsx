import { Box, UploadCloud, Search, ShieldCheck, Download, Smartphone } from "lucide-react";

const features = [
  {
    icon: UploadCloud,
    title: "Easy Upload",
    desc: "Add GLB, GLTF or OBJ models with thumbnail and metadata in seconds"
  },
  {
    icon: Box,
    title: "Organized Categories",
    desc: "Keep assets structured with clean categories and tags"
  },
  {
    icon: Search,
    title: "Smart Search",
    desc: "Find models instantly using search and multi-filter system"
  },
  {
    icon: Download,
    title: "Download Tracking",
    desc: "Automatic download counter with usage insights"
  },
  {
    icon: ShieldCheck,
    title: "Secure Access",
    desc: "Firebase authentication with protected private routes"
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    desc: "Works perfectly on mobile, tablet and desktop devices"
  }
];

export default function PlatformCapabilities() {
  return (
    <section className="py-24 bg-base-200">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Powerful Tools for 3D Creators
        </h2>

        <p className="opacity-70 mb-14 max-w-2xl mx-auto">
          Everything you need to upload, organize, explore and manage your 3D assets
          in one simple platform.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => {
            const Icon = feature.icon;

            return (
              <div
                key={i}
                className="bg-base-100 rounded-2xl p-8 shadow-md hover:shadow-xl transition text-left"
              >
                <Icon className="text-primary mb-4" size={28} />

                <h3 className="font-semibold mb-2">{feature.title}</h3>

                <p className="text-sm opacity-70">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
