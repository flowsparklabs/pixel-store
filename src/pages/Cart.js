import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
                <Link to="/" className="shop-now-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Go Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 20px' }}>
            <h2 className="section-title">Shopping Cart</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="cart-items">
                    {cart.map((item) => (
                        <div key={item.id} style={{
                            display: 'flex', alignItems: 'center', gap: '1rem',
                            background: '#1e293b', padding: '1rem', borderRadius: '8px', marginBottom: '1rem'
                        }}>
                            <img src={item.image} alt={item.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                                <p style={{ color: '#60a5fa', fontWeight: 'bold' }}>${item.price}</p>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="cart-summary" style={{
                    background: '#1e293b', padding: '1.5rem', borderRadius: '12px', height: 'fit-content'
                }}>
                    <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid #334155', paddingBottom: '1rem' }}>Order Summary</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <Link to="/checkout" className="shop-now-btn" style={{ width: '100%', textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
