import type { FC } from 'react';
import { useDraggable } from '@dnd-kit/core';
import type { Unit } from '../types/game';
import './UnitDeck.css';

interface DraggableUnitProps {
  unit: Unit;
  available: boolean;
}

const DraggableUnit: FC<DraggableUnitProps> = ({ unit, available }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `deck-${unit.id}`,
    data: { unit },
    disabled: !available
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    zIndex: 999,
  } : undefined;

  return (
    <div 
      ref={setNodeRef}
      className={`unit-card ${!available ? 'deployed' : ''} ${isDragging ? 'dragging' : ''}`}
      style={style}
      {...listeners}
      {...attributes}
    >
      <div className="unit-card-image" style={{ backgroundImage: `url(${unit.imagePath})` }}></div>
      <div className="unit-card-info">
        <h3>{unit.name}</h3>
        <p>{unit.description}</p>
      </div>
    </div>
  );
};

interface UnitDeckProps {
  units: Unit[];
  deployedUnitIds: string[];
}

const UnitDeck: FC<UnitDeckProps> = ({ units, deployedUnitIds }) => {
  return (
    <div className="unit-deck">
      {units.map(unit => (
        <DraggableUnit 
          key={unit.id} 
          unit={unit} 
          available={!deployedUnitIds.includes(unit.id)} 
        />
      ))}
    </div>
  );
};

export default UnitDeck;
