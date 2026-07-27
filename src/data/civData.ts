/**
 * Civ VI Data Definitions & Map Presets
 */

import {
  TerrainType,
  FeatureType,
  ResourceType,
  ResourceCategory,
  ImprovementType,
  DistrictType,
  UnitType,
  Yields,
  CivNation,
  TileData,
} from '../types/civ';

export const CIV_NATIONS: Record<string, CivNation> = {
  CHINA: {
    id: 'CHINA',
    name: '中国',
    leader: '秦始皇',
    icon: '🐉',
    primaryColor: '#c0262d', // 朱红
    secondaryColor: '#f1c40f', // 金黄
  },
  AMERICA: {
    id: 'AMERICA',
    name: '美国',
    leader: '罗斯福',
    icon: '🦅',
    primaryColor: '#1e3a8a', // 靛蓝
    secondaryColor: '#dc2626', // 鲜红
  },
  ENGLAND: {
    id: 'ENGLAND',
    name: '英国',
    leader: '维多利亚',
    icon: '🦁',
    primaryColor: '#991b1b', // 深红
    secondaryColor: '#ffffff', // 纯白
  },
  GREECE: {
    id: 'GREECE',
    name: '希腊',
    leader: '伯利克里',
    icon: '🏛️',
    primaryColor: '#0284c7', // 湛蓝
    secondaryColor: '#f8fafc', // 象牙白
  },
  EGYPT: {
    id: 'EGYPT',
    name: '埃及',
    leader: '克利奥帕特拉',
    icon: '👁️',
    primaryColor: '#d97706', // 琥珀黄
    secondaryColor: '#1e1b4b', // 深紫
  },
  JAPAN: {
    id: 'JAPAN',
    name: '日本',
    leader: '北条时宗',
    icon: '🌸',
    primaryColor: '#be123c', // 樱红
    secondaryColor: '#ffffff', // 纯白
  },
};

export interface TerrainInfo {
  name: string;
  color: string;
  darkColor: string;
  strategicSymbol: string;
  movementCost: number;
  defenseModifier: number;
  baseYield: Yields;
}

export const TERRAIN_DATA: Record<TerrainType, TerrainInfo> = {
  GRASSLAND: {
    name: '草地',
    color: '#55a84e',
    darkColor: '#387832',
    strategicSymbol: '🌱',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 2, production: 0, gold: 0, science: 0, culture: 0, faith: 0 },
  },
  PLAINS: {
    name: '平原',
    color: '#a3a832',
    darkColor: '#727620',
    strategicSymbol: '🌾',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 1, production: 1, gold: 0, science: 0, culture: 0, faith: 0 },
  },
  DESERT: {
    name: '沙漠',
    color: '#e3be6b',
    darkColor: '#b38f41',
    strategicSymbol: '⏳',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 },
  },
  TUNDRA: {
    name: '冻土',
    color: '#82a39a',
    darkColor: '#58736d',
    strategicSymbol: '❄️',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 },
  },
  SNOW: {
    name: '冰雪',
    color: '#e2e8f0',
    darkColor: '#cbd5e1',
    strategicSymbol: '☃️',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 },
  },
  COAST: {
    name: '近海',
    color: '#38bdf8',
    darkColor: '#0284c7',
    strategicSymbol: '🌊',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 1, production: 0, gold: 1, science: 0, culture: 0, faith: 0 },
  },
  OCEAN: {
    name: '深海',
    color: '#1e3a8a',
    darkColor: '#172554',
    strategicSymbol: '⚓',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 },
  },
  LAKE: {
    name: '湖泊',
    color: '#06b6d4',
    darkColor: '#0891b2',
    strategicSymbol: '💧',
    movementCost: 1,
    defenseModifier: 0,
    baseYield: { food: 2, production: 0, gold: 1, science: 0, culture: 0, faith: 0 },
  },
  MOUNTAIN: {
    name: '山脉',
    color: '#64748b',
    darkColor: '#334155',
    strategicSymbol: '🏔️',
    movementCost: 99,
    defenseModifier: 30,
    baseYield: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 },
  },
};

