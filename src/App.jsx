import React from 'react'
import VenturiTube from './components/VenturiTube'
import AirfoilDemo from './components/AirfoilDemo'
import BernoulliEquation from './components/BernoulliEquation'
import RealWorldExamples from './components/RealWorldExamples'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Interactive Bernoulli Effect Demo
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore how fluid velocity and pressure are related through interactive simulations 
              and real-world examples of Bernoulli's principle in action.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Introduction */}
        <section className="text-center">
          <div className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              What is Bernoulli's Principle?
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Bernoulli's principle states that as the speed of a fluid increases, 
              its pressure decreases. This fundamental principle of fluid dynamics 
              explains many phenomena we observe in nature and technology, from 
              airplane flight to weather patterns.
            </p>
          </div>
        </section>

        {/* Venturi Tube Simulation */}
        <section>
          <VenturiTube />
        </section>

        {/* Airfoil Demonstration */}
        <section>
          <AirfoilDemo />
        </section>

        {/* Interactive Equation */}
        <section>
          <BernoulliEquation />
        </section>

        {/* Real World Examples */}
        <section>
          <RealWorldExamples />
        </section>

        {/* Summary */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Key Takeaways</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Energy Conservation</h3>
                <p className="text-blue-100">
                  Total energy in a fluid system remains constant along a streamline
                </p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Inverse Relationship</h3>
                <p className="text-blue-100">
                  Higher velocity means lower pressure, and vice versa
                </p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-2">Real Applications</h3>
                <p className="text-blue-100">
                  From airplane wings to weather systems, Bernoulli's principle is everywhere
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-300">
            Interactive Bernoulli Effect Demo - Explore the fascinating world of fluid dynamics
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
