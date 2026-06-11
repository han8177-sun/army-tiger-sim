import { useState, useMemo } from 'react';
import { DndContext, TouchSensor, MouseSensor, useSensor, useSensors } from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import IntroScreen from './components/IntroScreen';
import GameBoard from './components/GameBoard';
import UnitDeck from './components/UnitDeck';
import SimulationView from './components/SimulationView';
import ResultScreen from './components/ResultScreen';
import type { Phase, DropZone } from './types/game';
import { UNIT_DATA } from './types/game';
import './App.css';

// Pre-defined Deployment Zones (6 for each side to accommodate all units)
const INITIAL_ZONES: DropZone[] = [
  { id: 'blue-1', side: 'LEFT', x: 15, y: 15, terrain: 'MOUNTAIN' },
  { id: 'blue-2', side: 'LEFT', x: 25, y: 30, terrain: 'ROAD' },
  { id: 'blue-3', side: 'LEFT', x: 15, y: 45, terrain: 'MOUNTAIN' },
  { id: 'blue-4', side: 'LEFT', x: 25, y: 60, terrain: 'ROAD' },
  { id: 'blue-5', side: 'LEFT', x: 15, y: 75, terrain: 'OBSTACLE' },
  { id: 'blue-6', side: 'LEFT', x: 25, y: 90, terrain: 'OBSTACLE' },
  { id: 'red-1', side: 'RIGHT', x: 85, y: 15, terrain: 'MOUNTAIN' },
  { id: 'red-2', side: 'RIGHT', x: 75, y: 30, terrain: 'ROAD' },
  { id: 'red-3', side: 'RIGHT', x: 85, y: 45, terrain: 'MOUNTAIN' },
  { id: 'red-4', side: 'RIGHT', x: 75, y: 60, terrain: 'ROAD' },
  { id: 'red-5', side: 'RIGHT', x: 85, y: 75, terrain: 'OBSTACLE' },
  { id: 'red-6', side: 'RIGHT', x: 75, y: 90, terrain: 'OBSTACLE' }
];

function App() {
  const [phase, setPhase] = useState<Phase>('INTRO');
  const [zones, setZones] = useState<DropZone[]>(INITIAL_ZONES);
  const [finalScore, setFinalScore] = useState<number>(0);

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 100, tolerance: 5 },
    })
  );

  const units = useMemo(() => Object.values(UNIT_DATA), []);
  const deployedUnitIds = useMemo(() => zones.map(z => z.unitId).filter(Boolean) as string[], [zones]);

  const handleStartGame = () => setPhase('DEPLOY_BLUE');

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const unitId = active.data.current?.unit.id;
    const zoneId = over.id as string;

    if (unitId && zoneId) {
      setZones(prev => prev.map(zone => {
        // Clear this unit from other zones
        if (zone.unitId === unitId && zone.id !== zoneId) {
          return { ...zone, unitId: undefined };
        }
        // Place in new zone
        if (zone.id === zoneId) {
          return { ...zone, unitId };
        }
        return zone;
      }));
    }
  };

  const handleCompleteBlueDeployment = () => {
    setPhase('DEPLOY_RED');
    
    // Simulate AI taking time to deploy Red forces
    setTimeout(() => {
      setZones(prev => prev.map(zone => {
        if (zone.id === 'red-1') return { ...zone, enemyId: 'ENEMY_BUNKER' };
        if (zone.id === 'red-2') return { ...zone, enemyId: 'ENEMY_TANK' };
        if (zone.id === 'red-3') return { ...zone, enemyId: 'ENEMY_BUNKER' };
        if (zone.id === 'red-4') return { ...zone, enemyId: 'ENEMY_TANK' };
        if (zone.id === 'red-5') return { ...zone, enemyId: 'ENEMY_BUNKER' };
        if (zone.id === 'red-6') return { ...zone, enemyId: 'ENEMY_TANK' };
        return zone;
      }));

      // Start battle after AI finishes
      setTimeout(() => {
        setPhase('SIMULATE');
      }, 2000); // 2 second pause to show deployed red forces
      
    }, 1500); // 1.5 seconds for AI "thinking"
  };

  const handleSimulationComplete = (score: number) => {
    setFinalScore(score);
    setPhase('RESULT');
  };

  return (
    <div className="app-container">
      {phase === 'INTRO' && <IntroScreen onStart={handleStartGame} />}
      
      {(phase === 'DEPLOY_BLUE' || phase === 'DEPLOY_RED') && (
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <div className="game-layout">
            <div className="left-panel">
              <h2>MISSION BRIEFING</h2>
              <div className="briefing-content">
                <p>1. 지형의 특성을 고려하여 아군(Blue) 유닛을 배치하라.</p>
                <p>2. 유인전력(장갑차)과 무인전력(드론, 로봇)의 시너지를 극대화하라.</p>
                <p>3. 아군 배치 완료 시, 적군(Red)의 대응 배치가 시작된다.</p>
              </div>
            </div>
            
            <div className="center-panel">
              <h2>TACTICAL MAP</h2>
              <GameBoard zones={zones} phase={phase} />
              {phase === 'DEPLOY_BLUE' && (
                <button 
                  className="simulate-btn" 
                  onClick={handleCompleteBlueDeployment}
                  disabled={deployedUnitIds.length === 0}
                >
                  아군 배치 완료
                </button>
              )}
            </div>
            
            <div className="right-panel">
              <h2>RESERVE FORCES</h2>
              <UnitDeck units={units} deployedUnitIds={deployedUnitIds} />
            </div>
          </div>
        </DndContext>
      )}

      {phase === 'SIMULATE' && (
        <SimulationView 
          zones={zones} 
          onComplete={handleSimulationComplete} 
        />
      )}

      {phase === 'RESULT' && (
        <ResultScreen 
          score={finalScore} 
          onRestart={() => {
            setPhase('INTRO');
            setZones(INITIAL_ZONES);
            setFinalScore(0);
          }} 
        />
      )}
    </div>
  );
}

export default App;
