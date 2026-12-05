"use client";

import Link from "next/link";
import { useState } from "react";

export default function Index4FoodCategories() {
  const [activeTab, setActiveTab] = useState("Burger");
  return (
    <>
<section className="food-category-section-4 section-padding fix">
                        <div className="container">
                            <div className="section-title text-center">
                                <span className="sub-title tz-sub-tilte tz-sub-anim tx-subTitle">Food Category</span>
                                <h2 className="tx-title sec_title  tz-itm-title tz-itm-anim">
                                    Our Delicious Fast Foods
                                </h2>
                                <div className="sec-line mt-3 mb-4">
                                    <img src="/assets/img/home-1/sec-line.png" alt="img" />
                                </div>
                                <p>
                                    Get your orders delivered quickly with reliable shipping partners and real-time <br /> order tracking. Easy and transparent returns with clear policies.
                                </p>
                                <ul className="nav">
                                <li className="nav-item wow fadeInUp" data-wow-delay=".2s">
                                    <a href="#Burger" onClick={(event) => { event.preventDefault(); setActiveTab("Burger"); }} className={`nav-link ${activeTab === "Burger" ? "active" : ""}`}>
                                        Beef Burger
                                    </a>
                                </li>
                                <li className="nav-item wow fadeInUp" data-wow-delay=".4s">
                                    <a href="#Pizza" onClick={(event) => { event.preventDefault(); setActiveTab("Pizza"); }} className={`nav-link ${activeTab === "Pizza" ? "active" : ""}`}>
                                        Chicken Pizza
                                    </a>
                                </li>
                                <li className="nav-item wow fadeInUp" data-wow-delay=".6s">
                                    <a href="#Fresh" onClick={(event) => { event.preventDefault(); setActiveTab("Fresh"); }} className={`nav-link ${activeTab === "Fresh" ? "active" : ""}`}>
                                       Fresh Pasta
                                    </a>
                                </li>
                                 <li className="nav-item wow fadeInUp" data-wow-delay=".6s">
                                    <a href="#Sushi" onClick={(event) => { event.preventDefault(); setActiveTab("Sushi"); }} className={`nav-link ${activeTab === "Sushi" ? "active" : ""}`}>
                                       Hot Sushi
                                    </a>
                                </li>
                                 <li className="nav-item wow fadeInUp" data-wow-delay=".6s">
                                    <a href="#Juice" onClick={(event) => { event.preventDefault(); setActiveTab("Juice"); }} className={`nav-link ${activeTab === "Juice" ? "active" : ""}`}>
                                       Drink & Juice
                                    </a>
                                </li>
                               </ul>
                            </div>
                            <div className="tab-content">
                                <div id="Burger" className={`tab-pane fade ${activeTab === "Burger" ? "show active" : ""}`}>
                                    <div className="row">
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-7.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Classic Beef Hotdog</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$12.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-8.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Onion Rings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$06.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-9.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Cheesy Beef Nachos</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$25.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".8s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-10.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Chicken Burger</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$13.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-11.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Double Cheese Pizza</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$15.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-12.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Pepperoni Calzone</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-13.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Spicy Beef Burrito</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$07.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".8s">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-14.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">BBQ Chicken Wings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div id="Pizza" className={`tab-pane fade ${activeTab === "Pizza" ? "show active" : ""}`}>
                                    <div className="row">
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-7.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Classic Beef Hotdog</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$12.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-8.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Onion Rings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$06.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-9.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Cheesy Beef Nachos</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$25.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-10.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Chicken Burger</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$13.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-11.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Double Cheese Pizza</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$15.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-12.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Pepperoni Calzone</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-13.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Spicy Beef Burrito</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$07.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-14.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">BBQ Chicken Wings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div id="Fresh" className={`tab-pane fade ${activeTab === "Fresh" ? "show active" : ""}`}>
                                    <div className="row">
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-7.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Classic Beef Hotdog</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$12.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-8.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Onion Rings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$06.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-9.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Cheesy Beef Nachos</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$25.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-10.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Chicken Burger</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$13.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-11.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Double Cheese Pizza</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$15.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-12.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Pepperoni Calzone</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-13.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Spicy Beef Burrito</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$07.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-14.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">BBQ Chicken Wings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div id="Sushi" className={`tab-pane fade ${activeTab === "Sushi" ? "show active" : ""}`}>
                                    <div className="row">
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-7.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Classic Beef Hotdog</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$12.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-8.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Onion Rings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$06.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-9.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Cheesy Beef Nachos</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$25.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-10.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Chicken Burger</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$13.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-11.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Double Cheese Pizza</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$15.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-12.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Pepperoni Calzone</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-13.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Spicy Beef Burrito</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$07.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-14.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">BBQ Chicken Wings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div id="Juice" className={`tab-pane fade ${activeTab === "Juice" ? "show active" : ""}`}>
                                    <div className="row">
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-7.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Classic Beef Hotdog</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$12.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-8.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Onion Rings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$06.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-9.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Cheesy Beef Nachos</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$25.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-10.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Crispy Chicken Burger</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$13.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-11.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Double Cheese Pizza</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$15.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-12.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Pepperoni Calzone</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-13.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">Spicy Beef Burrito</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$07.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
                                            <div className="food-category-items-4">
                                                <div className="shape">
                                                    <svg width="292" height="162" viewBox="0 0 292 162" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M0 20C0 8.95431 8.95431 0 20 0H272C283.046 0 292 8.9543 292 20V95.3843C292 101.5 289.23 107.256 284.227 110.772C263.695 125.2 205.494 162 146 162C86.5063 162 28.3054 125.2 7.77321 110.772C2.76957 107.256 0 101.5 0 95.3843V20Z" fill="#F4F1EA"></path>
                                                    </svg>
                                                </div>
                                                <div className="icon">
                                                    <Link href="/shop"><i className="fa-solid fa-plus"></i></Link>
                                                    <div className="frame">
                                                        <img src="/assets/img/home-4/frame.png" alt="img" />
                                                    </div>
                                                </div>
                                                <div className="thumb">
                                                    <img src="/assets/img/home-4/food-14.png" alt="img" />
                                                </div>
                                                <div className="content">
                                                    <div className="star">
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-etch fa-solid fa-star"></i>
                                                        <i className="fa-light fa-star"></i>
                                                    </div>
                                                    <h3 className="title">
                                                        <Link href="/shop-details">BBQ Chicken Wings</Link>
                                                    </h3>
                                                    <p>
                                                        Enjoy freshly prepared meals and signature flavors at KhalilBiriyani.
                                                    </p>
                                                    <div className="pricing-item">
                                                        <div className="form-clt">
                                                            <div className="form">
                                                                <select className="single-select w-100">
                                                                    <option>Large</option>
                                                                    <option>Medium</option>
                                                                    <option>Small</option>
                                                                </select>
                                                            </div>
                                                        </div>
                                                        <span className="price">$09.99</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
    </>
  );
}
