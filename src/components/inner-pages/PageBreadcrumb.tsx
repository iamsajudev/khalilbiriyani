import Link from "next/link";

export default function PageBreadcrumb({
  title,
  breadcrumbLabel = title,
}: {
  title: string;
  breadcrumbLabel?: string;
}) {
  return (
    <div
      className="breadcrumb-wrapper hero-ptb image-distortion p-relative z-index-1 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/breadcrumb-page.jpeg')", backgroundRepeat: "no-repeat", backgroundSize: "cover" }}
    >
      {/* টেক্সট ফুটিয়ে তোলার জন্য কালো ওভারলে */}
      <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />

      <div className="shape-1 d-none d-xl-block relative z-10">
        <img src="/category/Family-Platters-Photoroom.png" alt="" />
      </div>

      {/* মেয়ের ছবি বাদ দেওয়া হলো, কারণ এটি রেস্টুরেন্টের সাথে যায় না */}
      {/* <div className="girl-shape d-none d-xl-block">
        <img src="/assets/img/girl-image.png" alt="img" />
      </div> */}

      <div className="bottom-shape relative z-10">
        <img src="/assets/img/bottom-shape.png" alt="img" />
      </div>

      <div className="container relative z-10">
        {/* page-heading ক্লাসটিই প্যাডিং নিয়ন্ত্রণ করবে, তাই আলাদা mt-20 দরকার নেই */}
        <div className="page-heading">
          <div className="breadcrumb-sub-title">
            <h1 className="breadcrumb-title text-white split-title text-4xl md:text-6xl font-bold">
              {title}
            </h1>
          </div>
          <ul className="breadcrumb-items flex items-center justify-center gap-3 text-white/80 font-medium wow fadeInUp mt-4" data-wow-delay=".5s" suppressHydrationWarning>
            <li>
              <Link href="/" className="hover:text-white transition-colors">Home Page</Link>
            </li>
            <li>
              <i className="fa-regular fa-chevrons-right text-sm opacity-50" />
            </li>
            <li className="text-[#E64103]">{breadcrumbLabel}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}