export interface FeatureInfo {
  name: string;
  icon: string;
  movementCostAdd: number;
  defenseModifierAdd: number;
  yieldBonus: Yields;
  isNaturalWonder?: boolean;
}

export const FEATURE_DATA: Record<FeatureType, FeatureInfo> = {
  NONE: { name: '无', icon: '', movementCostAdd: 0, defenseModifierAdd: 0, yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 } },
  WOODS: { name: '森林', icon: '🌲', movementCostAdd: 1, defenseModifierAdd: 30, yieldBonus: { food: 0, production: 1, gold: 0, science: 0, culture: 0, faith: 0 } },
  RAINFOREST: { name: '雨林', icon: '🌴', movementCostAdd: 1, defenseModifierAdd: 30, yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 } },
  MARSH: { name: '沼泽', icon: '🌾', movementCostAdd: 1, defenseModifierAdd: -20, yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 } },
  OASIS: { name: '绿洲', icon: '🏝️', movementCostAdd: 1, defenseModifierAdd: -10, yieldBonus: { food: 3, production: 0, gold: 1, science: 0, culture: 0, faith: 0 } },
  FLOODPLAINS: { name: '冲积平原', icon: '🌊', movementCostAdd: 0, defenseModifierAdd: 0, yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 } },
  GEOTHERMAL: { name: '地热裂缝', icon: '♨️', movementCostAdd: 1, defenseModifierAdd: 0, yieldBonus: { food: 0, production: 0, gold: 0, science: 1, culture: 0, faith: 0 } },
  REEF: { name: '珊瑚礁', icon: '🪸', movementCostAdd: 1, defenseModifierAdd: 0, yieldBonus: { food: 1, production: 1, gold: 0, science: 0, culture: 0, faith: 0 } },
  VOLCANO: { name: '火山', icon: '🌋', movementCostAdd: 99, defenseModifierAdd: 0, yieldBonus: { food: 1, production: 2, gold: 0, science: 0, culture: 0, faith: 0 } },
  WONDER_EVEREST: { name: '珠穆朗玛峰', icon: '⛰️', movementCostAdd: 99, defenseModifierAdd: 0, yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 3 }, isNaturalWonder: true },
  WONDER_RORAIMA: { name: '罗赖马山', icon: '🗻', movementCostAdd: 99, defenseModifierAdd: 0, yieldBonus: { food: 0, production: 0, gold: 0, science: 1, culture: 0, faith: 1 }, isNaturalWonder: true },
  WONDER_REEF: { name: '大堡礁', icon: '🪸', movementCostAdd: 1, defenseModifierAdd: 0, yieldBonus: { food: 2, production: 0, gold: 0, science: 2, culture: 0, faith: 0 }, isNaturalWonder: true },
  WONDER_SAHARA: { name: '撒哈拉之眼', icon: '👁️', movementCostAdd: 1, defenseModifierAdd: 0, yieldBonus: { food: 0, production: 1, gold: 1, science: 1, culture: 0, faith: 0 }, isNaturalWonder: true },
};

export interface ResourceInfo {
  name: string;
  category: ResourceCategory;
  icon: string;
  yieldBonus: Yields;
  requiredImprovement: ImprovementType;
}

