import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../ui/Button';
import { toast } from 'react-hot-toast';

const Footer = () => {
    const [email, setEmail] = useState('');

    const handleNewsletterSignup = (e) => {
        e.preventDefault();
        if (email) {
            toast.success('Thanks for subscribing! Check your email for a welcome discount code.');
            setEmail('');
        }
    };

    return (
        <footer className="bg-navy text-white mt-16">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="text-xl font-heading font-bold mb-4">The Paper Bunny</h3>
                        <p className="text-sm text-gray-300 mb-4">
                            Thoughtful gifts and lifestyle essentials for every occasion.
                            Join our community and celebrate life's special moments.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="p-2 bg-white/10 rounded-button hover:bg-white/20 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white/10 rounded-button hover:bg-white/20 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-white/10 rounded-button hover:bg-white/20 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><Link to="/new" className="hover:text-white transition-colors">New Arrivals</Link></li>
                            <li><Link to="/bestsellers" className="hover:text-white transition-colors">Bestsellers</Link></li>
                            <li><Link to="/sale" className="hover:text-white transition-colors">Sale</Link></li>
                            <li><Link to="/gift-finder" className="hover:text-white transition-colors">Gift Finder</Link></li>
                            <li><Link to="/club-tpb" className="hover:text-white transition-colors">Club TPB</Link></li>
                            <li><Link to="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="font-heading font-semibold mb-4">Customer Service</h4>
                        <ul className="space-y-2 text-sm text-gray-300">
                            <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
                            <li><Link to="/returns" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
                            <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                            <li><Link to="/stores" className="hover:text-white transition-colors">Store Locations</Link></li>
                        </ul>
                        <div className="mt-4 space-y-1 text-sm text-gray-300">
                            <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span>+65 1234 5678</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>hello@thepaperbunny.sg</span>
                            </div>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="font-heading font-semibold mb-4">Stay Connected</h4>
                        <p className="text-sm text-gray-300 mb-4">
                            Subscribe for exclusive offers and updates. Get 10% off your first order!
                        </p>
                        <form onSubmit={handleNewsletterSignup} className="space-y-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2 rounded-button bg-white/10 border border-white/20 focus:outline-none focus:border-white text-white placeholder-gray-400"
                                required
                            />
                            <Button type="submit" variant="terracotta" size="md" className="w-full">
                                Subscribe
                            </Button>
                        </form>
                        <p className="text-xs text-gray-400 mt-2">
                            #TPBEVERYDAY - Share your moments with us!
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                    <p>© 2026 The Paper Bunny. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
