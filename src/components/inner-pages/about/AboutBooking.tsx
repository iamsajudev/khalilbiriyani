import mockData from "@/data/mock-data.json";
import Link from "next/link";

export default function AboutBooking() {
  return (
    <section className="contact-booking-section-3 fix section-padding">
      <div className="container">
        <div
          className="contact-booking-wrapper-3 relative bg-cover bg-center bg-no-repeat rounded-[30px] overflow-hidden p-10 md:p-16 lg:p-20 text-center flex flex-col items-center justify-center"
          style={{
            backgroundImage: "url(/assets/img/home-3/booking-bg.jpg)",
          }}
        >
          {/* কালো ওভারলে যাতে টেক্সট ফুটে ওঠে */}
          <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />

          {/* শেপ (আপনি চাইলে এটি সরাতে পারেন) */}
          <div className="tomato-shape relative z-10 mb-6">
            <img src="/assets/img/home-3/tomato-3.png" alt="shape" className="w-16 h-16 object-contain" />
          </div>

          <h2 className="relative z-10 text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Plan catering for your next event
          </h2>

          <p className="relative z-10 text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Family celebrations, office gatherings, weddings, and special
            events. Contact {mockData.company.name} to discuss catering.
          </p>

          <Link
            href={mockData.company.cateringUrl}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-flex items-center gap-2 !bg-[#E64103] !text-white px-8 py-3.5 rounded-full font-bold hover:!bg-[#c93802] transition-colors"
          >
            View catering information
            <i className="fa-regular fa-arrow-up-right" />
         </Link>

          <p className="relative z-10 mt-6 text-white/80 font-medium">
            Call us:{" "}
            <Link href={`tel:${mockData.company.phone}`} className="text-white hover:text-[#E64103] underline transition-colors">
              {mockData.company.phoneDisplay}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}