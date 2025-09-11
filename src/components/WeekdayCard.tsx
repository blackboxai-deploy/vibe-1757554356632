'use client'

interface WeekdayCardProps {
  day: string
  dayNumber: number
  onClick: (dayNumber: number) => void
}

export default function WeekdayCard({ day, dayNumber, onClick }: WeekdayCardProps) {
  return (
    <div
      onClick={() => onClick(dayNumber)}
      className="bg-green-50 border-2 border-green-500 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-green-600 hover:bg-green-100 transform hover:-translate-y-1 group"
    >
      <div className="text-center">
        {/* Day Number Circle */}
        <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold group-hover:bg-green-600 transition-colors duration-300">
          {dayNumber}
        </div>
        
        {/* Day Name */}
        <h3 className="text-lg font-semibold text-green-800 mb-2 group-hover:text-green-900 transition-colors duration-300">
          {day}
        </h3>
        
        {/* Subtitle */}
        <p className="text-green-600 text-sm group-hover:text-green-700 transition-colors duration-300">
          4 refeições planejadas
        </p>
        
        {/* Arrow indicator */}
        <div className="mt-4 flex justify-center">
          <div className="w-6 h-6 border-2 border-green-500 rounded-full flex items-center justify-center group-hover:border-green-600 transition-colors duration-300">
            <svg 
              className="w-3 h-3 text-green-500 group-hover:text-green-600 transition-colors duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}