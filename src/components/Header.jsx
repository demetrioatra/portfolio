import { Menu, X } from 'lucide-react';
import React, { useState } from 'react'

const Header = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuItems = [
        {name: 'Education', href: '#education'},
        {name: 'Certificate', href: '#certificate'},
        {name: 'About Me', href: '#aboutme'},
        {name: 'Skills', href: '#skills'},
        {name: 'Projects', href: '#projects'}
    ];

    const scrollToSection = (href) => {
        setIsMenuOpen(false)
        document.querySelector(href)?.scrollIntoView({
            behavior: 'smooth'
        });
    }

    return (
        <header className='relative z-50 px-6 py-7'>
            <div className='max-w-7x1 mx-auto flex justify-between 
            items-center'>
                {/* Logo */}
                <div className='text-white text-3x1 font-black
                cursor-pointer'>
                    PORTFOLIO<span className='text-primary'>.</span>
                </div>
                {/* Navigation */}
                <nav className='hidden md:flex items-center gap-10'>
                    <ul className='flex gap-8'>
                        {menuItems.map((item) => {
                            <li key={item.name}>
                                <button
                                onClick={() => scrollToSection(item.href)}
                                className='text-gray-300
                                hover:text-white text-base font-medium
                                transition-colors
                                '>
                                {item.name}    
                                </button>
                            </li>
                        })}
                    </ul>
                    <button onClick={() => scrollToSection('#contact')}
                        className='bg-primary hover:bg-primary/90
                        text-white px-6 py-2.5 rounded-lg text-base font-semibold transition-null'>
                        Contact Me
                    </button>
                </nav>
                {/* Mobile Menu */}
                <button 
                    className='md:hidden text-white'
                    onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>
        </header>
    )
}

export default Header