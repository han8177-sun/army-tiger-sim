import { useEffect, useState } from 'react';
import type { FC } from 'react';
import type { DropZone } from '../types/game';
import { UNIT_DATA, ENEMY_DATA } from '../types/game';
import './SimulationView.css';

interface SimulationViewProps {
  zones: DropZone[];
  onComplete: (score: number) => void;
}

const SimulationView: FC<SimulationViewProps> = ({ zones, onComplete }) => {
  const [step, setStep] = useState(0); 
  // 0=Idle
  // 1=Maneuvering (long approach)
  // 2=Engaging (closing in)
  // 3=Fire
  // 4=Explode

  useEffect(() => {
    const maneuverTimer = setTimeout(() => setStep(1), 2000);   // 2s: Start Tactical Maneuver
    const engageTimer = setTimeout(() => setStep(2), 10000);    // 10s: Close combat range
    const fireTimer = setTimeout(() => setStep(3), 14000);      // 14s: Fire Weapons
    const explodeTimer = setTimeout(() => setStep(4), 16500);   // 16.5s: Explode
    const finishTimer = setTimeout(() => {
      // Basic scoring logic
      let score = 50; 
      const blueUnits = zones.filter(z => z.unitId).length;
      score += blueUnits * 10;
      onComplete(score);
    }, 20000); // 20s: Finish

    return () => {
      clearTimeout(maneuverTimer);
      clearTimeout(engageTimer);
      clearTimeout(fireTimer);
      clearTimeout(explodeTimer);
      clearTimeout(finishTimer);
    };
  }, [zones, onComplete]);

  return (
    <div className="simulation-view">
      <div className="sim-header">
        <h2>
          {step === 0 ? "COMBAT INITIALIZING..." : 
           step === 1 ? "TACTICAL MANEUVERING..." : 
           step === 2 ? "ENGAGING ENEMY..." : 
           step === 3 ? "WEAPONS FREE!" : 
           "TARGET DESTROYED!"}
        </h2>
      </div>

      <div className="battle-map-container sim-container">
        <div className="battle-map" style={{ backgroundImage: "url('./assets/battle_map.png')" }}>
          {zones.map((zone) => {
            const blueUnit = zone.unitId ? UNIT_DATA[zone.unitId as keyof typeof UNIT_DATA] : null;
            const redUnit = zone.enemyId ? ENEMY_DATA[zone.enemyId as keyof typeof ENEMY_DATA] : null;

            // Compute dynamic positions based on step to simulate maneuvering
            let xOffset = 0;
            let yOffset = 0;

            if (step === 1) {
               // Stage 1: Move towards the center slowly (tactical maneuver)
               if (zone.side === 'LEFT' && blueUnit) { xOffset = 25; yOffset = (50 - zone.y) * 0.3; }
               if (zone.side === 'RIGHT' && redUnit) { xOffset = -25; yOffset = (50 - zone.y) * 0.3; }
            } else if (step >= 2) {
               // Stage 2: Close combat range
               if (zone.side === 'LEFT' && blueUnit) { xOffset = 32; yOffset = (50 - zone.y) * 0.5; }
               if (zone.side === 'RIGHT' && redUnit) { xOffset = -32; yOffset = (50 - zone.y) * 0.5; }
            }

            // Drones/Air units can have slight bobbing
            const isAir = blueUnit?.type === 'RECON_DRONE' || blueUnit?.type === 'SUICIDE_DRONE';
            if (isAir && step >= 1) yOffset += Math.sin(Date.now() / 1000) * 2;

            const style = {
              top: `calc(${zone.y}% + ${yOffset}%)`,
              left: `calc(${zone.x}% + ${xOffset}%)`,
              transition: step === 0 ? 'none' : step === 1 ? 'all 8s ease-in-out' : 'all 4s ease-out'
            };

            return (
              <div key={`sim-${zone.id}`} className="sim-unit-wrapper" style={style}>
                {blueUnit && (
                  <div className={`placed-unit blue-team ${step >= 4 ? 'recoil' : ''}`} style={{ backgroundImage: `url(${blueUnit.imagePath})` }}>
                    {step === 3 && <div className="projectile laser-right"></div>}
                  </div>
                )}
                {redUnit && (
                  <div className={`placed-unit red-team ${step >= 4 ? 'destroyed' : ''}`} style={{ backgroundImage: `url(${redUnit.imagePath})` }}>
                    {step === 3 && <div className="projectile laser-left"></div>}
                    {step >= 4 && <div className="explosion">💥</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SimulationView;
