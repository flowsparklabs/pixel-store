import React from 'react';
import { useCart } from '../context/CartContext'; // Hook එක ගන්න

const ProductCard = ({ product }) => {
    const { addToCart } = useCart(); // Function එක එළියට ගන්න

    return (
        <div className="card">
            <img
                src="https://placehold.co/600x400/1e293b/FFF"
                alt={product.title}
                style={{ width: '100%', borderRadius: '8px 8px 0 0' }}
            />
            <div style={{ padding: '1rem' }}>
                <span style={{ color: '#3b82f6', fontSize: '0.8rem', textTransform: 'uppercase' }}>{product.category}</span>
                <h3 style={{ margin: '0.5rem 0' }}>{product.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Rs. {product.price}</span>

                    {/* බොත්තම ඔබන තැන */}
                    <button
                        onClick={() => addToCart(product)}
                        className="btn-primary"
                        style={{ cursor: 'pointer' }}
                    >
                        Add to Cart +
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;