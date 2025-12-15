'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface GlobalHeaderProps {
  className?: string;
  showNavigation?: boolean;
}

const GlobalHeader: React.FC<GlobalHeaderProps> = ({ 
  className = '', 
  showNavigation = false 
}) => {
  return (
    <header className={` sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <Image
              src="/images/logo38.svg"
              alt="Company Logo"
              width={120}
              height={40}
              className="h-10 w-auto transition-transform group-hover:scale-105"
              priority
            />
          </Link>
        </div>
        
        {/* Optional Navigation */}
        {showNavigation && (
          <nav className="border-t border-gray-200 py-2">
            <div className="flex justify-center space-x-8">
              <Link 
                href="/" 
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
              <Link 
                href="/apply" 
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Apply Now
              </Link>
              <Link 
                href="/about" 
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default GlobalHeader;
