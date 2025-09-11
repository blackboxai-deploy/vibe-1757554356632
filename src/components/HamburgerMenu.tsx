'use client'

import { useState } from 'react'

interface HamburgerMenuProps {
  onNavigate: (page: string) => void
}

export default function HamburgerMenu({ onNavigate }: HamburgerMenuProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleNavigation = (page: string, url?: string) => {
    if (url) {
      window.open(url, '_blank')
    } else {
      onNavigate(page)
    }
    setIsOpen(false)
  }

  return (
    <>
      {/* Menu Button */}
      <button
        onClick={toggleMenu}
        className="relative z-50 w-8 h-8 flex flex-col justify-center items-center space-y-1 group"
        aria-label="Menu"
      >
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isOpen ? 'rotate-45 translate-y-1.5' : ''
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isOpen ? 'opacity-0' : ''
          }`}
        />
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
            isOpen ? '-rotate-45 -translate-y-1.5' : ''
          }`}
        />
      </button>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Menu Header */}
        <div className="bg-emerald-500 p-6 text-white">
          <h2 className="text-xl font-semibold">MaiSaúde</h2>
          <p className="text-emerald-100 text-sm mt-1">Menu de Navegação</p>
        </div>

        {/* Menu Items */}
        <nav className="py-6">
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => handleNavigation('home')}
                className="w-full text-left px-6 py-4 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200 border-l-4 border-transparent hover:border-emerald-500"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                  </div>
                  <span className="font-medium">Página Inicial</span>
                </div>
              </button>
            </li>

            <li>
              <button
                onClick={() => handleNavigation('instagram', 'https://www.instagram.com/maisaude')}
                className="w-full text-left px-6 py-4 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200 border-l-4 border-transparent hover:border-emerald-500"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div className="w-4 h-4 bg-pink-500 rounded"></div>
                  </div>
                  <span className="font-medium">Nosso Instagram</span>
                </div>
              </button>
            </li>

            <li>
              <button
                onClick={() => handleNavigation('whatsapp', 'https://wa.me/5511999999999')}
                className="w-full text-left px-6 py-4 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200 border-l-4 border-transparent hover:border-emerald-500"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                  </div>
                  <span className="font-medium">Nosso WhatsApp</span>
                </div>
              </button>
            </li>

            <li>
              <button
                onClick={() => handleNavigation('website', 'https://maisaude.com.br')}
                className="w-full text-left px-6 py-4 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200 border-l-4 border-transparent hover:border-emerald-500"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  </div>
                  <span className="font-medium">Nosso Site</span>
                </div>
              </button>
            </li>
          </ul>
        </nav>

        {/* Menu Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            MaiSaúde © 2024
            <br />
            Plano de Refeições Cetogênicas
          </p>
        </div>
      </div>
    </>
  )
}