export const RESOURCE_DATA: Record<ResourceType, ResourceInfo> = {
  NONE: { name: '无', category: 'NONE', icon: '', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'NONE' },
  // Bonus
  WHEAT: { name: '小麦', category: 'BONUS', icon: '🌾', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'FARM' },
  RICE: { name: '大米', category: 'BONUS', icon: '🍚', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'FARM' },
  CATTLE: { name: '牛', category: 'BONUS', icon: '🐂', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'PASTURE' },
  SHEEP: { name: '羊', category: 'BONUS', icon: '🐑', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'PASTURE' },
  DEER: { name: '鹿', category: 'BONUS', icon: '🦌', yieldBonus: { food: 0, production: 1, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'CAMP' },
  FISH: { name: '鱼', category: 'BONUS', icon: '🐟', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'FISHING_BOATS' },
  COPPER: { name: '铜', category: 'BONUS', icon: '🪙', yieldBonus: { food: 0, production: 0, gold: 2, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'MINE' },
  // Luxury
  SILK: { name: '丝绸', category: 'LUXURY', icon: '🧵', yieldBonus: { food: 0, production: 0, gold: 2, science: 0, culture: 1, faith: 0, amenities: 1 }, requiredImprovement: 'PLANTATION' },
  DIAMONDS: { name: '钻石', category: 'LUXURY', icon: '💎', yieldBonus: { food: 0, production: 0, gold: 3, science: 0, culture: 0, faith: 0, amenities: 1 }, requiredImprovement: 'MINE' },
  SPICES: { name: '香料', category: 'LUXURY', icon: '🧂', yieldBonus: { food: 2, production: 0, gold: 0, science: 0, culture: 0, faith: 0, amenities: 1 }, requiredImprovement: 'PLANTATION' },
  TEA: { name: '茶叶', category: 'LUXURY', icon: '🍵', yieldBonus: { food: 0, production: 0, gold: 0, science: 1, culture: 0, faith: 0, amenities: 1 }, requiredImprovement: 'PLANTATION' },
  WINE: { name: '葡萄酒', category: 'LUXURY', icon: '🍷', yieldBonus: { food: 1, production: 0, gold: 1, science: 0, culture: 1, faith: 0, amenities: 1 }, requiredImprovement: 'PLANTATION' },
  JADE: { name: '玉石', category: 'LUXURY', icon: '📿', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 1, faith: 0, amenities: 1 }, requiredImprovement: 'MINE' },
  CITRUS: { name: '柑橘', category: 'LUXURY', icon: '🍊', yieldBonus: { food: 2, production: 0, gold: 0, science: 0, culture: 0, faith: 0, amenities: 1 }, requiredImprovement: 'PLANTATION' },
  MARBLE: { name: '大理石', category: 'LUXURY', icon: '🏛️', yieldBonus: { food: 0, production: 1, gold: 1, science: 0, culture: 1, faith: 0, amenities: 1 }, requiredImprovement: 'QUARRY' },
  // Strategic
  HORSES: { name: '马', category: 'STRATEGIC', icon: '🐎', yieldBonus: { food: 1, production: 1, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'PASTURE' },
  IRON: { name: '铁', category: 'STRATEGIC', icon: '⚔️', yieldBonus: { food: 0, production: 1, gold: 0, science: 1, culture: 0, faith: 0 }, requiredImprovement: 'MINE' },
  NITER: { name: '硝石', category: 'STRATEGIC', icon: '💥', yieldBonus: { food: 1, production: 1, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'MINE' },
  COAL: { name: '煤', category: 'STRATEGIC', icon: '⬛', yieldBonus: { food: 0, production: 2, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'MINE' },
  OIL: { name: '石油', category: 'STRATEGIC', icon: '🛢️', yieldBonus: { food: 0, production: 3, gold: 0, science: 0, culture: 0, faith: 0 }, requiredImprovement: 'OIL_WELL' },
  ALUMINUM: { name: '铝', category: 'STRATEGIC', icon: '🥫', yieldBonus: { food: 0, production: 1, gold: 0, science: 2, culture: 0, faith: 0 }, requiredImprovement: 'MINE' },
  URANIUM: { name: '铀', category: 'STRATEGIC', icon: '☢️', yieldBonus: { food: 0, production: 2, gold: 0, science: 2, culture: 0, faith: 0 }, requiredImprovement: 'MINE' },
};

export interface ImprovementInfo {
  name: string;
  icon: string;
  yieldBonus: Yields;
  allowedTerrains: TerrainType[];
}

export const IMPROVEMENT_DATA: Record<ImprovementType, ImprovementInfo> = {
  NONE: { name: '无', icon: '', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, allowedTerrains: [] },
  FARM: { name: '农场', icon: '🚜', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0, housing: 0.5 }, allowedTerrains: ['GRASSLAND', 'PLAINS'] },
  MINE: { name: '矿山', icon: '⛏️', yieldBonus: { food: 0, production: 1, gold: 0, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS', 'DESERT', 'TUNDRA'] },
  QUARRY: { name: '采石场', icon: '🪨', yieldBonus: { food: 0, production: 1, gold: 0, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS', 'DESERT'] },
  PLANTATION: { name: '种植园', icon: '🌱', yieldBonus: { food: 0, production: 0, gold: 2, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS', 'DESERT'] },
  LUMBER_MILL: { name: '伐木场', icon: '🪓', yieldBonus: { food: 0, production: 2, gold: 0, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS'] },
  CAMP: { name: '营地', icon: '⛺', yieldBonus: { food: 0, production: 0, gold: 1, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS', 'TUNDRA'] },
  FISHING_BOATS: { name: '渔船', icon: '⛵', yieldBonus: { food: 1, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['COAST', 'LAKE'] },
  PASTURE: { name: '牧场', icon: '🐎', yieldBonus: { food: 0, production: 1, gold: 0, science: 0, culture: 0, faith: 0, housing: 0.5 }, allowedTerrains: ['GRASSLAND', 'PLAINS'] },
  OIL_WELL: { name: '油井', icon: '🏗️', yieldBonus: { food: 0, production: 2, gold: 2, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['DESERT', 'TUNDRA', 'SNOW', 'GRASSLAND'] },
  OFFSHORE_RIG: { name: '海上油井', icon: '⚓', yieldBonus: { food: 0, production: 2, gold: 2, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['COAST', 'OCEAN'] },
  FORT: { name: '堡垒', icon: '🏰', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS', 'DESERT'] },
  GREAT_WALL: { name: '长城', icon: '🧱', yieldBonus: { food: 0, production: 0, gold: 2, science: 0, culture: 2, faith: 0 }, allowedTerrains: ['GRASSLAND', 'PLAINS', 'DESERT'] },
  SPHINX: { name: '狮身人面像', icon: '🗿', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 1, faith: 2 }, allowedTerrains: ['DESERT', 'PLAINS'] },
};

export interface DistrictInfo {
  name: string;
  icon: string;
  yieldBonus: Yields;
  description: string;
}

export const DISTRICT_DATA: Record<DistrictType, DistrictInfo> = {
  NONE: { name: '无', icon: '', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0 }, description: '普通地格' },
  CITY_CENTER: { name: '城市中心', icon: '🏛️', yieldBonus: { food: 2, production: 1, gold: 0, science: 0, culture: 0, faith: 0, housing: 3 }, description: '文明的中心，提供基础住房和生产' },
  CAMPUS: { name: '学院', icon: '🎓', yieldBonus: { food: 0, production: 0, gold: 0, science: 4, culture: 0, faith: 0 }, description: '推动科技研究，相邻山脉或雨林有科技加成' },
  COMMERCIAL_HUB: { name: '商业中心', icon: '💰', yieldBonus: { food: 0, production: 0, gold: 6, science: 0, culture: 0, faith: 0 }, description: '生成大量金币，相邻河流或港口有金币加成' },
  THEATER: { name: '剧院广场', icon: '🎭', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 4, faith: 0 }, description: '弘扬文明文化与巨作，相邻奇观有文化加成' },
  INDUSTRIAL: { name: '工业区', icon: '🏭', yieldBonus: { food: 0, production: 4, gold: 0, science: 0, culture: 0, faith: 0 }, description: '极大提升产能，相邻矿山或水渠有生产力加成' },
  ENCAMPMENT: { name: '军营', icon: '🛡️', yieldBonus: { food: 0, production: 2, gold: 0, science: 0, culture: 0, faith: 0 }, description: '训练军事单位并提供强大的防御战壕' },
  HOLY_SITE: { name: '圣地', icon: '⛩️', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 4 }, description: '积累信仰值，创造创世宗教与大预言家' },
  ENTERTAINMENT: { name: '娱乐中心', icon: '🎪', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0, amenities: 2 }, description: '提升城市宜居度，维持市民忠诚度' },
  AQUEDUCT: { name: '水渠', icon: '🌊', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0, housing: 4 }, description: '从淡水源或山脉引入干净水源' },
  SPACEPORT: { name: '航天中心', icon: '🚀', yieldBonus: { food: 0, production: 2, gold: 0, science: 2, culture: 0, faith: 0 }, description: '发射太空探索火箭，走向科技胜利' },
  WONDER_PYRAMIDS: { name: '金字塔 (奇观)', icon: '📐', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 1, faith: 0 }, description: '古埃及奇观，使所有建造者增加1次使用次数' },
  WONDER_COLOSSEUM: { name: '罗马斗兽场 (奇观)', icon: '🏛️', yieldBonus: { food: 0, production: 0, gold: 0, science: 0, culture: 2, faith: 0, amenities: 3 }, description: '古罗马奇观，为周围6格内的城市提供宜居度和文化' },
};

export interface UnitInfo {
  name: string;
  icon: string;
  combat: number;
  movement: number;
}

export const UNIT_DATA: Record<UnitType, UnitInfo> = {
  NONE: { name: '无', icon: '', combat: 0, movement: 0 },
  SETTLER: { name: '开拓者', icon: '🚩', combat: 0, movement: 2 },
  BUILDER: { name: '建造者', icon: '🔨', combat: 0, movement: 2 },
  WARRIOR: { name: '勇士', icon: '⚔️', combat: 20, movement: 2 },
  CROSSBOWMAN: { name: '弩手', icon: '🏹', combat: 40, movement: 2 },
  KNIGHT: { name: '骑士', icon: '♞', combat: 50, movement: 4 },
  TANK: { name: '坦克', icon: '🛡️', combat: 80, movement: 5 },
};

/**
 * Calculate total yield for a tile
 */
export function calculateTileYields(tile: TileData): Yields {
  const result: Yields = { food: 0, production: 0, gold: 0, science: 0, culture: 0, faith: 0, housing: 0, amenities: 0 };

  // Base terrain
  const terrain = TERRAIN_DATA[tile.terrain];
  if (terrain) {
    result.food += terrain.baseYield.food;
    result.production += terrain.baseYield.production;
    result.gold += terrain.baseYield.gold;
    result.science += terrain.baseYield.science;
    result.culture += terrain.baseYield.culture;
    result.faith += terrain.baseYield.faith;
  }

  // Hill add
  if (tile.isHill && tile.terrain !== 'MOUNTAIN' && tile.terrain !== 'OCEAN' && tile.terrain !== 'COAST') {
    result.production += 1;
  }

  // Feature
  const feature = FEATURE_DATA[tile.feature];
  if (feature) {
    result.food += feature.yieldBonus.food;
    result.production += feature.yieldBonus.production;
    result.gold += feature.yieldBonus.gold;
    result.science += feature.yieldBonus.science;
    result.culture += feature.yieldBonus.culture;
    result.faith += feature.yieldBonus.faith;
  }

  // Resource
  const resource = RESOURCE_DATA[tile.resource];
  if (resource) {
    result.food += resource.yieldBonus.food;
    result.production += resource.yieldBonus.production;
    result.gold += resource.yieldBonus.gold;
    result.science += resource.yieldBonus.science;
    result.culture += resource.yieldBonus.culture;
    result.faith += resource.yieldBonus.faith;
    if (resource.yieldBonus.amenities) {
      result.amenities = (result.amenities || 0) + resource.yieldBonus.amenities;
    }
  }

  // Improvement
  const improvement = IMPROVEMENT_DATA[tile.improvement];
  if (improvement) {
    result.food += improvement.yieldBonus.food;
    result.production += improvement.yieldBonus.production;
    result.gold += improvement.yieldBonus.gold;
    result.science += improvement.yieldBonus.science;
    result.culture += improvement.yieldBonus.culture;
    result.faith += improvement.yieldBonus.faith;
    if (improvement.yieldBonus.housing) {
      result.housing = (result.housing || 0) + improvement.yieldBonus.housing;
    }
  }

  // District
  const district = DISTRICT_DATA[tile.district];
  if (district) {
    result.food += district.yieldBonus.food;
    result.production += district.yieldBonus.production;
    result.gold += district.yieldBonus.gold;
    result.science += district.yieldBonus.science;
    result.culture += district.yieldBonus.culture;
    result.faith += district.yieldBonus.faith;
    if (district.yieldBonus.housing) {
      result.housing = (result.housing || 0) + district.yieldBonus.housing;
    }
    if (district.yieldBonus.amenities) {
      result.amenities = (result.amenities || 0) + district.yieldBonus.amenities;
    }
  }

  return result;
}

/**
 * Generate Procedural Hex Maps (Earth, Pangaea, Archipelago, Highlands)
 */
export function generatePresetMap(presetName: 'EARTH' | 'PANGAEA' | 'ARCHIPELAGO' | 'HIGHLANDS', cols = 18, rows = 14): TileData[] {
  const tiles: TileData[] = [];

  for (let r = 0; r < rows; r++) {
    for (let q = 0; q < cols; q++) {
      // Offset hex coordinate conversion
      const axialQ = q - Math.floor(r / 2);
      const axialR = r;
      const id = `${axialQ},${axialR}`;

      // Normalized coordinates
      const nx = q / (cols - 1);
      const ny = r / (rows - 1);

      let terrain: TerrainType = 'GRASSLAND';
      let isHill = false;
      let feature: FeatureType = 'NONE';
      let resource: ResourceType = 'NONE';
      let improvement: ImprovementType = 'NONE';
      let district: DistrictType = 'NONE';
      let unit: UnitType = 'NONE';
      let ownerId: string | undefined = undefined;
      let cityName: string | undefined = undefined;
      let districtName: string | undefined = undefined;
      let freshWater = false;
      let rivers = [false, false, false, false, false, false];
      let appeal = 1;
      let elevation = 1;

      // Seed noise simulation
      const noise1 = Math.sin(nx * 12.5 + ny * 8.2) * Math.cos(nx * 6.1 - ny * 15.3);
      const noise2 = Math.cos(nx * 20.1 + ny * 22.4) * Math.sin(nx * 10.3 + ny * 5.7);
      const combined = (noise1 + noise2) / 2;

      if (presetName === 'EARTH') {
        // Earth layout approximation
        // Polar top & bottom = Snow / Tundra
        if (ny < 0.12 || ny > 0.88) {
          terrain = combined > 0.1 ? 'MOUNTAIN' : combined > -0.2 ? 'SNOW' : 'TUNDRA';
          elevation = terrain === 'MOUNTAIN' ? 3 : 1;
        }
        // Oceans & Seas
        else if (
          (nx < 0.15 && ny > 0.2 && ny < 0.8) || // Atlantic
          (nx > 0.82 && ny > 0.2 && ny < 0.8) || // Pacific
          (nx > 0.45 && nx < 0.58 && ny > 0.55 && ny < 0.75) // Indian ocean
        ) {
          terrain = (nx < 0.17 || nx > 0.8) ? 'COAST' : 'OCEAN';
          elevation = 0;
        }
        // Eurasia & China (center-right)
        else if (nx >= 0.55 && nx <= 0.8 && ny >= 0.2 && ny <= 0.5) {
          if (nx > 0.68 && ny > 0.35) { // China region
            terrain = combined > 0.3 ? 'GRASSLAND' : combined > 0 ? 'PLAINS' : 'GRASSLAND';
            if (combined > 0.25) isHill = true;
            if (nx === 0.72 && ny === 0.42) {
              district = 'CITY_CENTER';
              cityName = '西安';
              ownerId = 'CHINA';
              districtName = '西安';
              freshWater = true;
            } else if (nx === 0.72 && ny === 0.35) {
              district = 'CAMPUS';
              ownerId = 'CHINA';
              districtName = '岳麓书院';
            } else if (nx === 0.75 && ny === 0.42) {
              improvement = 'GREAT_WALL';
              resource = 'SILK';
              ownerId = 'CHINA';
            } else if (nx === 0.78 && ny === 0.45) {
              terrain = 'MOUNTAIN';
              feature = 'WONDER_EVEREST';
              elevation = 3;
            } else {
              if (combined < -0.1) feature = 'WOODS';
              if (combined > 0.15) resource = 'RICE';
            }
          } else if (nx < 0.65 && ny < 0.35) { // Europe
            terrain = 'PLAINS';
            if (nx === 0.60 && ny === 0.3) {
              district = 'CITY_CENTER';
              cityName = '伦敦';
              ownerId = 'ENGLAND';
            }
          } else { // Central Asia / Himalayas
            terrain = combined > 0.1 ? 'MOUNTAIN' : 'TUNDRA';
            elevation = terrain === 'MOUNTAIN' ? 3 : 1;
          }
        }
        // Americas (Left side)
        else if (nx >= 0.2 && nx <= 0.42 && ny >= 0.25 && ny <= 0.75) {
          if (ny < 0.45) {
            terrain = 'PLAINS';
            if (nx === 0.3 && ny === 0.35) {
              district = 'CITY_CENTER';
              cityName = '华盛顿';
              ownerId = 'AMERICA';
            } else {
              resource = combined > 0 ? 'IRON' : 'HORSES';
            }
          } else { // South America
            terrain = 'GRASSLAND';
            feature = 'RAINFOREST';
            if (nx === 0.38 && ny === 0.65) {
              feature = 'WONDER_RORAIMA';
              terrain = 'MOUNTAIN';
            }
          }
        }
        // North Africa & Sahara (Center bottom-middle)
        else if (nx >= 0.45 && nx <= 0.58 && ny >= 0.38 && ny <= 0.55) {
          terrain = 'DESERT';
          if (nx === 0.52 && ny === 0.48) {
            feature = 'WONDER_SAHARA';
          } else if (nx === 0.55 && ny === 0.42) {
            district = 'CITY_CENTER';
            cityName = '开罗';
            ownerId = 'EGYPT';
          } else {
            if (combined > 0.2) feature = 'OASIS';
          }
        } else {
          // Default land / water
          terrain = combined > 0.1 ? 'GRASSLAND' : combined > -0.2 ? 'COAST' : 'OCEAN';
          elevation = terrain === 'OCEAN' ? 0 : 1;
        }
      } else if (presetName === 'PANGAEA') {
        // Continuous landmass in center, ocean ring
        const distFromCenter = Math.hypot(nx - 0.5, ny - 0.5);
        if (distFromCenter > 0.4) {
          terrain = distFromCenter > 0.44 ? 'OCEAN' : 'COAST';
          elevation = 0;
        } else {
          if (ny < 0.2) terrain = 'TUNDRA';
          else if (ny > 0.8) terrain = 'SNOW';
          else if (combined > 0.25) terrain = 'MOUNTAIN';
          else if (combined > 0.1) terrain = 'PLAINS';
          else if (combined < -0.1) terrain = 'DESERT';
          else terrain = 'GRASSLAND';

          if (combined > 0.15 && terrain !== 'MOUNTAIN') isHill = true;
          elevation = terrain === 'MOUNTAIN' ? 3 : isHill ? 2 : 1;

          if (terrain === 'DESERT' && combined < -0.2) feature = 'OASIS';
          if (terrain === 'GRASSLAND' && combined > 0.05) feature = 'WOODS';
          if (terrain === 'PLAINS' && combined < -0.05) feature = 'RAINFOREST';

          if (q === 8 && r === 6) {
            district = 'CITY_CENTER';
            cityName = '长安';
            ownerId = 'CHINA';
            unit = 'SETTLER';
          }
        }
      } else if (presetName === 'ARCHIPELAGO') {
        // Scattering of small islands
        if (combined > 0.15) {
          terrain = combined > 0.35 ? 'PLAINS' : 'GRASSLAND';
          if (combined > 0.38) terrain = 'MOUNTAIN';
          elevation = terrain === 'MOUNTAIN' ? 3 : 1;
          if (combined > 0.2) resource = 'FISH';
        } else if (combined > -0.1) {
          terrain = 'COAST';
          elevation = 0;
          if (combined < -0.05) feature = 'REEF';
        } else {
          terrain = 'OCEAN';
          elevation = 0;
        }
      } else { // HIGHLANDS
        // Mountainous high terrain with valleys and rivers
        if (combined > 0.2) {
          terrain = 'MOUNTAIN';
          elevation = 3;
        } else if (combined > 0.05) {
          terrain = 'PLAINS';
          isHill = true;
          elevation = 2;
          feature = 'WOODS';
        } else if (combined < -0.15) {
          terrain = 'LAKE';
          elevation = 0;
        } else {
          terrain = 'GRASSLAND';
          elevation = 1;
          freshWater = true;
        }
      }

      // Generate realistic resource scattering if none
      if (resource === 'NONE' && terrain !== 'OCEAN' && terrain !== 'MOUNTAIN') {
        if (terrain === 'GRASSLAND') {
          if (combined > 0.2) resource = 'WHEAT';
          else if (combined < -0.2) resource = 'SHEEP';
          else if (combined > 0.3) resource = 'SILK';
        } else if (terrain === 'PLAINS') {
          if (combined > 0.22) resource = 'IRON';
          else if (combined < -0.22) resource = 'HORSES';
          else if (combined > 0.32) resource = 'DIAMONDS';
        } else if (terrain === 'DESERT') {
          if (combined > 0.25) resource = 'OIL';
          else if (combined < -0.2) resource = 'CITRUS';
        } else if (terrain === 'COAST') {
          if (combined > 0.1) resource = 'FISH';
        }
      }

      // Rivers random assignment on some land borders
      if (terrain !== 'OCEAN' && terrain !== 'MOUNTAIN') {
        if (Math.sin(q * 3 + r * 5) > 0.6) {
          freshWater = true;
          rivers[0] = true;
          rivers[1] = true;
        }
      }

      // Appeal rating calculation
      const featStr = feature as string;
      if (terrain === 'MOUNTAIN' || featStr === 'WOODS' || featStr === 'OASIS' || featStr.startsWith('WONDER')) {
        appeal = 3; // Breathtaking
      } else if (terrain === 'DESERT' || featStr === 'MARSH') {
        appeal = -1; // Disgusting
      } else {
        appeal = 1; // Charming
      }

      tiles.push({
        q: axialQ,
        r: axialR,
        id,
        terrain,
        isHill,
        feature,
        resource,
        resourceDiscovered: true,
        improvement,
        district,
        districtName,
        unit,
        unitOwnerId: ownerId,
        ownerId,
        cityName,
        fogStatus: 'VISIBLE',
        rivers,
        freshWater,
        appeal,
        elevation,
      });
    }
  }

  return tiles;
}
