export type Phase = 'INTRO' | 'DEPLOY_BLUE' | 'DEPLOY_RED' | 'SIMULATE' | 'RESULT';

export type UnitType = 'RECON_DRONE' | 'SUICIDE_DRONE' | 'UNMANNED_VEHICLE' | 'QUADRUPED_ROBOT' | 'EOD_ROBOT' | 'MANNED_ARMOR';

export interface Unit {
  id: string;
  type: UnitType;
  name: string;
  description: string;
  icon: string;
  imagePath: string;
  team: 'BLUE';
}

export type EnemyType = 'ENEMY_TANK' | 'ENEMY_BUNKER';

export interface EnemyUnit {
  id: string;
  type: EnemyType;
  name: string;
  imagePath: string;
  team: 'RED';
}

export type TerrainType = 'ROAD' | 'MOUNTAIN' | 'OBSTACLE';

export interface DropZone {
  id: string;
  terrain: TerrainType;
  x: number; // For styling positioning (percentage or fixed)
  y: number; // For styling positioning
  unitId?: string; // ID of the Blue unit placed here
  enemyId?: string; // ID of the Red unit placed here
  side: 'LEFT' | 'RIGHT'; // Left is Blue, Right is Red
}

export const UNIT_DATA: Record<UnitType, Unit> = {
  RECON_DRONE: {
    id: 'RECON_DRONE',
    type: 'RECON_DRONE',
    name: '정찰 드론',
    description: '공중에서 산악/수풀 지역 매복 확인',
    icon: '🚁', 
    imagePath: './assets/recon_drone.png',
    team: 'BLUE'
  },
  SUICIDE_DRONE: {
    id: 'SUICIDE_DRONE',
    type: 'SUICIDE_DRONE',
    name: '자폭 드론',
    description: '적 핵심 화력 공중 즉각 타격',
    icon: '✈️',
    imagePath: './assets/suicide_drone.png',
    team: 'BLUE'
  },
  UNMANNED_VEHICLE: {
    id: 'UNMANNED_VEHICLE',
    type: 'UNMANNED_VEHICLE',
    name: '무인수색차량',
    description: '지상 위험 요소 선제 탐지',
    icon: '🚙',
    imagePath: './assets/unmanned_vehicle.png',
    team: 'BLUE'
  },
  QUADRUPED_ROBOT: {
    id: 'QUADRUPED_ROBOT',
    type: 'QUADRUPED_ROBOT',
    name: '다족보행로봇',
    description: '차량 진입 불가 험지 수색',
    icon: '🐕',
    imagePath: './assets/quadruped_robot.png',
    team: 'BLUE'
  },
  EOD_ROBOT: {
    id: 'EOD_ROBOT',
    type: 'EOD_ROBOT',
    name: '폭발물제거로봇',
    description: '장애물/지뢰지대 통로 개척',
    icon: '💣',
    imagePath: './assets/eod_robot.png',
    team: 'BLUE'
  },
  MANNED_ARMOR: {
    id: 'MANNED_ARMOR',
    type: 'MANNED_ARMOR',
    name: '차륜형 장갑차 (유인)',
    description: '보병 탑승 후 거점 최종 확보',
    icon: '🛡️',
    imagePath: './assets/manned_armor.png',
    team: 'BLUE'
  }
};

export const ENEMY_DATA: Record<EnemyType, EnemyUnit> = {
  ENEMY_TANK: {
    id: 'ENEMY_TANK',
    type: 'ENEMY_TANK',
    name: '적 전차',
    imagePath: './assets/enemy_tank.png',
    team: 'RED'
  },
  ENEMY_BUNKER: {
    id: 'ENEMY_BUNKER',
    type: 'ENEMY_BUNKER',
    name: '적 벙커',
    imagePath: './assets/enemy_bunker.png',
    team: 'RED'
  }
};
