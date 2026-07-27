/**
 * Spore Fungal Surge Data Presets & World Generators
 */

import { SporeTileData, SkillNode, GlobalPlayerState } from '../types/spore';
import { TerrainType, FeatureType, ResourceType } from '../types/civ';

export const INITIAL_PLAYER_STATE: GlobalPlayerState = {
  legacySpores: 200, // Seed legacy spores
  speedupMemoryLevel: 1, // Lv 1 (-1s / tap)
  highestSpeedupLevel: 5,
  dailySignInDays: [true, false, false, false, false, false, false],
  lastSignInDate: new Date().toISOString().split('T')[0],
  dailySupply: {
    currentDay: 1,
    lastClaimDate: '',
    hasClaimedToday: false,
  },
  activeCampaign: null,
};

export const SKILL_TREE_DATA: SkillNode[] = [
  // Level 0 Core
  {
    id: 'root',
    name: '菌落意志',
    level: 0,
    parentId: null,
    hq: 0,
    hr: 0,
    dnaCost: 0,
    baseTimeSeconds: 0,
    description: '核心菌落集合意识。生命的起点与终局。',
    category: 'core',
    unlocked: true,
    icon: '🧠',
    effectText: '开启觉醒，允许向周边六边形格进行初步探索。',
  },

  // Level 1 Root Nodes (1 DNA, 30s)
  {
    id: 'ext_digest',
    name: '外消化酶',
    level: 1,
    parentId: 'root',
    hq: 0,
    hr: -1, // Top
    dnaCost: 1,
    baseTimeSeconds: 30,
    description: '向体外分泌酶液，先分解复杂有机物再吸收，建立资源基质分解循环。',
    category: 'digest',
    unlocked: false,
    icon: '🧪',
    effectText: '解锁【基质分解循环】。可从可利用基质中持续获取局内能量。',
  },
  {
    id: 'fruiting',
    name: '子实体原基',
    level: 1,
    parentId: 'root',
    hq: -1,
    hr: 1, // Bottom-Left
    dnaCost: 1,
    baseTimeSeconds: 30,
    description: '形成子实体与菌囊，集中释放孢子并引导群落结构成熟。',
    category: 'fruiting',
    unlocked: false,
    icon: '🍄',
    effectText: '解锁【成熟与喷发】。覆盖达标后可形成子实体，跨格弹射孢子。',
  },
  {
    id: 'secondary_metab',
    name: '次生代谢',
    level: 1,
    parentId: 'root',
    hq: 1,
    hr: 0, // Bottom-Right
    dnaCost: 1,
    baseTimeSeconds: 30,
    description: '产生色素、气味与鲜味感知化合物，改变局部压力并调控宿主接触。',
    category: 'metabolism',
    unlocked: false,
    icon: '💧',
    effectText: '解锁【代谢产物调控】。提升对干旱/冷冻环境的适应力。',
  },

  // Level 2 Nodes (5 DNA, 150s)
  {
    id: 'digest_efficient',
    name: '高效分解',
    level: 2,
    parentId: 'ext_digest',
    hq: -1,
    hr: -1,
    dnaCost: 5,
    baseTimeSeconds: 150,
    description: '优化几丁质酶与纤维素酶的配比，大幅提升腐殖层与死木分解率。',
    category: 'digest',
    unlocked: false,
    icon: '⚡',
    effectText: '基质转化速率提升 100%，极大地缩短资源处理周期。',
  },
  {
    id: 'digest_symbiotic',
    name: '共生养分交换',
    level: 2,
    parentId: 'ext_digest',
    hq: 1,
    hr: -2,
    dnaCost: 5,
    baseTimeSeconds: 150,
    description: '与植物根系建立共生菌根网络，以矿物与水换取光合糖分。',
    category: 'symbiosis',
    unlocked: false,
    icon: '🌿',
    effectText: '在【植物群落】格中扎根速度加快 50%，且不降低植物活力。',
  },
  {
    id: 'fruiting_burst',
    name: '爆囊孢子',
    level: 2,
    parentId: 'fruiting',
    hq: -2,
    hr: 2,
    dnaCost: 5,
    baseTimeSeconds: 150,
    description: '利用气压爆破将子实体孢子弹射至更远六边形目标。',
    category: 'fruiting',
    unlocked: false,
    icon: '💥',
    effectText: '允许跳跃 1 个间隔格建立【新生菌落】。',
  },
  {
    id: 'fruiting_edible',
    name: '可食性传播',
    level: 2,
    parentId: 'fruiting',
    hq: -1,
    hr: 2,
    dnaCost: 5,
    baseTimeSeconds: 150,
    description: '散发可口气味吸引动物群落摄取子实体，借助肠道随其移动扩散。',
    category: 'fruiting',
    unlocked: false,
    icon: '🍎',
    effectText: '自动接轨【动物群落】迁徙路线，随其移动自动播种。',
  },
  {
    id: 'metab_pigment',
    name: '防御色素',
    level: 2,
    parentId: 'secondary_metab',
    hq: 2,
    hr: -1,
    dnaCost: 5,
    baseTimeSeconds: 150,
    description: '产生深色黑色素与抗紫外线化合物，抵御环境毒素与杀菌剂。',
    category: 'metabolism',
    unlocked: false,
    icon: '🛡️',
    effectText: '人类【清除部队】对菌落覆盖率的削减速度降低 40%。',
  },
  {
    id: 'metab_aroma',
    name: '感知与鲜味',
    level: 2,
    parentId: 'secondary_metab',
    hq: 2,
    hr: 1,
    dnaCost: 5,
    baseTimeSeconds: 150,
    description: '释放谷氨酸与感知引诱分子，降低周边人类警戒与清除意愿。',
    category: 'dominance',
    unlocked: false,
    icon: '✨',
    effectText: '相邻城市的【警戒提升速度】降低 30%。',
  },

  // Level 3 Nodes (25 DNA, 750s)
  {
    id: 'alien_decomposition',
    name: '外星生态分解',
    level: 3,
    parentId: 'digest_efficient',
    hq: -2,
    hr: -1,
    dnaCost: 25,
    baseTimeSeconds: 750,
    description: '强行改写有机分子的化学键，把整片区域转变为高效分解核心。',
    category: 'extinction',
    unlocked: false,
    icon: '☣️',
    effectText: '允许对已同化目标进行彻底分解，瞬间获取 10 点 DNA。',
  },
  {
    id: 'perception_synch',
    name: '神经感知同步',
    level: 3,
    parentId: 'metab_aroma',
    hq: 3,
    hr: 0,
    dnaCost: 25,
    baseTimeSeconds: 750,
    description: '通过气雾状神经递质与城市人类大脑建立低频谐振，停止其抵抗。',
    category: 'dominance',
    unlocked: false,
    icon: '🧠',
    effectText: '使目标城市的【研究所】停止研发反制项目 300 秒。',
  },
];

