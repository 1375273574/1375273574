/**
 * Civilization VI Hex Map Simulator Types
 */

export type TerrainType =
  | 'GRASSLAND'      // 草地
  | 'PLAINS'         // 平原
  | 'DESERT'         // 沙漠
  | 'TUNDRA'         // 冻土
  | 'SNOW'           // 冰雪
  | 'COAST'          // 近海
  | 'OCEAN'          // 深海
  | 'LAKE'           // 湖泊
  | 'MOUNTAIN';      // 山脉

export type FeatureType =
  | 'NONE'
  | 'WOODS'          // 森林
  | 'RAINFOREST'     // 雨林
  | 'MARSH'          // 沼泽
  | 'OASIS'          // 绿洲
  | 'FLOODPLAINS'    // 冲积平原
  | 'GEOTHERMAL'     // 地热裂缝
  | 'REEF'           // 珊瑚礁
  | 'VOLCANO'        // 火山
  | 'WONDER_EVEREST' // 珠穆朗玛峰
  | 'WONDER_RORAIMA' // 罗赖马山
  | 'WONDER_REEF'    // 大堡礁
  | 'WONDER_SAHARA'; // 撒哈拉之眼

export type ResourceCategory = 'BONUS' | 'LUXURY' | 'STRATEGIC' | 'NONE';

export type ResourceType =
  | 'NONE'
  // 附加资源 (Bonus)
  | 'WHEAT'          // 小麦
  | 'RICE'           // 大米
  | 'CATTLE'         // 牛
  | 'SHEEP'          // 羊
  | 'DEER'           // 鹿
  | 'FISH'           // 鱼
  | 'COPPER'         // 铜
  // 奢侈资源 (Luxury)
  | 'SILK'           // 丝绸
  | 'DIAMONDS'       // 钻石
  | 'SPICES'         // 香料
  | 'TEA'            // 茶叶
  | 'WINE'           // 葡萄酒
  | 'JADE'           // 玉石
  | 'CITRUS'         // 柑橘
  | 'MARBLE'         // 大理石
  // 战略资源 (Strategic)
  | 'HORSES'         // 马
  | 'IRON'           // 铁
  | 'NITER'          // 硝石
  | 'COAL'           // 煤
  | 'OIL'            // 石油
  | 'ALUMINUM'       // 铝
  | 'URANIUM';       // 铀

export type ImprovementType =
  | 'NONE'
  | 'FARM'           // 农场
  | 'MINE'           // 矿山
  | 'QUARRY'         // 采石场
  | 'PLANTATION'     // 种植园
  | 'LUMBER_MILL'    // 伐木场
  | 'CAMP'           // 猎场
  | 'FISHING_BOATS'  // 渔船
  | 'PASTURE'        // 牧场
  | 'OIL_WELL'       // 油井
  | 'OFFSHORE_RIG'   // 海上油井
  | 'FORT'           // 堡垒
  | 'GREAT_WALL'     // 长城 (特色改良)
  | 'SPHINX';        // 狮身人面像

export type DistrictType =
  | 'NONE'
  | 'CITY_CENTER'    // 城市中心
  | 'CAMPUS'         // 学院
  | 'COMMERCIAL_HUB' // 商业中心
  | 'THEATER'        // 剧院广场
  | 'INDUSTRIAL'     // 工业区
  | 'ENCAMPMENT'     // 军营
  | 'HOLY_SITE'      // 圣地
  | 'ENTERTAINMENT'  // 娱乐中心
  | 'AQUEDUCT'       // 渠化水渠
  | 'SPACEPORT'      // 航天中心
  | 'WONDER_PYRAMIDS'// 金字塔
  | 'WONDER_COLOSSEUM'; // 罗马斗兽场

export type UnitType =
  | 'NONE'
  | 'SETTLER'        // 开拓者
  | 'BUILDER'        // 建造者
  | 'WARRIOR'        // 勇士
  | 'CROSSBOWMAN'    // 弩手
  | 'KNIGHT'         // 骑士
  | 'TANK';          // 坦克

export interface Yields {
  food: number;        // 🌾 食物
  production: number;  // ⚙️ 生产力
  gold: number;        // 🪙 金币
  science: number;     // 🧪 科技
  culture: number;     // 🎨 文化
  faith: number;       // 🕊️ 信仰
  housing?: number;    // 🏠 住房
  amenities?: number;  // 🎪 宜居度
}

export type ViewMode = '3D_ISOMETRIC' | '2D_TOPDOWN' | '2D_STRATEGIC';

export type FogStatus = 'UNEXPLORED' | 'FOG' | 'VISIBLE';

export interface CivNation {
  id: string;
  name: string;        // e.g. 中国
  leader: string;      // e.g. 秦始皇
  icon: string;        // Emoji / Symbol
  primaryColor: string;
  secondaryColor: string;
}

export interface HexCoord {
  q: number; // Axial q coordinate
  r: number; // Axial r coordinate
}

export interface TileData extends HexCoord {
  id: string;
  terrain: TerrainType;
  isHill: boolean;
  feature: FeatureType;
  resource: ResourceType;
  resourceDiscovered: boolean;
  improvement: ImprovementType;
  district: DistrictType;
  districtName?: string;
  unit: UnitType;
  unitOwnerId?: string;
  ownerId?: string;       // Nation ID or City name
  cityName?: string;
  fogStatus: FogStatus;
  rivers: boolean[];      // 6 edge indices [NE, E, SE, SW, W, NW] for river segments
  freshWater: boolean;    // Has access to fresh water
  appeal: number;         // -3 to +5 (Breathtaking / Charming / Average / Disgusting)
  elevation: number;      // 0 = ocean, 1 = flat, 2 = hill, 3 = mountain
}

export interface MapSettings {
  showYields: boolean;
  showResources: boolean;
  showGrid: boolean;
  showFogOfWar: boolean;
  showFreshWater: boolean;
  showAppealHeatmap: boolean;
  showTerritoryBorders: boolean;
  viewMode: ViewMode;
  cameraPitch: number;    // Angle 20 - 90 deg
  cameraYaw: number;      // Rotation angle 0 - 360
  zoom: number;           // 0.5 - 2.5
  panX: number;
  panY: number;
}
