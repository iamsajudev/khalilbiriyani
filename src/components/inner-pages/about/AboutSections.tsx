"use client";

import Link from "next/link";
import { useState } from "react";

const aboutMenu = [
  { title: "Spicy Chicken Roll", image: "f-1.png", price: "$25" },
  { title: "Happy Lunch Combo", image: "f-2.png", price: "$29" },
  { title: "Spicy Beef Burrito", image: "f-3.png", price: "$21" },
  { title: "Classic Chicken Tacos", image: "f-4.png", price: "$05" },
];

const tabs = [
  { id: "Burger", label: "Beef Burger", delay: ".2s" },
  { id: "Pizza", label: "Chicken Pizza", delay: ".4s" },
  { id: "Fresh", label: "Fresh Pasta", delay: ".6s" },
  { id: "Sushi", label: "Hot Sushi", delay: ".6s" },
];

const testimonials = [0, 1];
const news = [
  {
    image: "news-01.jpg",
    day: "25",
    title: "Meet Success the Cale Smashing Book By Addy Osmania",
    delay: ".3s",
  },
  {
    image: "news-02.jpg",
    day: "27",
    title: "Best Fast Food Recipes You Can Easily Make at Home",
    delay: ".5s",
  },
  {
    image: "news-03.jpg",
    day: "29",
    title: "Fast Food Trends That Are Changing the Way We Eat",
    delay: ".7s",
  },
];

