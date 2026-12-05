import Link from "next/link";

export default function Index4ShopDrinks() {
  return (
    <>
<section className="shop-drink-section">
                        <div className="container">
                            <div className="row g-4">
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="shop-drink-box-item">
                                        <div className="bg-shape">
                                            <img src="/assets/img/home-4/red-bg.png" alt="img" />
                                        </div>
                                        <div className="shape">
                                            <img src="/assets/img/home-4/chaka.png" alt="img" />
                                        </div>
                                        <div className="shop-drink-content">
                                            <h2><Link href="/shop-details">Soft Drinks</Link></h2>
                                            <Link href="/shop-details" className="theme-btn">
                                                See Menu
                                                <img src="/assets/img/home-4/icon/02.svg" alt="img" />
                                            </Link>
                                        </div>
                                        <div className="drink-image">
                                            <img src="/assets/img/home-4/cocacola.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="shop-drink-box-item">
                                        <div className="bg-shape">
                                            <img src="/assets/img/home-4/green-bg.png" alt="img" />
                                        </div>
                                        <div className="shape">
                                            <img src="/assets/img/home-4/chaka.png" alt="img" />
                                        </div>
                                        <div className="shop-drink-content">
                                            <h2><Link href="/shop-details">Spicy Pizza</Link></h2>
                                            <Link href="/shop-details" className="theme-btn">
                                                See Menu
                                                <img src="/assets/img/home-4/icon/02.svg" alt="img" />
                                            </Link>
                                        </div>
                                        <div className="drink-image">
                                            <img src="/assets/img/home-4/pizza-3.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-6 col-md-6">
                                    <div className="shop-drink-box-item">
                                        <div className="bg-shape">
                                            <img src="/assets/img/home-4/lemon-bg.png" alt="img" />
                                        </div>
                                        <div className="shape">
                                            <img src="/assets/img/home-4/chaka.png" alt="img" />
                                        </div>
                                        <div className="shop-drink-content">
                                            <h2><Link href="/shop-details">French Fry</Link></h2>
                                            <Link href="/shop-details" className="theme-btn">
                                                See Menu
                                                <img src="/assets/img/home-4/icon/02.svg" alt="img" />
                                            </Link>
                                        </div>
                                        <div className="drink-image">
                                            <img src="/assets/img/home-4/frence.png" alt="img" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
