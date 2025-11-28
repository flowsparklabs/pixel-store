import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cart } = useCart();

    return (
        <nav style={{
            position: 'fixed', top: 0, width: '100%',
            background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)',
            borderBottom: '1px solid #1e293b', padding: '1rem 2rem',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 50
        }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                PixelStore
            </h1>

            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
                <Link to="/shop" style={{ color: 'white', textDecoration: 'none' }}>Shop</Link>

                <Link to="/cart" style={{ position: 'relative', cursor: 'pointer' }}>
                    <ShoppingCart color="white" />
                    <span style={{
                        position: 'absolute', top: '-8px', right: '-8px',
                        background: '#3b82f6', color: 'white',
                        fontSize: '0.7rem', padding: '2px 6px', borderRadius: '50%'
                    }}>
                        {cart.length}
                    </span>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;