import React, { useRef, useEffect, useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AirfoilDemo = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [angleOfAttack, setAngleOfAttack] = useState([5]);
  const [airSpeed, setAirSpeed] = useState([50]);
  const [streamlines, setStreamlines] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw airfoil
      drawAirfoil(ctx, angleOfAttack[0]);
      
      // Draw streamlines
      drawStreamlines(ctx, angleOfAttack[0], airSpeed[0]);
      
      // Draw pressure distribution
      drawPressureDistribution(ctx, angleOfAttack[0]);
      
      // Draw lift vector
      drawLiftVector(ctx, angleOfAttack[0], airSpeed[0]);
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [angleOfAttack, airSpeed]);

  const drawAirfoil = (ctx, angle) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const chordLength = 200;
    
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((angle * Math.PI) / 180);
    
    // Draw airfoil shape (simplified NACA profile)
    ctx.beginPath();
    ctx.strokeStyle = '#1e3a8a';
    ctx.fillStyle = 'rgba(59, 130, 246, 0.3)';
    ctx.lineWidth = 3;
    
    // Upper surface (curved)
    ctx.moveTo(-chordLength/2, 0);
    ctx.quadraticCurveTo(-chordLength/4, -30, 0, -15);
    ctx.quadraticCurveTo(chordLength/4, -8, chordLength/2, 0);
    
    // Lower surface (less curved)
    ctx.quadraticCurveTo(chordLength/4, 8, 0, 5);
    ctx.quadraticCurveTo(-chordLength/4, 3, -chordLength/2, 0);
    
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    ctx.restore();
  };

  const drawStreamlines = (ctx, angle, speed) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const time = Date.now() * 0.001;
    
    // Draw multiple streamlines
    for (let i = 0; i < 8; i++) {
      const yOffset = (i - 4) * 40;
      const startY = centerY + yOffset;
      
      ctx.beginPath();
      ctx.strokeStyle = i < 4 ? '#ef4444' : '#22c55e'; // Red above, green below
      ctx.lineWidth = 2;
      
      // Upper streamlines (faster, more curved)
      if (i < 4) {
        const curve = Math.sin(time + i * 0.5) * 10;
        ctx.moveTo(50, startY);
        ctx.quadraticCurveTo(centerX - 100, startY - 20 + curve, centerX, startY - 30);
        ctx.quadraticCurveTo(centerX + 100, startY - 20 + curve, ctx.canvas.width - 50, startY);
      } else {
        // Lower streamlines (slower, less curved)
        const curve = Math.sin(time + i * 0.3) * 5;
        ctx.moveTo(50, startY);
        ctx.quadraticCurveTo(centerX - 100, startY + 10 + curve, centerX, startY + 15);
        ctx.quadraticCurveTo(centerX + 100, startY + 10 + curve, ctx.canvas.width - 50, startY);
      }
      
      ctx.stroke();
      
      // Draw flow direction arrows
      drawArrow(ctx, centerX - 150, startY, speed / 10, i < 4 ? '#ef4444' : '#22c55e');
      drawArrow(ctx, centerX + 150, startY, speed / 10, i < 4 ? '#ef4444' : '#22c55e');
    }
  };

  const drawArrow = (ctx, x, y, size, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - size, y - size/2);
    ctx.lineTo(x - size, y + size/2);
    ctx.closePath();
    ctx.fill();
  };

  const drawPressureDistribution = (ctx, angle) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    
    // Pressure indicators
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    
    // Low pressure above (blue)
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(centerX - 50, centerY - 80, 100, 20);
    ctx.fillStyle = 'white';
    ctx.fillText('LOW PRESSURE', centerX, centerY - 67);
    
    // High pressure below (red)
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(centerX - 50, centerY + 60, 100, 20);
    ctx.fillStyle = 'white';
    ctx.fillText('HIGH PRESSURE', centerX, centerY + 73);
  };

  const drawLiftVector = (ctx, angle, speed) => {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const liftMagnitude = (speed * Math.sin((angle * Math.PI) / 180) * 2);
    
    // Draw lift vector
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(centerX, centerY - liftMagnitude);
    ctx.stroke();
    
    // Arrow head
    ctx.fillStyle = '#16a34a';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY - liftMagnitude);
    ctx.lineTo(centerX - 8, centerY - liftMagnitude + 15);
    ctx.lineTo(centerX + 8, centerY - liftMagnitude + 15);
    ctx.closePath();
    ctx.fill();
    
    // Label
    ctx.fillStyle = '#16a34a';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(`LIFT: ${Math.round(liftMagnitude)}N`, centerX + 20, centerY - liftMagnitude/2);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Airfoil Lift Generation</CardTitle>
        <p className="text-center text-muted-foreground">
          See how air flows faster over the curved upper surface, creating lower pressure and generating lift
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <canvas
            ref={canvasRef}
            width={800}
            height={400}
            className="w-full border rounded-lg bg-gradient-to-b from-sky-100 to-sky-50"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Angle of Attack: {angleOfAttack[0]}°</label>
              <Slider
                value={angleOfAttack}
                onValueChange={setAngleOfAttack}
                max={15}
                min={-5}
                step={1}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Air Speed: {airSpeed[0]} m/s</label>
              <Slider
                value={airSpeed}
                onValueChange={setAirSpeed}
                max={100}
                min={20}
                step={5}
                className="w-full"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-red-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2 text-red-800">Upper Surface:</h3>
              <p className="text-sm text-red-700">
                Air flows faster over the curved upper surface, creating lower pressure (Bernoulli's principle).
              </p>
            </div>
            
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2 text-green-800">Lower Surface:</h3>
              <p className="text-sm text-green-700">
                Air flows slower under the wing, maintaining higher pressure and contributing to lift.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AirfoilDemo;

