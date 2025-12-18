'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, Clock, Home, User } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const [user] = useState({
    name: 'Marie Dubois',
    role: 'RH Manager',
    avatar: 'MD'
  });

  const navItems = [
    { href: '/', label: 'Dashboard', icon: <Home size={20} /> },
    { href: '/gestion-conges', label: 'Congés', icon: <Calendar size={20} /> },
    { href: '/gestion-absences', label: 'Absences', icon: <Clock size={20} /> },
  ];

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">RH</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Portail RH</h1>
              <p className="text-xs text-gray-500">Gestion simplifiée</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition-all duration-300 ${
                  pathname === item.href
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Profil utilisateur */}
          <div className="flex items-center space-x-4">
            <div className="text-right hidden md:block">
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-sm text-gray-500">{user.role}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
              {user.avatar}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}