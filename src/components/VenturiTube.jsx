import React, { useRef, useEffect, useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const VenturiTube = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [flowVelocity, setFlowVelocity] = useState([3]);
  const [constrictionRatio, setConstrictionRatio] = useState([0.5]);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Initialize particles
    const initParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          x: Math.random() * 100,
          y: 150 + Math.random() * 100,
          vx: flowVelocity[0],
          vy: 0,
          id: i
        });
      }
      setParticles(newParticles);
    };

    initParticles();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw tube
      drawTube(ctx, constrictionRatio[0]);
      
      // Update and draw particles
      updateParticles(ctx, flowVelocity[0], constrictionRatio[0]);
      
      // Draw pressure visualization
      drawPressureVisualization(ctx, constrictionRatio[0]);
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [flowVelocity, constrictionRatio]);

  const drawTube = (ctx, ratio) => {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    
    // Tube dimensions
    const tubeTop = height * 0.3;
    const tubeBottom = height * 0.7;
    const constrictionStart = width * 0.4;
    const constrictionEnd = width * 0.6;
    const constrictionHeight = (tubeBottom - tubeTop) * ratio;
    const constrictionTop = tubeTop + (tubeBottom - tubeTop - constrictionHeight) / 2;
    const constrictionBottom = constrictionTop + constrictionHeight;

    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';

    // Draw tube outline
    ctx.beginPath();
    // Top line
    ctx.moveTo(0, tubeTop);
    ctx.lineTo(constrictionStart, tubeTop);
    ctx.lineTo(constrictionStart, constrictionTop);
    ctx.lineTo(constrictionEnd, constrictionTop);
    ctx.lineTo(constrictionEnd, tubeTop);
    ctx.lineTo(width, tubeTop);
    
    // Bottom line
    ctx.lineTo(width, tubeBottom);
    ctx.lineTo(constrictionEnd, tubeBottom);
    ctx.lineTo(constrictionEnd, constrictionBottom);
    ctx.lineTo(constrictionStart, constrictionBottom);
    ctx.lineTo(constrictionStart, tubeBottom);
    ctx.lineTo(0, tubeBottom);
    ctx.closePath();
    
    ctx.fill();
    ctx.stroke();
  };

  const updateParticles = (ctx, velocity, ratio) => {
    setParticles(prevParticles => {
      return prevParticles.map(particle => {
        let newParticle = { ...particle };
        
        // Calculate position in tube
        const width = ctx.canvas.width;
        const constrictionStart = width * 0.4;
        const constrictionEnd = width * 0.6;
        
        // Adjust velocity based on position (Venturi effect)
        if (newParticle.x >= constrictionStart && newParticle.x <= constrictionEnd) {
          // In constriction - higher velocity
          newParticle.vx = velocity * (1 / ratio);
        } else {
          // Outside constriction - normal velocity
          newParticle.vx = velocity;
        }
        
        // Update position
        newParticle.x += newParticle.vx;
        
        // Reset particle if it goes off screen
        if (newParticle.x > width) {
          newParticle.x = -10;
          newParticle.y = 150 + Math.random() * 100;
        }
        
        // Draw particle
        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(newParticle.x, newParticle.y, 3, 0, Math.PI * 2);
        ctx.fill();
        
        return newParticle;
      });
    });
  };

  const drawPressureVisualization = (ctx, ratio) => {
    const width = ctx.canvas.width;
    const height = ctx.canvas.height;
    const constrictionStart = width * 0.4;
    const constrictionEnd = width * 0.6;
    
    // Draw pressure indicators
    const sections = [
      { x: width * 0.2, pressure: 1.0, label: 'High P' },
      { x: width * 0.5, pressure: ratio, label: 'Low P' },
      { x: width * 0.8, pressure: 1.0, label: 'High P' }
    ];
    
    sections.forEach(section => {
      const intensity = section.pressure;
      const red = Math.floor(255 * (1 - intensity));
      const blue = Math.floor(255 * intensity);
      
      ctx.fillStyle = `rgb(${red}, 0, ${blue})`;
      ctx.fillRect(section.x - 20, height * 0.8, 40, 20);
      
      ctx.fillStyle = '#000';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(section.label, section.x, height * 0.85);
    });
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Venturi Tube Simulation</CardTitle>
        <p className="text-center text-muted-foreground">
          Watch how fluid velocity increases and pressure decreases in the constricted section
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <canvas
            ref={canvasRef}
            width={800}
            height={400}
            className="w-full border rounded-lg bg-white"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Flow Velocity: {flowVelocity[0]}</label>
              <Slider
                value={flowVelocity}
                onValueChange={setFlowVelocity}
                max={8}
                min={1}
                step={0.5}
                className="w-full"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Constriction Ratio: {constrictionRatio[0].toFixed(2)}</label>
              <Slider
                value={constrictionRatio}
                onValueChange={setConstrictionRatio}
                max={0.9}
                min={0.3}
                step={0.1}
                className="w-full"
              />
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Observation:</h3>
            <p className="text-sm">
              As the fluid enters the constricted section, particles move faster (higher velocity) 
              and the pressure decreases (shown in red). This demonstrates Bernoulli's principle: 
              faster-moving fluids have lower pressure.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VenturiTube;

