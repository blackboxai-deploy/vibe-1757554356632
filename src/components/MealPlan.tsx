'use client'

import { useState } from 'react'
import HamburgerMenu from './HamburgerMenu'
import WeekdayCard from './WeekdayCard'
import MealDetails from './MealDetails'
import { getAllDays, getDayMeals } from '@/lib/meals-data'

type ViewMode = 'home' | 'meals'

export default function MealPlan() {
  const [currentView, setCurrentView] = useState<ViewMode>('home')
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  
  const allDays = getAllDays()

  const handleNavigate = (page: string) => {
    if (page === 'home') {
      setCurrentView('home')
      setSelectedDay(null)
    }
  }

  const handleDayClick = (dayNumber: number) => {
    setSelectedDay(dayNumber)
    setCurrentView('meals')
  }

  const handleBackToHome = () => {
    setCurrentView('home')
    setSelectedDay(null)
  }

  // Get selected day meals
  const selectedDayMeals = selectedDay ? getDayMeals(selectedDay) : null

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-green-500 text-white p-4 shadow-lg sticky top-0 z-20">
        <div className="container mx-auto flex items-center justify-between">
          {/* Hamburger Menu */}
          <div className="flex items-center">
            <HamburgerMenu onNavigate={handleNavigate} />
          </div>

          {/* Logo */}
          <h1 className="text-2xl font-bold text-center flex-1">
            MaiSaúde
          </h1>

          {/* Right spacer */}
          <div className="w-8"></div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentView === 'home' && (
          <div className="container mx-auto px-4 py-8 max-w-6xl">
            {/* Welcome Section */}
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-green-800 mb-4">
                Seu Plano de Refeições Cetogênicas
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Descubra receitas deliciosas e saudáveis para cada dia da semana. 
                Clique em um dia para ver suas refeições completas com ingredientes e modo de preparo.
              </p>
            </div>

            {/* Week Days Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {allDays.map((day) => (
                <WeekdayCard
                  key={day.dayNumber}
                  day={day.day}
                  dayNumber={day.dayNumber}
                  onClick={handleDayClick}
                />
              ))}
            </div>

            {/* Features Section */}
            <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
              <h3 className="text-2xl font-bold text-green-800 text-center mb-8">
                Por que escolher nosso plano?
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🥗</span>
                  </div>
                  <h4 className="font-semibold text-green-800 mb-2">Receitas Balanceadas</h4>
                  <p className="text-gray-600 text-sm">
                    Todas as receitas seguem rigorosamente os princípios da dieta cetogênica
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">📱</span>
                  </div>
                  <h4 className="font-semibold text-green-800 mb-2">Fácil de Seguir</h4>
                  <p className="text-gray-600 text-sm">
                    Interface simples e intuitiva, acessível de qualquer dispositivo
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <h4 className="font-semibold text-green-800 mb-2">Resultados Rápidos</h4>
                  <p className="text-gray-600 text-sm">
                    Plano semanal completo com cálculo preciso de calorias
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">
                Pronto para começar sua jornada cetogênica?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => handleDayClick(1)}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-xl transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Começar com Segunda-feira
                </button>
                <a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-50 text-green-600 font-semibold py-3 px-8 rounded-xl border-2 border-green-500 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}

        {currentView === 'meals' && selectedDayMeals && (
          <MealDetails 
            dayMeals={selectedDayMeals} 
            onBack={handleBackToHome} 
          />
        )}
      </main>

      {/* Footer */}
      {currentView === 'home' && (
        <footer className="bg-gray-50 border-t border-gray-200 py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-600 mb-2">
              <strong>MaiSaúde</strong> - Seu parceiro na jornada para uma vida mais saudável
            </p>
            <p className="text-gray-500 text-sm">
              Plano de refeições cetogênicas desenvolvido com carinho para você
            </p>
          </div>
        </footer>
      )}
    </div>
  )
}