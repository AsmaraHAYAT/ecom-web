import ImageSlider from "@/components/ImageSlider";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6">

        {/* Left Content */}
        <div>
          <h1 className="text-5xl font-bold text-black mb-4">
            Modern Ecommerce
          </h1>

          <p className="text-black text-lg">
            This is a modern ecommerce website built using Next.js,
            Tailwind CSS and TypeScript. It has a clean design,
            responsive layout and smooth user experience.
          </p>
        </div>

        {/* Right Images */}
        <div className="flex justify-center">
          <ImageSlider />
        </div>

      </div>
    </main>
  );
}