/**
 * Generate standard Hexagon Map for Spore World Campaign
 */
export function generateSporeWorldMap(cols = 16, rows = 12, landingTileId = '5,5'): SporeTileData[] {
  const tiles: SporeTileData[] = [];

  const plantNames = ['蕨类苔藓群落', '古老栎木群落', '巨型棕榈群落', '高山针叶群落', '草原黑麦群落'];
  const animalNames = ['野桦鹿群', '迁徙草羊群', '山地飞鸟群', '沼泽蜥蜴群', '地下鼠穴群'];
  const localFungiNames = ['普通木腐真菌', '荧光鬼笔真菌', '红菇腐生真菌', '高寒地衣真菌'];
  const extremeFungiNames = ['强酸嗜极真菌', '耐盐碱耐旱真菌', '冰核冻土真菌', '深海高压真菌'];
  const cityNames = ['新安堡城', '苍穹铁城', '黎明港城', '极光要塞', '钢铁中心'];

  // Parse landing tile coordinates
  const [lq, lr] = landingTileId.split(',').map(Number);

  for (let r = 0; r < rows; r++) {
    for (let q = 0; q < cols; q++) {
      const axialQ = q - Math.floor(r / 2);
      const axialR = r;
      const id = `${axialQ},${axialR}`;

      const nx = q / (cols - 1);
      const ny = r / (rows - 1);

      let terrain: TerrainType = 'GRASSLAND';
      let isHill = false;
      let feature: FeatureType = 'NONE';
      let resource: ResourceType = 'NONE';
      let temperature = 20; // Deg C
      let humidity = 60;   // %
      let substrate = '腐殖质壤土';

      // Climate bands based on latitude
      if (ny < 0.15 || ny > 0.85) {
        terrain = ny < 0.08 || ny > 0.92 ? 'SNOW' : 'TUNDRA';
        temperature = -15;
        humidity = 30;
        substrate = '冻土冰层';
      } else if (nx > 0.4 && nx < 0.6 && ny > 0.4 && ny < 0.6) {
        terrain = 'DESERT';
        temperature = 38;
        humidity = 10;
        substrate = '极旱风化沙层';
      } else if (nx < 0.18 || nx > 0.82) {
        terrain = nx < 0.1 ? 'OCEAN' : 'COAST';
        temperature = 18;
        humidity = 95;
        substrate = '沉积泥沙';
      } else if ((nx > 0.22 && nx < 0.38) || (nx > 0.62 && nx < 0.78)) {
        terrain = (q + r) % 3 === 0 ? 'PLAINS' : 'GRASSLAND';
        if ((q * 7 + r * 13) % 5 === 0) isHill = true;
      }

      // Feature assignment
      if (terrain === 'GRASSLAND' && (q * 3 + r * 2) % 4 === 0) feature = 'WOODS';
      if (terrain === 'PLAINS' && (q * 5 + r * 3) % 5 === 0) feature = 'RAINFOREST';

      // City Center Placement
      const isCity = (q === 3 && r === 2) || (q === 10 && r === 4) || (q === 6 && r === 8);
      let cityThreat = undefined;
      if (isCity) {
        terrain = 'PLAINS';
        feature = 'NONE';
        const cityName = cityNames[(q + r) % cityNames.length];
        cityThreat = {
          name: cityName,
          alertLevel: 20,
          garrison: 300 + (q * 10),
          spawnProgress: 15,
          instituteProject: '广谱几丁质抑制剂 A-1',
          instituteProgress: 35,
        };
      }

      // Removal Troop Placement near cities
      const hasTroop = (q === 4 && r === 2) || (q === 9 && r === 4);
      let removalTroop = undefined;
      if (hasTroop) {
        removalTroop = {
          id: `troop_${q}_${r}`,
          name: '第3巡逻清除分队',
          strength: 45,
          sourceCity: '新安堡城',
          targetQ: axialQ,
          targetR: axialR,
          currentQ: axialQ,
          currentR: axialR,
          moveTimerSeconds: 12,
        };
      }

      // Communities
      const plantCommunity = terrain !== 'OCEAN' && terrain !== 'SNOW' ? {
        name: plantNames[(q * 3 + r) % plantNames.length],
        discovered: 'genus' as const,
        biomass: 60 + ((q * 11) % 35),
        role: '光合糖分供给, 根系基质',
      } : undefined;

      const animalCommunity = terrain !== 'OCEAN' && (q * 2 + r) % 3 === 0 ? {
        name: animalNames[(q + r * 4) % animalNames.length],
        discovered: 'unknown' as const,
        population: 120 + ((r * 19) % 200),
        route: '季风迁徙路线, 孢子携带',
      } : undefined;

      const localFungi = terrain !== 'OCEAN' ? {
        name: localFungiNames[(q * 2 + r * 5) % localFungiNames.length],
        trait: '低温保水菌丝网',
        status: 'competing' as const,
      } : undefined;

      const extremeFungi = (terrain === 'SNOW' || terrain === 'DESERT') ? {
        name: extremeFungiNames[(q + r) % extremeFungiNames.length],
        trait: terrain === 'SNOW' ? '冰核结晶耐冻性' : '极端失水休眠性',
        resistance: terrain === 'SNOW' ? '抗-20°C低温' : '抗 45°C高温强碱',
      } : undefined;

      // Landing tile center logic
      let fungalStatus: SporeTileData['fungalStatus'] = 'unseen';
      let coverage = 0;
      let isColonyNexus = false;
      let colonyNexusInfo = undefined;

      if (!isNaN(lq) && !isNaN(lr) && axialQ === lq && axialR === lr) {
        fungalStatus = 'rooted';
        coverage = 100;
        isColonyNexus = true;
        colonyNexusInfo = {
          name: '始祖菌落中枢',
          level: 1,
          dnaYieldPerTurn: 2,
          hyphaeRange: 2,
          sclerotiaBiomass: 85,
          fruitingBodyCount: 3,
          assimilatedHostType: '古根真菌与原生基质',
        };
      } else if (!isNaN(lq) && !isNaN(lr) && Math.hypot(axialQ - lq, axialR - lr) <= 1.8) {
        fungalStatus = 'surveyed';
        coverage = 0;
      }

      tiles.push({
        q: axialQ,
        r: axialR,
        id,
        terrain,
        isHill,
        feature,
        resource,
        fungalStatus,
        coverage,
        isColonyNexus,
        colonyNexusInfo,
        plantCommunity,
        animalCommunity,
        localFungi,
        extremeFungi,
        isCityCenter: isCity,
        cityThreat,
        removalTroop,
        temperature,
        humidity,
        substrate,
      });
    }
  }

  return tiles;
}
