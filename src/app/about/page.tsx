import Image from "next/image";

export default function About() {
  return (
    <main className="min-h-screen bg-purple-100 py-16 px-6">

      {/* Heading */}
      <h1 className="text-4xl font-bold text-center text-black mb-6">
        About Us
      </h1>

      {/* Paragraph */}
      <p className="text-center text-black max-w-2xl mx-auto mb-12">
        Our ecommerce website provides modern and high-quality products
        with a clean user experience. We focus on design, performance
        and customer satisfaction to deliver the best online shopping
        experience.
      </p>

      {/* Images Section */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">

        {/* Image 1 */}
        <div>
          <Image
            src="/images/img1.png"
            alt="product"
            width={250}
            height={250}
            className="mx-auto rounded-xl"
          />
          <p className="mt-3 font-semibold text-black">
            Price: $20
          </p>
        </div>

        {/* Image 2 */}
        <div>
          <Image
            src="/images/img2.png"
            alt="product"
            width={250}
            height={250}
            className="mx-auto rounded-xl"
          />
          <p className="mt-3 font-semibold text-black">
            Price: $25
          </p>
        </div>

        {/* Image 3 */}
        <div>
          <Image
            src="/images/img3.png"
            alt="product"
            width={250}
            height={250}
            className="mx-auto rounded-xl"
          />
          <p className="mt-3 font-semibold text-black">
            Price: $30
          </p>
        </div>

      </div>
    </main>
  );
}
