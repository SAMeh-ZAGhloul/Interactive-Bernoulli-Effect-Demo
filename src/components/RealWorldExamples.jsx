import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const RealWorldExamples = () => {
  const [activeExample, setActiveExample] = useState('airplane');

  const examples = {
    airplane: {
      title: 'Airplane Wings',
      description: 'How aircraft generate lift using Bernoulli\'s principle',
      explanation: 'Air flows faster over the curved upper surface of the wing, creating lower pressure above and higher pressure below, resulting in upward lift force.',
      applications: ['Commercial aviation', 'Military aircraft', 'Gliders', 'Helicopter rotors'],
      keyPoints: [
        'Curved upper surface increases air velocity',
        'Pressure difference creates lift force',
        'Angle of attack affects lift generation',
        'Critical for flight at all speeds'
      ]
    },
    carburetor: {
      title: 'Carburetor Function',
      description: 'How fuel is drawn into engine air intake',
      explanation: 'As air flows through the carburetor\'s venturi, its velocity increases and pressure decreases, creating suction that draws fuel from the fuel bowl into the airstream.',
      applications: ['Motorcycle engines', 'Small aircraft engines', 'Lawn mowers', 'Chainsaws'],
      keyPoints: [
        'Venturi creates low pressure zone',
        'Fuel is drawn by pressure difference',
        'Air-fuel mixture is controlled',
        'Essential for combustion engines'
      ]
    },
    baseball: {
      title: 'Baseball Curveball',
      description: 'How spinning balls curve through the air',
      explanation: 'A spinning baseball creates different air velocities on opposite sides. The Magnus effect, combined with Bernoulli\'s principle, causes the ball to curve toward the side with lower pressure.',
      applications: ['Baseball pitching', 'Soccer ball curves', 'Tennis topspin', 'Golf ball flight'],
      keyPoints: [
        'Spin creates velocity differences',
        'Magnus effect deflects the ball',
        'Pressure differences cause curve',
        'Used strategically in sports'
      ]
    },
    weather: {
      title: 'Weather Systems',
      description: 'How pressure differences drive weather patterns',
      explanation: 'Wind speed and atmospheric pressure are inversely related. Fast-moving air masses have lower pressure, creating weather systems like storms and pressure gradients that drive wind patterns.',
      applications: ['Storm formation', 'Wind patterns', 'Pressure systems', 'Weather forecasting'],
      keyPoints: [
        'High/low pressure systems',
        'Wind speed affects pressure',
        'Drives weather patterns',
        'Critical for meteorology'
      ]
    }
  };

  const ExampleCard = ({ example, isActive }) => (
    <div className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
      isActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
    }`} onClick={() => setActiveExample(example)}>
      <h3 className="font-semibold text-lg mb-2">{examples[example].title}</h3>
      <p className="text-sm text-muted-foreground">{examples[example].description}</p>
    </div>
  );

  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Real-World Applications</CardTitle>
        <p className="text-center text-muted-foreground">
          Discover how Bernoulli's principle works in everyday life and technology
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Example Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.keys(examples).map((key) => (
              <ExampleCard key={key} example={key} isActive={activeExample === key} />
            ))}
          </div>

          {/* Detailed View */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-blue-900 mb-2">
                  {examples[activeExample].title}
                </h2>
                <p className="text-lg text-blue-700">
                  {examples[activeExample].description}
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">How It Works</h3>
                <p className="text-gray-700 leading-relaxed">
                  {examples[activeExample].explanation}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">Key Points</h3>
                  <ul className="space-y-2">
                    {examples[activeExample].keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-3 text-gray-800">Applications</h3>
                  <div className="flex flex-wrap gap-2">
                    {examples[activeExample].applications.map((app, index) => (
                      <Badge key={index} variant="secondary" className="text-sm">
                        {app}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Representation */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">Bernoulli Effect Visualization</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-red-100 rounded-lg">
                    <div className="text-2xl mb-2">🔴</div>
                    <div className="font-semibold text-red-800">High Pressure</div>
                    <div className="text-sm text-red-600">Slower Flow</div>
                  </div>
                  <div className="p-4 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <div className="text-3xl">→</div>
                  </div>
                  <div className="p-4 bg-blue-100 rounded-lg">
                    <div className="text-2xl mb-2">🔵</div>
                    <div className="font-semibold text-blue-800">Low Pressure</div>
                    <div className="text-sm text-blue-600">Faster Flow</div>
                  </div>
                </div>
                <div className="text-center mt-4 text-sm text-gray-600">
                  This pressure difference is what makes {examples[activeExample].title.toLowerCase()} work!
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RealWorldExamples;

