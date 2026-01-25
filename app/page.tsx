"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
    const [price, setPrice] = useState(800);
    const [isAvailable, setIsAvailable] = useState(true);
    const [gallery, setGallery] = useState<string[]>([]);

    // Lightbox State
    const [selectedImg, setSelectedImg] = useState<number | null>(null);
    const [showTerms, setShowTerms] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        profession: '',
        moveInDate: '',
        stayLength: '',
        termsAccepted: false
    });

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

    const displayImages = gallery.length > 0 ? gallery : [
        "https://images.unsplash.com/photo-1617325247661-675ab4b64ae4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1522771753062-5a498b960255?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    ];

    const sendWhatsApp = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.termsAccepted) {
            alert("Please read and accept the Terms and Conditions to proceed.");
            return;
        }
        const text = `Hello Nene, I am interested in the room (£${price}).
I have read and accepted the Terms & Conditions.

My details:
- Profession: ${formData.profession}
- Target Move-in: ${formData.moveInDate}
- Length of Stay: ${formData.stayLength}`;

        window.open(`https://wa.me/447784165837?text=${encodeURIComponent(text)}`, '_blank');
    };

    return (
        <main>
            {/* Terms Modal */}
            <AnimatePresence>
                {showTerms && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowTerms(false)}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}
                    >
                        <motion.div
                            initial={{ y: 50, scale: 0.95 }}
                            animate={{ y: 0, scale: 1 }}
                            exit={{ y: 50, scale: 0.95 }}
                            onClick={(e) => e.stopPropagation()}
                            style={{ background: 'white', maxWidth: '750px', width: '100%', maxHeight: '85vh', borderRadius: '24px', padding: '2.5rem', overflowY: 'auto', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
                        >
                            <button
                                onClick={() => setShowTerms(false)}
                                style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', border: 'none', background: '#f5f5f5', width: '40px', height: '40px', borderRadius: '50%', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <i className="fas fa-times"></i>
                            </button>

                            <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--secondary)', paddingRight: '3rem' }}>Terms and Conditions</h2>

                            <div style={{ fontSize: '0.95rem', lineHeight: 1.7, color: '#444' }}>
                                <div style={{ background: '#FFF8E1', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
                                    <strong>Private Room Rental in Tottenham, London</strong>
                                </div>

                                <h3 style={{ fontSize: '1.1rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Welcome to Our Accommodation</h3>
                                <p>We offer <strong>private room rentals</strong> in a shared apartment. Our accommodation is designed for professionals, NHS staff, and responsible individuals seeking quality lodging in compliance with UK housing regulations.</p>

                                <h3 style={{ fontSize: '1.1rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Accommodation Details</h3>
                                <p>• <strong>What We Offer:</strong> Private rooms only (not entire property), short/medium/long term stays. Maximum occupancy: 2 guests total.</p>
                                <p>• <strong>What We Do NOT Offer:</strong> Entire apartment rental, group bookings, parties, or event spaces.</p>

                                <h3 style={{ fontSize: '1.1rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>House Rules (Mandatory)</h3>
                                <p>• <strong>Non-Smoking:</strong> Strictly prohibited in all indoor areas.</p>
                                <p>• <strong>No Parties:</strong> Gatherings or loud entertainment are strictly prohibited.</p>
                                <p>• <strong>Quiet Hours:</strong> Respect quiet hours from 10:00 PM to 8:00 AM.</p>
                                <p>• <strong>Occupancy:</strong> Only registered guests allowed. Unauthorized visitors prohibited.</p>

                                <h3 style={{ fontSize: '1.1rem', marginTop: '1.5rem', marginBottom: '0.5rem' }}>Legal Compliance</h3>
                                <p>This property operates in compliance with London Borough of Haringey local housing regulations and HMO standards where applicable. Violations may result in immediate termination without refund.</p>
                            </div>

                            <button
                                onClick={() => { setFormData({ ...formData, termsAccepted: true }); setShowTerms(false); }}
                                className="btn btn-primary"
                                style={{ width: '100%', marginTop: '2.5rem', padding: '1.2rem' }}
                            >
                                I Have Read and Accept These Terms
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <header style={{ position: 'fixed', width: '100%', top: 0, zIndex: 100, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                <div className="container" style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary)' }}>
                        TottenhamLiving<span style={{ color: 'var(--primary)' }}>.</span>
                    </div>
                    <nav className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
                        <Link href="#home">Home</Link>
                        <Link href="#rooms">Rooms</Link>
                        <Link href="#location">Location</Link>
                    </nav>
                    <a href="#contact" className="btn btn-primary">Book Now</a>
                </div>
            </header>

            {/* Hero */}
            <section id="home" style={{ paddingTop: '140px', paddingBottom: '80px', background: 'linear-gradient(115deg, #FFF8E1 0%, #FFFFFF 100%)' }}>
                <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '4rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '300px' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                            <span style={{ background: 'rgba(245, 166, 35, 0.1)', color: 'var(--primary-dark)', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 600 }}>N17 0TL</span>
                            <span style={{ background: isAvailable ? 'rgba(39, 174, 96, 0.1)' : 'rgba(231, 76, 60, 0.1)', color: isAvailable ? 'var(--success)' : '#E74C3C', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 600 }}>
                                {isAvailable ? 'All Bills Included' : 'Currently Let'}
                            </span>
                        </div>
                        <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '1.5rem', color: 'var(--secondary)' }}>
                            Premium Rooms in <br />Northumberland Park.
                        </h1>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-light)', marginBottom: '2rem', maxWidth: '500px' }}>
                            Experience modern living in a spacious family apartment. Perfectly located just 35 mins from Central London.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="#contact" className="btn btn-primary">Enquire Now</a>
                            <a href="#rooms" className="btn btn-secondary" style={{ background: 'white', color: 'var(--secondary)', border: '1px solid #ddd', display: 'flex', alignItems: 'center', padding: '0.6rem 1.2rem' }}>
                                <span style={{ background: '#27AE60', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '10px' }}>
                                    <i className="fas fa-camera" style={{ fontSize: '0.9rem' }}></i>
                                </span>
                                View Photos
                            </a>
                        </div>
                    </div>
                    <div style={{ flex: 1, position: 'relative', width: '100%' }}>
                        <img src={displayImages[0]} alt="Main Room" className="hero-image" loading="eager" />
                    </div>
                </div>
            </section>

            {/* Points of Interest */}
            <section style={{ padding: '60px 0', borderTop: '1px solid #eee' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}><i className="fas fa-hospital-user"></i></div>
                            <h4 style={{ fontSize: '1.1rem' }}>North Middlesex Hospital</h4>
                            <p style={{ color: '#888', fontSize: '0.9rem' }}>4 min walk (0.4mi)</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}><i className="fas fa-futbol"></i></div>
                            <h4 style={{ fontSize: '1.1rem' }}>Tottenham Stadium</h4>
                            <p style={{ color: '#888', fontSize: '0.9rem' }}>Short walk away</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}><i className="fas fa-city"></i></div>
                            <h4 style={{ fontSize: '1.1rem' }}>Central London</h4>
                            <p style={{ color: '#888', fontSize: '0.9rem' }}>35 mins via train</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'var(--primary)' }}><i className="fas fa-shopping-cart"></i></div>
                            <h4 style={{ fontSize: '1.1rem' }}>Supermarkets</h4>
                            <p style={{ color: '#888', fontSize: '0.9rem' }}>5 min walk</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '80px 0', background: 'var(--surface-alt)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                        <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                            <i className="fas fa-pound-sign" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}></i>
                            <h3>All Included</h3>
                            <p style={{ marginTop: '0.5rem', color: 'var(--text-light)' }}>Simple rent for £{price}/month. No hidden fees.</p>
                        </div>
                        <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                            <i className="fas fa-wifi" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}></i>
                            <h3>Fast Wifi</h3>
                            <p style={{ marginTop: '0.5rem', color: 'var(--text-light)' }}>Ideal for remote work and streaming.</p>
                        </div>
                        <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                            <i className="fas fa-train" style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}></i>
                            <h3>Transport</h3>
                            <p style={{ marginTop: '0.5rem', color: 'var(--text-light)' }}>Northumberland Park Station just 0.6mi away.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery with Lightbox */}
            <section id="rooms" style={{ padding: '80px 0' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>The Space</h2>
                    <div className="gallery-grid">
                        {displayImages.map((img, index) => (
                            <motion.img
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                key={index}
                                src={img}
                                loading="lazy"
                                onClick={() => setSelectedImg(index)}
                                className="gallery-item"
                                alt={`Room ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImg !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
                    >
                        <button
                            onClick={(e) => { e.stopPropagation(); setSelectedImg(null); }}
                            style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'none', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer', zIndex: 1001 }}
                        >
                            <i className="fas fa-times"></i>
                        </button>

                        <motion.img
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            src={displayImages[selectedImg]}
                            style={{ maxWidth: '95%', maxHeight: '85%', borderRadius: '12px', boxShadow: '0 0 50px rgba(0,0,0,0.5)', objectFit: 'contain' }}
                            onClick={(e) => e.stopPropagation()}
                        />

                        {/* Arrows */}
                        <div style={{ position: 'absolute', width: '100%', display: 'flex', justifyContent: 'space-between', padding: '0 1rem' }}>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedImg(selectedImg > 0 ? selectedImg - 1 : displayImages.length - 1);
                                }}
                                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '44px', height: '44px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <i className="fas fa-chevron-left"></i>
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedImg(selectedImg < displayImages.length - 1 ? selectedImg + 1 : 0);
                                }}
                                style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', width: '44px', height: '44px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                <i className="fas fa-chevron-right"></i>
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Pricing */}
            <section style={{ padding: '80px 0', background: 'var(--secondary)', color: 'white' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
                    <div>
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)' }}>£{price} <span style={{ fontSize: '1.5rem', color: 'white' }}>/ month</span></h2>
                        <p style={{ opacity: 0.8 }}>Bills included (Electricity, Water, Wifi, Council Tax)</p>
                    </div>
                    <div>
                        <ul style={{ listStyle: 'none', fontSize: '1.1rem' }}>
                            <li style={{ marginBottom: '0.5rem' }}><i className="fas fa-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> No agency fees</li>
                            <li style={{ marginBottom: '0.5rem' }}><i className="fas fa-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> Weekly cleaning</li>
                            <li><i className="fas fa-check" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> {isAvailable ? 'Available immediately' : 'Available soon'}</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Location */}
            <section id="location" style={{ padding: '80px 0' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '2rem' }}>Location</h2>
                    <div style={{ width: '100%', height: '400px', background: '#eee', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2478.4354236319163!2d-0.05581908422673295!3d51.60625397965158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761e9aa84da6ed%3A0x2a1e7bce8e37895!2sNorthumberland%20Park!5e0!3m2!1sen!2suk!4v1625667364402!5m2!1sen!2suk"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy">
                        </iframe>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact" style={{ padding: '100px 0', background: '#fcfcfc' }}>
                <div className="container">
                    <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Arrange a Viewing</h2>
                        <p style={{ marginBottom: '3rem', color: 'var(--text-light)' }}>Please fill out these quick details to help us prioritize your enquiry.</p>

                        <form onSubmit={sendWhatsApp} style={{ display: 'grid', gap: '1.5rem', textAlign: 'left', background: 'white', padding: '2.5rem', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Your Occupation</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g. Nurse, Engineer, Teacher"
                                    value={formData.profession}
                                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                                    style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid #ddd' }}
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Proposed Move-in</label>
                                    <input
                                        required
                                        type="date"
                                        value={formData.moveInDate}
                                        onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                                        style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid #ddd' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Stay Length</label>
                                    <select
                                        required
                                        value={formData.stayLength}
                                        onChange={(e) => setFormData({ ...formData, stayLength: e.target.value })}
                                        style={{ width: '100%', padding: '1rem', borderRadius: '10px', border: '1px solid #ddd' }}
                                    >
                                        <option value="">Select...</option>
                                        <option value="6 months">6 Months</option>
                                        <option value="12 months">12 Months+</option>
                                        <option value="Short term">Short term</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ margin: '0.5rem 0', padding: '1rem', background: '#f8f9fa', borderRadius: '12px', border: '1px solid #eee' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', fontSize: '0.9rem' }}>
                                    <input
                                        type="checkbox"
                                        required
                                        checked={formData.termsAccepted}
                                        onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                                        style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }}
                                    />
                                    <span>
                                        I agree to the <button type="button" onClick={() => setShowTerms(true)} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 600, padding: 0, cursor: 'pointer', textDecoration: 'underline' }}>Terms and Conditions</button>
                                    </span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{
                                    padding: '1.2rem',
                                    fontSize: '1.1rem',
                                    background: formData.termsAccepted ? '#25D366' : '#ccc',
                                    color: 'white',
                                    cursor: formData.termsAccepted ? 'pointer' : 'not-allowed'
                                }}
                                disabled={!formData.termsAccepted}
                            >
                                <i className="fab fa-whatsapp" style={{ marginRight: '10px' }}></i> Send Request on WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <footer style={{ background: '#111', color: 'white', padding: '4rem 0', textAlign: 'center' }}>
                <div className="container">
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '1.5rem' }}>
                        TottenhamLiving<span style={{ color: 'var(--primary)' }}>.</span>
                    </div>
                    <p style={{ opacity: 0.6 }}>&copy; 2024 Tottenham Living. All rights reserved.</p>
                </div>
            </footer>
        </main>
    );
}
