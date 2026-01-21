'use client'

import { useState } from 'react'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const products = [
    {
      id: 1,
      name: 'Air Max 270',
      category: 'Men\'s Shoes',
      price: '$160',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop'
    },
    {
      id: 2,
      name: 'Air Force 1',
      category: 'Women\'s Shoes',
      price: '$110',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop'
    },
    {
      id: 3,
      name: 'React Infinity',
      category: 'Running Shoes',
      price: '$160',
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop'
    },
    {
      id: 4,
      name: 'Dri-FIT',
      category: 'Men\'s Shirt',
      price: '$35',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
    }
  ]

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fff' }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#fff',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #e5e5e5',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', cursor: 'pointer' }}>
          <svg height="40" width="60" viewBox="0 0 69 32" fill="currentColor">
            <path d="M68.56 4L18.4 25.36Q12.16 28 7.92 28T0 25.36l10.16-3.2q4.8-1.44 8.64-1.44t8.64 1.44L68.56 4z"></path>
          </svg>
        </div>

        <nav style={{ display: 'flex', gap: '30px', fontSize: '16px' }}>
          <a href="#" style={{ textDecoration: 'none', color: '#111', fontWeight: '500' }}>New & Featured</a>
          <a href="#" style={{ textDecoration: 'none', color: '#111', fontWeight: '500' }}>Men</a>
          <a href="#" style={{ textDecoration: 'none', color: '#111', fontWeight: '500' }}>Women</a>
          <a href="#" style={{ textDecoration: 'none', color: '#111', fontWeight: '500' }}>Kids</a>
          <a href="#" style={{ textDecoration: 'none', color: '#111', fontWeight: '500' }}>Sale</a>
        </nav>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search"
            style={{
              padding: '8px 40px 8px 12px',
              borderRadius: '20px',
              border: 'none',
              backgroundColor: '#f5f5f5',
              width: '180px'
            }}
          />
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1600&h=800&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '600px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#fff',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '72px', fontWeight: 'bold', margin: '0 0 20px 0' }}>
          JUST DO IT
        </h1>
        <p style={{ fontSize: '24px', margin: '0 0 40px 0', maxWidth: '600px' }}>
          Your journey starts here. Push your limits with the latest Nike gear.
        </p>
        <button style={{
          backgroundColor: '#000',
          color: '#fff',
          border: 'none',
          padding: '15px 40px',
          fontSize: '18px',
          borderRadius: '30px',
          cursor: 'pointer',
          fontWeight: '500'
        }}>
          Shop Now
        </button>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '80px 40px', backgroundColor: '#f5f5f5' }}>
        <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '40px', textAlign: 'center' }}>
          Featured Products
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {products.map(product => (
            <div key={product.id} style={{
              backgroundColor: '#fff',
              borderRadius: '8px',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'transform 0.3s',
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: '100%', height: '280px', objectFit: 'cover' }}
              />
              <div style={{ padding: '20px' }}>
                <div style={{ color: '#fa5400', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                  {product.category}
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 10px 0' }}>
                  {product.name}
                </h3>
                <div style={{ fontSize: '18px', fontWeight: '500' }}>
                  {product.price}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section style={{
        backgroundColor: '#000',
        color: '#fff',
        padding: '60px 40px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>
          MOVE THE WORLD
        </h2>
        <p style={{ fontSize: '18px', marginBottom: '30px', opacity: 0.9 }}>
          Join Nike Members for the best products, inspiration and stories in sport.
        </p>
        <button style={{
          backgroundColor: '#fff',
          color: '#000',
          border: 'none',
          padding: '12px 30px',
          fontSize: '16px',
          borderRadius: '30px',
          cursor: 'pointer',
          fontWeight: '500'
        }}>
          Join Us
        </button>
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#111',
        color: '#fff',
        padding: '60px 40px 30px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          maxWidth: '1400px',
          margin: '0 auto 40px'
        }}>
          <div>
            <h4 style={{ marginBottom: '15px', fontSize: '14px', fontWeight: 'bold' }}>FIND A STORE</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', opacity: 0.7 }}>
              <li style={{ marginBottom: '10px' }}>Become a Member</li>
              <li style={{ marginBottom: '10px' }}>Sign Up for Email</li>
              <li style={{ marginBottom: '10px' }}>Send Us Feedback</li>
              <li>Student Discounts</li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '15px', fontSize: '14px', fontWeight: 'bold' }}>GET HELP</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', opacity: 0.7 }}>
              <li style={{ marginBottom: '10px' }}>Order Status</li>
              <li style={{ marginBottom: '10px' }}>Delivery</li>
              <li style={{ marginBottom: '10px' }}>Returns</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '15px', fontSize: '14px', fontWeight: 'bold' }}>ABOUT NIKE</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '14px', opacity: 0.7 }}>
              <li style={{ marginBottom: '10px' }}>News</li>
              <li style={{ marginBottom: '10px' }}>Careers</li>
              <li style={{ marginBottom: '10px' }}>Investors</li>
              <li>Sustainability</li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #333',
          paddingTop: '20px',
          textAlign: 'center',
          fontSize: '12px',
          opacity: 0.7
        }}>
          © 2024 Nike, Inc. All Rights Reserved
        </div>
      </footer>
    </div>
  )
}
