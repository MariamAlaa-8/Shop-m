import Link from "next/link";

export const metadata = {
  title: "Shop Mart - Home",
  description: "Welcome to Shop Mart, your favorite online store.",
};

export default function HomePage() {
  return (
    <div className="bg-white text-black">
      {/* Hero Section */}
      <section className="h-[70vh] text-black flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-5xl font-bold mb-4">Welcome to Shop Mart</h1>
        <p className="text-lg mb-6">
          Your favorite online store for everything
        </p>
        <button className="bg-black text-white px-6 py-3 rounded-2xl font-semibold hover:bg-gray-600">
          <Link href={"/products"}>Shop Now</Link>
        </button>
      </section>

      {/* About Section */}
      <section className="py-10 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6">About Shop Mart</h2>
        <p className="text-lg leading-relaxed max-w-3xl mx-auto">
          At <span className="font-semibold">Shop Mart</span>, we believe
          shopping should be simple, fun, and accessible for everyone. From{" "}
          <span className="font-semibold">fashion</span> to{" "}
          <span className="font-semibold">electronics</span>,{" "}
          <span className="font-semibold">home essentials</span> to{" "}
          <span className="font-semibold">beauty products</span>, we bring you
          the best deals all in one place.  
          <br />
          <br />
          Our mission is to provide high-quality products at affordable prices
          with a smooth shopping experience you’ll love. We’re here to make your
          life easier, one order at a time.
        </p>
      </section>
    </div>
  );
}