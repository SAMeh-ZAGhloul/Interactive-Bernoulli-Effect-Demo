import React, { useState, useEffect } from 'react';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const BernoulliEquation = () => {
  const [pressure1, setPressure1] = useState([101325]); // Pa
  const [velocity1, setVelocity1] = useState([10]); // m/s
  const [height1, setHeight1] = useState([0]); // m
  const [velocity2, setVelocity2] = useState([20]); // m/s
  const [height2, setHeight2] = useState([0]); // m
  
  const [pressure2, setPressure2] = useState(0);
  const [totalEnergy1, setTotalEnergy1] = useState(0);
  const [totalEnergy2, setTotalEnergy2] = useState(0);
  
  const density = 1.225; // kg/m³ (air at sea level)
  const g = 9.81; // m/s²

  useEffect(() => {
    // Calculate pressure at point 2 using Bernoulli's equation
    // P1 + (1/2)ρv1² + ρgh1 = P2 + (1/2)ρv2² + ρgh2
    const kineticEnergy1 = 0.5 * density * velocity1[0] * velocity1[0];
    const potentialEnergy1 = density * g * height1[0];
    const pressureEnergy1 = pressure1[0];
    
    const kineticEnergy2 = 0.5 * density * velocity2[0] * velocity2[0];
    const potentialEnergy2 = density * g * height2[0];
    
    const calculatedPressure2 = pressureEnergy1 + kineticEnergy1 + potentialEnergy1 - kineticEnergy2 - potentialEnergy2;
    
    setPressure2(calculatedPressure2);
    setTotalEnergy1(pressureEnergy1 + kineticEnergy1 + potentialEnergy1);
    setTotalEnergy2(calculatedPressure2 + kineticEnergy2 + potentialEnergy2);
  }, [pressure1, velocity1, height1, velocity2, height2]);

  const formatPressure = (pressure) => {
    return (pressure / 1000).toFixed(1) + ' kPa';
  };

  const formatEnergy = (energy) => {
    return (energy / 1000).toFixed(1) + ' kJ/m³';
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Interactive Bernoulli Equation</CardTitle>
        <p className="text-center text-muted-foreground">
          Adjust the parameters and see how energy is conserved in fluid flow
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {/* Equation Display */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <div className="text-center text-lg font-mono">
              P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂
            </div>
            <div className="text-center text-sm text-muted-foreground mt-2">
              Pressure Energy + Kinetic Energy + Potential Energy = Constant
            </div>
          </div>

          {/* Two-column layout for points */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Point 1 */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center text-blue-600">Point 1 (Input)</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Pressure P₁: {formatPressure(pressure1[0])}
                  </label>
                  <Slider
                    value={pressure1}
                    onValueChange={setPressure1}
                    max={120000}
                    min={80000}
                    step={1000}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Velocity v₁: {velocity1[0]} m/s
                  </label>
                  <Slider
                    value={velocity1}
                    onValueChange={setVelocity1}
                    max={50}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Height h₁: {height1[0]} m
                  </label>
                  <Slider
                    value={height1}
                    onValueChange={setHeight1}
                    max={100}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Energy breakdown for Point 1 */}
              <div className="space-y-2">
                <Badge variant="outline" className="w-full justify-between">
                  <span>Pressure Energy:</span>
                  <span>{formatEnergy(pressure1[0])}</span>
                </Badge>
                <Badge variant="outline" className="w-full justify-between">
                  <span>Kinetic Energy:</span>
                  <span>{formatEnergy(0.5 * density * velocity1[0] * velocity1[0])}</span>
                </Badge>
                <Badge variant="outline" className="w-full justify-between">
                  <span>Potential Energy:</span>
                  <span>{formatEnergy(density * g * height1[0])}</span>
                </Badge>
                <Badge variant="default" className="w-full justify-between bg-blue-600">
                  <span>Total Energy:</span>
                  <span>{formatEnergy(totalEnergy1)}</span>
                </Badge>
              </div>
            </div>

            {/* Point 2 */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center text-green-600">Point 2 (Calculated)</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Pressure P₂: {formatPressure(pressure2)} (calculated)
                  </label>
                  <div className="h-6 bg-gray-100 rounded-md flex items-center justify-center">
                    <span className="text-sm text-gray-600">Auto-calculated</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Velocity v₂: {velocity2[0]} m/s
                  </label>
                  <Slider
                    value={velocity2}
                    onValueChange={setVelocity2}
                    max={50}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    Height h₂: {height2[0]} m
                  </label>
                  <Slider
                    value={height2}
                    onValueChange={setHeight2}
                    max={100}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Energy breakdown for Point 2 */}
              <div className="space-y-2">
                <Badge variant="outline" className="w-full justify-between">
                  <span>Pressure Energy:</span>
                  <span>{formatEnergy(pressure2)}</span>
                </Badge>
                <Badge variant="outline" className="w-full justify-between">
                  <span>Kinetic Energy:</span>
                  <span>{formatEnergy(0.5 * density * velocity2[0] * velocity2[0])}</span>
                </Badge>
                <Badge variant="outline" className="w-full justify-between">
                  <span>Potential Energy:</span>
                  <span>{formatEnergy(density * g * height2[0])}</span>
                </Badge>
                <Badge variant="default" className="w-full justify-between bg-green-600">
                  <span>Total Energy:</span>
                  <span>{formatEnergy(totalEnergy2)}</span>
                </Badge>
              </div>
            </div>
          </div>

          {/* Energy Conservation Check */}
          <div className={`p-4 rounded-lg text-center ${
            Math.abs(totalEnergy1 - totalEnergy2) < 100 ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
          }`}>
            <h3 className="font-semibold mb-2">Energy Conservation Check</h3>
            <p className="text-sm">
              Energy difference: {formatEnergy(Math.abs(totalEnergy1 - totalEnergy2))}
            </p>
            <p className="text-xs mt-1">
              {Math.abs(totalEnergy1 - totalEnergy2) < 100 
                ? "✓ Energy is conserved (Bernoulli's principle holds)" 
                : "⚠ Small numerical differences due to rounding"}
            </p>
          </div>

          {/* Key Insights */}
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2 text-yellow-800">Key Insights:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• When velocity increases, pressure must decrease to conserve energy</li>
              <li>• Higher elevation increases potential energy, affecting pressure</li>
              <li>• Total energy remains constant along a streamline</li>
              <li>• This principle explains lift generation, venturi effects, and more</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default BernoulliEquation;

