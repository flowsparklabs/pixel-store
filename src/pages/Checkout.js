import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cartTotal, cart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });
    const [isProcessing, setIsProcessing] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment delay
        setTimeout(() => {
            setIsProcessing(false);
            navigate('/success', {
                state: {
                    name: formData.name,
                    purchasedItems: cart
                }
            });
        }, 2000);
    };

    return (
        <div className="container" style={{ padding: '4rem 20px', maxWidth: '600px' }}>
            <h2 className="section-title">Checkout</h2>

            <div style={{ background: '#1e293b', padding: '2rem', borderRadius: '12px' }}>
                <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #334155' }}>
                    <h3 style={{ marginBottom: '0.5rem' }}>Order Summary</h3>
                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#60a5fa' }}>
                        Total: ${cartTotal.toFixed(2)}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #334155',
                                background: '#0f172a',
                                color: 'white',
                                fontSize: '1rem'
                            }}
                            placeholder="John Doe"
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#94a3b8' }}>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid #334155',
                                background: '#0f172a',
                                color: 'white',
                                fontSize: '1rem'
                            }}
                            placeholder="john@example.com"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isProcessing}
                        className="shop-now-btn"
                        style={{ width: '100%', opacity: isProcessing ? 0.7 : 1 }}
                    >
                        {isProcessing ? 'Processing...' : 'Pay Now'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
