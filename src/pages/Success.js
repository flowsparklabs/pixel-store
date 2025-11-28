import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle, Download } from 'lucide-react';

const Success = () => {
    const location = useLocation();
    const { clearCart } = useCart();
    const { name, purchasedItems } = location.state || { name: 'Customer', purchasedItems: [] };

    useEffect(() => {
        clearCart();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="container" style={{ padding: '4rem 20px', textAlign: 'center', maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <CheckCircle size={64} color="#22c55e" style={{ marginBottom: '1rem' }} />
                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Payment Successful!</h1>
                <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>
                    Thank you {name}, here are your downloads:
                </p>
            </div>

            <div style={{ display: 'grid', gap: '1rem', marginBottom: '3rem' }}>
                {purchasedItems.map((item) => (
                    <div key={item.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: '#1e293b',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        border: '1px solid #334155'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
                            <div style={{ textAlign: 'left' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.title}</h3>
                                <span style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{item.category}</span>
                            </div>
                        </div>

                        <a href="#" style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: '#334155',
                            color: 'white',
                            textDecoration: 'none',
                            padding: '10px 20px',
                            borderRadius: '8px',
                            fontWeight: '500',
                            transition: 'background 0.2s'
                        }}>
                            <Download size={18} />
                            Download
                        </a>
                    </div>
                ))}
            </div>

            <Link to="/" className="shop-now-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
                Back to Shop
            </Link>
        </div>
    );
};

export default Success;
