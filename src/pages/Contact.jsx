import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import './PrivacyPolicy.css';
import './Contact.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        type: 'general',
        university: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [submittedMessages, setSubmittedMessages] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('universe_contact_messages') || '[]');
        } catch {
            return [];
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const newMessage = {
            ...formData,
            id: Date.now(),
            submittedAt: new Date().toISOString()
        };

        const updated = [...submittedMessages, newMessage];
        setSubmittedMessages(updated);
        localStorage.setItem('universe_contact_messages', JSON.stringify(updated));

        setSubmitted(true);
        setFormData({
            name: '',
            email: '',
            type: 'general',
            university: '',
            message: ''
        });
    };

    return (
        <div className="legal-page">
            <div className="container container-md">
                <header className="legal-header">
                    <h1>Contact Us</h1>
                    <p className="legal-date">We'd love to hear from you</p>
                </header>

                <div className="contact-grid">
                    {/* Contact Form */}
                    <div className="legal-content contact-form-section">
                        {submitted ? (
                            <div className="submission-success">
                                <div className="success-icon"><Icon name="checkCircle" size={32} /></div>
                                <h2>Message Received!</h2>
                                <p>
                                    Thank you for reaching out. Since we're a static site demo,
                                    your message has been saved locally. In production, this would
                                    be sent to our team.
                                </p>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => setSubmitted(false)}
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData(f => ({ ...f, name: e.target.value }))}
                                        required
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData(f => ({ ...f, email: e.target.value }))}
                                        required
                                        placeholder="you@example.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="type">Inquiry Type</label>
                                    <select
                                        id="type"
                                        value={formData.type}
                                        onChange={(e) => setFormData(f => ({ ...f, type: e.target.value }))}
                                    >
                                        <option value="general">General Question</option>
                                        <option value="data-correction">Data Correction</option>
                                        <option value="add-university">Request University Addition</option>
                                        <option value="partnership">Partnership Inquiry</option>
                                        <option value="feedback">Feedback / Suggestion</option>
                                        <option value="privacy">Privacy / DPDP Request</option>
                                        <option value="bug">Report a Bug</option>
                                    </select>
                                </div>

                                {(formData.type === 'data-correction' || formData.type === 'add-university') && (
                                    <div className="form-group">
                                        <label htmlFor="university">University Name</label>
                                        <input
                                            type="text"
                                            id="university"
                                            value={formData.university}
                                            onChange={(e) => setFormData(f => ({ ...f, university: e.target.value }))}
                                            placeholder="Which university is this about?"
                                        />
                                    </div>
                                )}

                                <div className="form-group">
                                    <label htmlFor="message">Your Message</label>
                                    <textarea
                                        id="message"
                                        value={formData.message}
                                        onChange={(e) => setFormData(f => ({ ...f, message: e.target.value }))}
                                        required
                                        rows={5}
                                        placeholder="Tell us more..."
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary btn-lg w-full">
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Contact Info Sidebar */}
                    <aside className="contact-sidebar">
                        <div className="contact-card">
                            <h3><Icon name="document" size={18} /> Email Us</h3>
                            <p>For general inquiries:</p>
                            <a href="mailto:hello@universeindia.in">hello@universeindia.in</a>
                        </div>

                        <div className="contact-card">
                            <h3><Icon name="settings" size={18} /> Privacy Requests</h3>
                            <p>DPDP Act data requests:</p>
                            <a href="mailto:privacy@universeindia.in">privacy@universeindia.in</a>
                        </div>

                        <div className="contact-card">
                            <h3><Icon name="analytics" size={18} /> Data Corrections</h3>
                            <p>Help us maintain accuracy:</p>
                            <a href="mailto:data@universeindia.in">data@universeindia.in</a>
                        </div>

                        <div className="contact-card">
                            <h3><Icon name="clock" size={18} /> Response Time</h3>
                            <p>We typically respond within 2-3 business days for general inquiries and 24 hours for privacy requests.</p>
                        </div>
                    </aside>
                </div>

                <div className="legal-footer">
                    <Link to="/about" className="btn btn-secondary">← About Us</Link>
                    <Link to="/methodology" className="btn btn-ghost">Our Methodology →</Link>
                </div>
            </div>
        </div>
    );
}
