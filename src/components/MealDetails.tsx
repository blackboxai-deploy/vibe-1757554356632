'use client'

import { DayMeals, Recipe } from '@/lib/meals-data'

interface MealDetailsProps {
  dayMeals: DayMeals
  onBack: () => void
}

interface MealSectionProps {
  title: string
  recipe: Recipe
  icon: string
}

function MealSection({ title, recipe, icon }: MealSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-md border border-green-200 overflow-hidden mb-6">
      {/* Meal Header */}
      <div className="bg-green-500 text-white p-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{icon}</div>
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-green-100 text-sm">{recipe.calories} calorias</p>
          </div>
        </div>
      </div>

      {/* Recipe Image */}
      <div className="relative h-48 bg-gray-100">
        <img 
          src={recipe.image} 
          alt={recipe.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE3NSAxMjVIMjI1TDIwMCAxNTBaIiBmaWxsPSIjOUNBM0FGIi8+CjxwYXRoIGQ9Ik0yMDAgMTUwTDE3NSAxNzVIMjI1TDIwMCAxNTBaIiBmaWxsPSIjOUNBM0FGIi8+CjwvYW5nPg==';
          }}
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 flex items-end">
          <div className="p-4 text-white">
            <h4 className="text-xl font-bold drop-shadow-lg">{recipe.name}</h4>
          </div>
        </div>
      </div>

      {/* Recipe Content */}
      <div className="p-6">
        {/* Ingredients */}
        <div className="mb-6">
          <h5 className="text-green-700 font-semibold mb-3 flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Ingredientes
          </h5>
          <ul className="space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="text-gray-700 flex items-start">
                <span className="text-green-500 mr-2 mt-1">•</span>
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Preparation */}
        <div>
          <h5 className="text-green-700 font-semibold mb-3 flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            Modo de Preparo
          </h5>
          <ol className="space-y-3">
            {recipe.preparation.map((step, index) => (
              <li key={index} className="text-gray-700 flex items-start">
                <span className="bg-green-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 font-medium flex-shrink-0">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default function MealDetails({ dayMeals, onBack }: MealDetailsProps) {
  const meals = [
    { title: 'Café da Manhã', recipe: dayMeals.breakfast, icon: '☕' },
    { title: 'Almoço', recipe: dayMeals.lunch, icon: '🍽️' },
    { title: 'Café da Tarde', recipe: dayMeals.snack, icon: '🧁' },
    { title: 'Janta', recipe: dayMeals.dinner, icon: '🌙' }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-green-500 text-white p-4 sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between">
          <button 
            onClick={onBack}
            className="flex items-center space-x-2 hover:bg-green-600 px-3 py-2 rounded-lg transition-colors duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Voltar</span>
          </button>
          
          <h1 className="text-xl font-bold text-center flex-1">{dayMeals.day}</h1>
          
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Day Summary */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-green-800 mb-2">
            Plano de Refeições - {dayMeals.day}
          </h2>
          <p className="text-gray-600">
            Receitas cetogênicas balanceadas para o seu dia
          </p>
        </div>

        {/* Meals */}
        <div className="space-y-6">
          {meals.map((meal, index) => (
            <MealSection 
              key={index}
              title={meal.title}
              recipe={meal.recipe}
              icon={meal.icon}
            />
          ))}
        </div>

        {/* Total Calories */}
        <div className="mt-8 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <h3 className="text-lg font-semibold text-green-800 mb-2">
            Total do Dia
          </h3>
          <p className="text-2xl font-bold text-green-600">
            {dayMeals.breakfast.calories + dayMeals.lunch.calories + dayMeals.snack.calories + dayMeals.dinner.calories} calorias
          </p>
          <p className="text-green-700 text-sm mt-1">
            Distribuídas em 4 refeições balanceadas
          </p>
        </div>
      </div>
    </div>
  )
}