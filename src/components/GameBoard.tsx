import type { FC } from 'react';
import { useDroppable } from '@dnd-kit/core';
import type { DropZone } from '../types/game';
import { UNIT_DATA, ENEMY_DATA } from '../types/game';
import './GameBoard.css';

interface GameBoardProps {
  zones: DropZone[];
  phase: string;
}

const DroppableZone: FC<{ zone: DropZone }> = ({ zone }) => {
  const { isOver, setNodeRef } = useDroppable({
    id: zone.id,
    data: { zone },
    disabled: zone.side === 'RIGHT' // Red zones are not droppable by player
  });

  const blueUnit = zone.unitId ? UNIT_DATA[zone.unitId as keyof typeof UNIT_DATA] : null;
  const redUnit = zone.enemyId ? ENEMY_DATA[zone.enemyId as keyof typeof ENEMY_DATA] : null;

  const style = {
    top: `${zone.y}%`,
    left: `${zone.x}%`,
  };

  return (
    <div 
      ref={setNodeRef} 
      className={`drop-zone ${zone.side.toLowerCase()} ${isOver ? 'highlight' : ''}`}
      style={style}
    >
      {blueUnit && (
        <div className="placed-unit blue-team" style={{ backgroundImage: `url(${blueUnit.imagePath})` }}></div>
      )}
      {redUnit && (
        <div className="placed-unit red-team" style={{ backgroundImage: `url(${redUnit.imagePath})` }}></div>
      )}
      {!blueUnit && !redUnit && zone.side === 'LEFT' && (
        <div className="zone-indicator">배치 가능</div>
      )}
    </div>
  );
};

const GameBoard: FC<GameBoardProps> = ({ zones, phase }) => {
  return (
    <div className="battle-map-container">
      <div className="battle-map" style={{ backgroundImage: "url('./assets/battle_map.png')" }}>
        {zones.map(zone => (
          <DroppableZone key={zone.id} zone={zone} />
        ))}
      </div>
      {phase === 'DEPLOY_RED' && (
        <div className="red-alert-overlay">
          <h2>WARNING: ENEMY DEPLOYMENT DETECTED</h2>
        </div>
      )}
    </div>
  );
};

export default GameBoard;
