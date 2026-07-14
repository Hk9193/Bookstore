import { Link } from "react-router-dom";
import booksImage from "../assets/books1.png";

function Hero() {
  return (
    <div className="relative overflow-hidden bg-[#1F3329]">
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #F4EFE3 0px, #F4EFE3 1px, transparent 1px, transparent 48px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-7 md:py-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="md:w-1/2 animate-fade-up">
          <span
            className="inline-block text-[13px] tracking-[0.18em] uppercase text-[#B8934F] mb-4"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Buy · Sell · Read
          </span>

          <h1
            className="text-4xl md:text-5xl text-[#F4EFE3] leading-[1.08]"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }}
          >
            Discover your next
            <br />
            favorite book
          </h1>

          <p className="mt-4 text-lg text-[#EDE7D9]/70 max-w-md">
            Thousands of titles, priced fairly, delivered to your shelf.
          </p>

          <Link
            to="/books"
            className="inline-block mt-6 bg-[#7A2E2E] hover:bg-[#8f3737] text-[#F4EFE3] px-8 py-3 rounded-sm shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore books
          </Link>
        </div>

        <div className="md:w-1/2 flex justify-center animate-fade-up" style={{ animationDelay: "0.12s" }}>
          <div className="relative">
            <div className="absolute -left-10 bottom-4 flex gap-2 animate-float-spine">
              <div className="w-3 h-28 rounded-sm bg-[#B8934F]" />
              <div className="w-3 h-20 rounded-sm bg-[#7A2E2E] translate-y-4" />
              <div className="w-3 h-24 rounded-sm bg-[#EDE7D9]/30" />
            </div>
            <img
              src={booksImage}
              alt="Stack of books"
              className="w-72 md:w-80 relative z-10 animate-drift"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
