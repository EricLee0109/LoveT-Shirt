'use client';

import { Search, ShoppingCart, User } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

function Navbar() {
    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Best seller', href: '/best-seller' },
        { label: 'Product', href: '/product' },
        { label: 'Contact us', href: '/contact' },
        { label: 'About us', href: '/about' },
    ];

    return (
        <nav className="bg-cream-100 border-b-2 border-primary-500">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className='relative h-16 w-16'>
                        <Image
                            src={'/assets/icons/logo-icon.png'}
                            alt="Logo"
                            fill
                            className='object-cover'
                        />
                    </div>

                    {/* Navigation Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-neutral-800 font-medium hover:text-primary-500 transition-colors duration-200"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Icons */}
                    <div className="flex items-center gap-6">
                        <button className="text-neutral-800 hover:text-primary-500 transition-colors duration-200">
                            <Search size={24} />
                        </button>
                        <button className="text-neutral-800 hover:text-primary-500 transition-colors duration-200">
                            <ShoppingCart size={24} />
                        </button>
                        <button className="text-neutral-800 hover:text-primary-500 transition-colors duration-200">
                            <User size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;