export function AboutWhyChooseSection() {
  return (
    <section className="why-choose-us-section-4 section-padding">
      <div className="left-shape float-bob-y">
        <img src="/assets/img/home-4/choose-1.png" alt="img" />
      </div>
      <div className="right-shape float-bob-y">
        <img src="/assets/img/home-4/choose-2.png" alt="img" />
      </div>
      <div className="container">
        <div className="why-choose-us-wrapper-4">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="burger-image float-bob-y">
                <img src="/assets/img/home-4/burger-1.png" alt="img" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="choose-us-content">
                <div className="section-title mb-0">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Best Food Menu
                  </span>
                  <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                    We’re Making the <br /> Best burger for You
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                  </div>
                </div>
                <p className="text wow fadeInUp" data-wow-delay=".3s">
                  We prioritize eco-friendly practices that protect natural
                  resources and ensure long-term agricultural productivity for
                  generations. Every solution we offer is designed to support
                  farmers.
                </p>
                <div className="choose-us-box">
                  <ul className="list wow fadeInUp" data-wow-delay=".3s">
                    <li><i className="fa-solid fa-chevrons-right" />Natural Healthy Products</li>
                    <li><i className="fa-solid fa-chevrons-right" />Gourmet Mushrooms</li>
                    <li><i className="fa-solid fa-chevrons-right" />Argo Farming</li>
                  </ul>
                  <ul className="list wow fadeInUp" data-wow-delay=".5s">
                    <li><i className="fa-solid fa-chevrons-right" />Fertilizer Distribution</li>
                    <li><i className="fa-solid fa-chevrons-right" />Best Quality Standards</li>
                    <li><i className="fa-solid fa-chevrons-right" />Multifunctional Farming</li>
                  </ul>
                </div>
                <div className="choose-button wow fadeInUp" data-wow-delay=".7s">
                  <Link href="/contact" className="theme-btn theme-bg-2">
                    Order Now <i className="fa-solid fa-basket-shopping" />
                  </Link>
                  <Link href="/contact" className="theme-btn small-btn">
                    Reserve Table <i className="fa-regular fa-arrow-up-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutMenuItem({ title, image, price }: (typeof aboutMenu)[number]) {
  return (
    <div className="food-menu-itemss">
      <div className="thumb">
        <img src={`/assets/img/home-3/${image}`} alt="img" />
      </div>
      <div className="content">
        <h3 className="title">{title}</h3>
        <p>Burger, coke, fries, chicken nuggets</p>
        <span className="price">{price}</span>
      </div>
    </div>
  );
}

export function AboutFoodMenuSection() {
  const [activeTab, setActiveTab] = useState("Burger");

  return (
    <section className="food-menu-section-3 section-padding pt-0 fix">
      <div className="right-shape">
        <img src="/assets/img/home-3/tara-2.png" alt="img" />
      </div>
      <div className="right-shape-2">
        <img src="/assets/img/home-3/food-shape-6.png" alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Best Food Menu
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Our Best Foods Menus
          </h2>
          <div className="sec-line mt-3 mb-4">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="best-food-menu-wrapper-3">
          <div className="row g-4">
            <div className="col-xl-3 col-lg-6 col-md-6 order-1 wow fadeInUp" data-wow-delay=".3s">
              <div className="food-menu-image">
                <img src="/assets/img/home-3/food-menu.jpg" alt="img" />
              </div>
            </div>
            <div className="col-xl-6 col-12 order-3 order-xl-2">
              <div className="food-menu-mid-item">
                <ul className="nav">
                  {tabs.map(({ id, label, delay }) => (
                    <li className="nav-item wow fadeInUp" data-wow-delay={delay} key={id}>
                      <Link
                        href={`#${id}`}
                        className={`nav-link${activeTab === id ? " active" : ""}`}
                        role="tab"
                        aria-selected={activeTab === id}
                        onClick={(event) => {
                          event.preventDefault();
                          setActiveTab(id);
                        }}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="tab-content">
                  {tabs.map(({ id }) => (
                    <div
                      id={id}
                      className={`tab-pane fade${activeTab === id ? " show active" : ""}`}
                      role="tabpanel"
                      key={id}
                    >
                      <div
                        className={`food-menu-items-3${activeTab === id ? " wow fadeInUp" : ""}`}
                        data-wow-delay={activeTab === id ? ".3s" : undefined}
                      >
                        {aboutMenu.map((food) => (
                          <AboutMenuItem key={food.image} {...food} />
                        ))}
                        <div className="food-button">
                          <Link href="/shop-details" className="theme-btn small-btn">
                            Reserve Table <i className="fa-regular fa-arrow-up-right" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6 order-2 order-xl-3 wow fadeInUp" data-wow-delay=".5s">
              <div className="food-menu-image-2">
                <img src="/assets/img/home-3/food-menu-2.jpg" alt="img" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutGallerySection() {
  const images = ["gallery-1.jpg", "gallery-2.jpg", "gallery-3.jpg"];

  return (
    <div className="gallery-section fix">
      <div className="container">
        <div className="section-title text-center mb-0">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our Food Gallery
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Let’s&nbsp;See&nbsp;our&nbsp;Fast&nbsp;Food&nbsp;Category
          </h2>
          <div className="sec-line mt-3">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
      </div>
      <div className="gallery-area">
        <div className="gallery-shape-1">
          <img src="/assets/img/home-2/gallery-shape.png" alt="img" />
        </div>
        <div className="gallery-shape-2">
          <img src="/assets/img/home-2/gallery-shape2.png" alt="img" />
        </div>
        <div className="swiper galler-slider">
          <div className="swiper-wrapper gallery-titming">
            {images.map((image) => (
              <div className="swiper-slide" key={image}>
                <div className="gallery-block-one">
                  <img src={`/assets/img/home-2/${image}`} alt="img" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container">
        <div className="gallery-btn">
          <Link href="/gallery" className="theme-btn small-btn">
            View Our Gallery <i className="fa-light fa-arrow-up-right" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AboutDiscountBannerSection() {
  return (
    <section
      className="discount-banner-section-4 fix hero-ptb image-distortion p-relative z-index-1"
      style={{ backgroundImage: "url('/assets/img/home-4/banner-bg.jpg')" }}
    >
      <div className="bottom-shape">
        <img src="/assets/img/home-4/banner.png" alt="img" />
      </div>
      <div className="tomato-shape float-bob-x">
        <img src="/assets/img/home-4/tomato-2.png" alt="img" />
      </div>
      <div className="offer float-bob-y">
        <img src="/assets/img/home-4/offer.png" alt="img" />
      </div>
      <div className="left-shape float-bob-y">
        <img src="/assets/img/home-4/rice.png" alt="img" />
      </div>
      <div className="pizza-shape">
        <img src="/assets/img/home-4/pizza-5.png" alt="" />
      </div>
      <div className="container">
        <div className="row g-4 align-items-end">
          <div className="col-lg-6">
            <div className="discount-banner-content-4">
              <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                Delicious
              </h2>
              <p>
                Our culinary sanctuary, where every dish tells a story every bite
                is an adventure.
              </p>
              <div className="red-image">
                <img src="/assets/img/home-4/red-shape.png" alt="img" />
                <span>50% Discount Offer</span>
              </div>
              <Link href="/shop" className="theme-btn small-btn">
                Browse Offers <i className="fa-regular fa-arrow-up-right" />
              </Link>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="right-content">
              <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">Pizza</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutTestimonialCard() {
  return (
    <div className="testimonial-card-item">
      <div className="icon">
        <img src="/assets/img/home-3/icon/07.svg" alt="img" />
      </div>
      <div className="content-item">
        <div className="left-content">
          <h4>RATED 4.9/5</h4>
          <img src="/assets/img/home-3/google.png" alt="img" />
        </div>
        <div className="right-content">
          <h5>“Best In Town”</h5>
          <p>
            On the other hand denounce righteous indignation and dislike men who
            beguile and demoralize charms pleasure the moment.
          </p>
        </div>
      </div>
      <div className="info-item">
        <img src="/assets/img/home-3/icon/06.svg" alt="img" />
        <img src="/assets/img/home-3/client-1.png" alt="img" />
        <div className="content">
          <h6>Somilla D. Silva</h6>
          <span>Green Garden Owner</span>
        </div>
      </div>
    </div>
  );
}

export function AboutTestimonialsSection() {
  return (
    <section className="testimonial-section-3 section-padding fix">
      <div className="left-shape float-bob-y">
        <img src="/assets/img/home-3/burger.png" alt="img" />
      </div>
      <div className="right-shape float-bob-y">
        <img src="/assets/img/home-3/pizza.png" alt="img" />
      </div>
      <div className="container">
        <div className="testimonial-wrapper-3">
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="testimonial-content">
                <div className="section-title">
                  <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
                    Our Testimonials
                  </span>
                  <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                    Our Clients <br /> Testimonials
                  </h2>
                  <div className="sec-line mt-3 mb-4">
                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                  </div>
                </div>
                <div className="rating-box wow fadeInUp" data-wow-delay=".3s">
                  <div className="review-content">
                    <h2>4.6</h2>
                    <span>3223+ Reviews</span>
                  </div>
                  <div className="rating-content">
                    <h3>Average Rating</h3>
                    <div className="rating-image">
                      {Array.from({ length: 5 }, (_, index) => (
                        <img src="/assets/img/home-3/star.png" alt="img" key={index} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-8">
              <div className="testimonial-right-item">
                <div className="swiper testimonial-slider-3">
                  <div className="swiper-wrapper">
                    {testimonials.map((item) => (
                      <div className="swiper-slide" key={item}>
                        <AboutTestimonialCard />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="arrow-button">
                  <button className="array-prev" type="button" aria-label="Previous testimonial">
                    <i className="fa-solid fa-arrow-left-long" />
                  </button>
                  <button className="array-next" type="button" aria-label="Next testimonial">
                    <i className="fa-solid fa-arrow-right-long" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="brand-wrapper-3">
          <div className="swiper brand-slider-5">
            <div className="swiper-wrapper">
              {Array.from({ length: 6 }, (_, index) => `b-${index + 1}.png`).map(
                (brand) => (
                  <div className="swiper-slide" key={brand}>
                    <div className="brand-image text-center">
                      <img src={`/assets/img/home-3/${brand}`} alt="img" />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutNewsSection() {
  return (
    <section className="news-section-two fix section-padding bg-white">
      <div className="container">
        <div className="section-title text-center">
          <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">
            Our Blog &amp; News
          </span>
          <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
            Latest Our Insights &amp; News
          </h2>
          <div className="sec-line mt-3 mb-0">
            <img src="/assets/img/home-1/sec-line.png" alt="img" />
          </div>
        </div>
        <div className="row">
          {news.map(({ image, day, title, delay }) => (
            <div
              className="col-xl-4 col-lg-6 col-md-6 wow fadeInUp"
              data-wow-delay={delay}
              key={image}
            >
              <div className="news-box-items-two style-box-shadow">
                <div className="thumb">
                  <img src={`/assets/img/home-2/${image}`} alt="img" />
                  <div className="date-box">
                    <span>{day}</span>
                    <p>Sep</p>
                  </div>
                </div>
                <div className="content-box">
                  <div className="content">
                    <p>e-Learning</p>
                    <h3 className="title">
                      <Link href="/news-details">{title}</Link>
                    </h3>
                  </div>
                  <ul>
                    <li>
                      <img src="/assets/img/home-2/user.png" alt="" />
                      Roger J. Spaulding
                    </li>
                    <li>
                      <img src="/assets/img/home-2/comments.png" alt="" />
                      Comments(5)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

