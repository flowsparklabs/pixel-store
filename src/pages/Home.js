import React from 'react';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data';

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="container">
                    <h1 className="hero-title">Premium Digital Assets</h1>
                    <p className="hero-subtitle">Elevate your creative projects with our curated collection.</p>
                    <button className="shop-now-btn">Shop Now</button>
                </div>
            </section>

            <section className="products-section container">
                <h2 className="section-title">Featured Products</h2>
                <div className="products-grid">
                    {PRODUCTS.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
