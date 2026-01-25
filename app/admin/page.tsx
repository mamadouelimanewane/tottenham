"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    // State for the room details
    const [price, setPrice] = useState(800);
    const [isAvailable, setIsAvailable] = useState(true);
    const [gallery, setGallery] = useState<string[]>([]);

    // Load from localStorage on mount
    useEffect(() => {
        const savedPrice = localStorage.getItem('room_price');
        const savedAvailability = localStorage.getItem('room_available');
        const savedGallery = localStorage.getItem('room_gallery');

        if (savedPrice) setPrice(Number(savedPrice));
        if (savedAvailability) setIsAvailable(savedAvailability === 'true');
        if (savedGallery) {
            try {
                setGallery(JSON.parse(savedGallery));
            } catch (e) {
                console.error("Failed to parse gallery", e);
            }
        }
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
        } else {
            alert('Incorrect password');
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            Array.from(files).forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64String = reader.result as string;
                    setGallery(prev => [...prev, base64String]);
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = (index: number) => {
        setGallery(prev => prev.filter((_, i) => i !== index));
    };

    const handleSave = () => {
        localStorage.setItem('room_price', price.toString());
        localStorage.setItem('room_available', isAvailable.toString());
        localStorage.setItem('room_gallery', JSON.stringify(gallery));
        alert('Changes saved successfully!');
    };

    if (!isAuthenticated) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5' }}>
                <form onSubmit={handleLogin} style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', width: '300px' }}>
                    <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Backoffice</h2>
                    <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
                    <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                        <Link href="/" style={{ fontSize: '0.8rem', color: '#666' }}>Back to site</Link>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1>Dashboard</h1>
                <button onClick={() => setIsAuthenticated(false)} style={{ padding: '0.5rem 1rem', border: '1px solid #ddd', background: 'white', borderRadius: '6px', cursor: 'pointer' }}>Logout</button>
            </div>

            <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', marginBottom: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>Management</h3>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Rent Price (£)</label>
                    <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(Number(e.target.value))}
                        style={{ padding: '0.8rem', borderRadius: '6px', border: '1px solid #ddd', width: '100%' }}
                    />
                </div>

                <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <label style={{ fontWeight: 500 }}>Availability:</label>
                    <button
                        onClick={() => setIsAvailable(!isAvailable)}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '20px',
                            border: 'none',
                            background: isAvailable ? '#27AE60' : '#E74C3C',
                            color: 'white',
                            fontWeight: 600,
                            cursor: 'pointer'
                        }}
                    >
                        {isAvailable ? 'Available' : 'Let'}
                    </button>
                </div>

                {/* Gallery Section */}
                <div style={{ marginBottom: '2rem', borderTop: '1px solid #eee', paddingTop: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 500 }}>Photo Gallery</label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                        {gallery.map((img, index) => (
                            <div key={index} style={{ position: 'relative', height: '100px', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                                <img src={img} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <button
                                    onClick={() => removeImage(index)}
                                    style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(231, 76, 60, 0.9)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <i className="fas fa-times" style={{ fontSize: '10px' }}></i>
                                </button>
                            </div>
                        ))}
                        <label style={{
                            height: '100px',
                            border: '2px dashed #ddd',
                            borderRadius: '8px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: '#666',
                            fontSize: '0.8rem',
                            transition: 'all 0.2s'
                        }}>
                            <i className="fas fa-plus" style={{ marginBottom: '5px' }}></i>
                            Upload
                            <input type="file" multiple accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                        </label>
                    </div>
                </div>

                <button onClick={handleSave} className="btn btn-primary" style={{ width: '100%' }}>Save All Changes</button>
            </div>

            <div style={{ background: '#F8F9FA', padding: '1.5rem', borderRadius: '12px' }}>
                <h4>Statistics (Demo)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>124</div>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>Views</div>
                    </div>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>8</div>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>WhatsApp</div>
                    </div>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 700 }}>2</div>
                        <div style={{ fontSize: '0.9rem', color: '#666' }}>Calls</div>
                    </div>
                </div>
            </div>
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <Link href="/" style={{ color: 'var(--primary)', fontWeight: 600 }}>← View live site</Link>
            </div>
        </div>
    );
}
