import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default async function HeroPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const formattedTitle = slug.replace(/-/g, " ").toUpperCase();

  return (
    <div className="min-h-screen bg-[#121417] text-white flex flex-col justify-between">
      <Header />
      <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center my-auto">
        <div className="box-title border-white text-white mb-6">
          HERO: {formattedTitle}
        </div>
        <p className="font-roboto text-gray-300 mb-8 max-w-xl mx-auto">
          This is a stub demo route for the Brooklyn <strong>{formattedTitle}</strong> hero style variant.
        </p>
        <Link
          href="/"
          className="inline-block px-8 py-3 bg-[#F5B82E] text-black font-oswald uppercase text-xs tracking-widest font-bold hover:bg-white transition-colors"
        >
          RETURN TO MAIN DEMO
        </Link>
      </div>
      <Footer />
    </div>
  );
}
