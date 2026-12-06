'use strict';

/**
 * ============================================================================
 * CONFIG: Defenders 2 - 360도 우주 행성 궤도 디펜스 밸런스 및 데이터
 * ============================================================================
 */
const CONFIG = {
  SPACE: {
    planetRadius: 54,
    innerRingRadius: 112,
    outerRingRadius: 184,
    innerSlots: 6,
    outerSlots: 12,
    nodeHitRadius: 27,
    blockCaptureRadius: 72,
    blockStandOff: 32,
    planetAutoRange: 148,
    planetAutoInterval: 1.45,
    planetAutoBaseDmg: 16
  },

  ECONOMY: {
    initialCost: 26,
    maxCost: 50,
    costRegenPerSec: 2.0,
    initialGold: 70,
    maxPartyUnits: 10,
    retreatRefundRatio: 0.5,
    waveClearHealRatio: 0.25
  },

  BASE: {
    initialMaxHp: 500,
    upgradeHpBonus: 180,
    upgradeHealRatio: 0.42,
    upgradeCostRegenBonus: 0.08,
    upgradeMaxCostBonus: 2,
    unitCapStepLevels: 10,
    maxExtraUnits: 8
  },

  HEROES: {
    aegis: {
      id: 'aegis',
      name: '이지스함',
      role: '궤도방벽·저지',
      emoji: '🛡️',
      color: '#38bdf8',
      cost: 11,
      maxHp: 580,
      atk: 28,
      def: 16,
      heal: 0,
      attackInterval: 1.08,
      range: 108,
      blockCount: 3,
      cleaveTargets: 1,
      armorPierce: 0.15,
      critChance: 0.06,
      critMultiplier: 1.5,
      preferredRing: 1
    },
    striker: {
      id: 'striker',
      name: '강습함',
      role: '근접·장갑관통',
      emoji: '⚔️',
      color: '#f43f5e',
      cost: 13,
      maxHp: 400,
      atk: 60,
      def: 10,
      heal: 0,
      attackInterval: 0.9,
      range: 158,
      blockCount: 2,
      cleaveTargets: 2,
      armorPierce: 0.35,
      critChance: 0.16,
      critMultiplier: 1.6,
      preferredRing: 1
    },
    railgun: {
      id: 'railgun',
      name: '레일건함',
      role: '원거리·치명저격',
      emoji: '🎯',
      color: '#4ade80',
      cost: 15,
      maxHp: 145,
      atk: 29,
      def: 2,
      heal: 0,
      attackInterval: 0.88,
      range: 345,
      blockCount: 1,
      cleaveTargets: 1,
      armorPierce: 0.05,
      critChance: 0.24,
      critMultiplier: 1.6,
      preferredRing: 0
    },
    repair: {
      id: 'repair',
      name: '수리함',
      role: '나노회복·지원',
      emoji: '✨',
      color: '#facc15',
      cost: 12,
      maxHp: 225,
      atk: 22,
      def: 4,
      heal: 56,
      attackInterval: 1.12,
      range: 310,
      blockCount: 1,
      cleaveTargets: 1,
      armorPierce: 0.2,
      critChance: 0.06,
      critMultiplier: 1.4,
      preferredRing: 0
    }
  },

  SKILLS: [
    {
      key: '1',
      heroId: 'aegis',
      name: '위상 보호막',
      icon: '🛡️',
      cooldown: 14,
      duration: 6,
      damageReduction: 0.55,
      bonusBlock: 2,
      instantHealRatio: 0.28,
      desc: '이지스함 선체 회복 + 6초간 피해감소·저지+2'
    },
    {
      key: '2',
      heroId: 'striker',
      name: 'EMP 충격파',
      icon: '💥',
      cooldown: 12,
      radius: 210,
      damageMultiplier: 3.1,
      stunDuration: 1.8,
      desc: '강습함 주변 광역 플라즈마 충격 + 1.8초 마비'
    },
    {
      key: '3',
      heroId: 'railgun',
      name: '유도 미사일',
      icon: '🚀',
      cooldown: 13,
      rangeBonus: 145,
      damageMultiplier: 2.65,
      slowDuration: 3.6,
      slowRatio: 0.45,
      maxTargetsPerUnit: 6,
      desc: '전방위 사거리 확장 일제 미사일 + 추진기 둔화'
    },
    {
      key: '4',
      heroId: 'repair',
      name: '행성 나노재생',
      icon: '🌟',
      cooldown: 16,
      healMultiplier: 3.3,
      baseRepair: 70,
      buffDuration: 5,
      atkSpeedBonus: 0.25,
      desc: '전 함대 대회복 + 행성 쉴드 복구 + 연사속도 업'
    }
  ],

  SYNERGIES: [
    {
      id: 'vanguard',
      name: '🛡️⚔️ 궤도 봉쇄선',
      required: ['aegis', 'striker'],
      bonuses: { meleeHpMult: 0.2, meleeDefAdd: 5 },
      desc: '이지스함+강습함: 근접 함선 최대체력 +20%, 방어력 +5'
    },
    {
      id: 'strike',
      name: '⚔️🎯 집중 포화',
      required: ['striker', 'railgun'],
      bonuses: { globalAtkMult: 0.18 },
      desc: '강습함+레일건함: 모든 아군 함선 공격력 +18%'
    },
    {
      id: 'bastion',
      name: '🛡️✨ 성간 요새',
      required: ['aegis', 'repair'],
      bonuses: { healMult: 0.25, aegisBlockAdd: 1 },
      desc: '이지스함+수리함: 수리량 +25%, 이지스함 저지 수 +1'
    },
    {
      id: 'overdrive',
      name: '🎯✨ 초광속 조준',
      required: ['railgun', 'repair'],
      bonuses: { globalAtkSpeedMult: 0.15, cooldownHaste: 0.15 },
      desc: '레일건함+수리함: 연사속도 +15%, 스킬 쿨타임 가속 +15%'
    },
    {
      id: 'armada',
      name: '👑 완전 은하함대',
      required: ['aegis', 'striker', 'railgun', 'repair'],
      bonuses: { globalAtkMult: 0.15, globalHpMult: 0.15, costRegenMult: 0.25 },
      desc: '4함종 모두 배치: 공/체 +15%, 에너지 회복 +25%'
    }
  ],

  UPGRADES: {
    maxLevel: 100,
    heroBaseCost: 75,
    heroCostStep: 32,
    quadFactor: 0.025,
    hpGrowthPerLv: 0.16,
    atkGrowthPerLv: 0.16,
    healGrowthPerLv: 0.19,
    defGrowthPerLv: 2.2,
    baseUpgradeCost: 80,
    baseCostStep: 34
  },

  ENEMIES: {
    raider: {
      id: 'raider',
      name: '스카웃 약탈정',
      emoji: '🛸',
      color: '#4ade80',
      radius: 15,
      maxHp: 165,
      atk: 23,
      def: 2,
      speed: 58,
      range: 34,
      attackInterval: 0.92,
      blockWeight: 1,
      rangedResist: 0,
      baseDamage: 30,
      goldReward: 11,
      costReward: 1.0
    },
    corsair: {
      id: 'corsair',
      name: '커세어 강습함',
      emoji: '🚀',
      color: '#fb923c',
      radius: 19,
      maxHp: 400,
      atk: 36,
      def: 8,
      speed: 42,
      range: 38,
      attackInterval: 1.15,
      blockWeight: 1,
      rangedResist: 0.22,
      baseDamage: 45,
      goldReward: 16,
      costReward: 1.4
    },
    sniper_drone: {
      id: 'sniper_drone',
      name: '스나이퍼 해적정',
      emoji: '🛰️',
      color: '#cbd5e1',
      radius: 16,
      maxHp: 245,
      atk: 34,
      def: 4,
      speed: 40,
      range: 245,
      attackInterval: 1.28,
      blockWeight: 1,
      rangedResist: 0.1,
      baseDamage: 35,
      goldReward: 15,
      costReward: 1.3
    },
    interceptor: {
      id: 'interceptor',
      name: '팬텀 요격기',
      emoji: '✈️',
      color: '#38bdf8',
      radius: 14,
      maxHp: 205,
      atk: 31,
      def: 2,
      speed: 82,
      range: 30,
      attackInterval: 0.82,
      blockWeight: 1,
      rangedResist: 0.12,
      baseDamage: 32,
      goldReward: 14,
      costReward: 1.1
    },
    dread_hulk: {
      id: 'dread_hulk',
      name: '중장갑 해적 순양함',
      emoji: '🚢',
      color: '#a855f7',
      radius: 23,
      maxHp: 1100,
      atk: 60,
      def: 16,
      speed: 28,
      range: 42,
      attackInterval: 1.55,
      blockWeight: 2,
      rangedResist: 0.45,
      baseDamage: 85,
      goldReward: 32,
      costReward: 2.5
    },
    jammer_ship: {
      id: 'jammer_ship',
      name: '네뷸라 포격함',
      emoji: '📡',
      color: '#c084fc',
      radius: 18,
      maxHp: 395,
      atk: 55,
      def: 6,
      speed: 35,
      range: 270,
      attackInterval: 1.38,
      blockWeight: 1,
      rangedResist: 0.15,
      baseDamage: 50,
      goldReward: 24,
      costReward: 1.8
    },
    rammer: {
      id: 'rammer',
      name: '버서커 충각함',
      emoji: '⚡',
      color: '#fb7185',
      radius: 20,
      maxHp: 690,
      atk: 75,
      def: 10,
      speed: 60,
      range: 38,
      attackInterval: 0.9,
      blockWeight: 1,
      rangedResist: 0.2,
      baseDamage: 65,
      goldReward: 28,
      costReward: 2.0
    },
    iron_frigate: {
      id: 'iron_frigate',
      name: '아이언클라드 전함',
      emoji: '⚓',
      color: '#94a3b8',
      radius: 23,
      maxHp: 1440,
      atk: 70,
      def: 28,
      speed: 31,
      range: 42,
      attackInterval: 1.4,
      blockWeight: 2,
      rangedResist: 0.55,
      baseDamage: 95,
      goldReward: 38,
      costReward: 2.8
    },
    boss_krag: {
      id: 'boss_krag',
      isBoss: true,
      name: '아이언 크러셔 (크라그 선장)',
      emoji: '☠️',
      color: '#10b981',
      radius: 30,
      maxHp: 2750,
      atk: 66,
      def: 14,
      speed: 24,
      range: 48,
      attackInterval: 1.35,
      skillType: 'repairPulse',
      skillInterval: 6.2,
      skillRadius: 175,
      skillDamage: 46,
      selfHealRatio: 0.08,
      blockWeight: 3,
      rangedResist: 0.35,
      baseDamage: 200,
      goldReward: 150,
      costReward: 5.5
    },
    boss_wraith: {
      id: 'boss_wraith',
      isBoss: true,
      name: '레이스 캐리어 (유령 제독)',
      emoji: '👻',
      color: '#8b5cf6',
      radius: 30,
      maxHp: 3700,
      atk: 74,
      def: 16,
      speed: 22,
      range: 245,
      attackInterval: 1.32,
      skillType: 'carrierLaunch',
      skillInterval: 7.0,
      skillRadius: 230,
      allyHealRatio: 0.14,
      summonList: ['sniper_drone', 'interceptor'],
      blockWeight: 3,
      rangedResist: 0.3,
      baseDamage: 240,
      goldReward: 220,
      costReward: 6.5
    },
    boss_nova: {
      id: 'boss_nova',
      isBoss: true,
      name: '솔라 노바 (초신성 전함)',
      emoji: '☀️',
      color: '#f97316',
      radius: 32,
      maxHp: 5250,
      atk: 92,
      def: 22,
      speed: 23,
      range: 52,
      attackInterval: 1.35,
      skillType: 'solarNova',
      skillInterval: 5.8,
      skillRadius: 215,
      skillDamage: 80,
      blockWeight: 3,
      rangedResist: 0.4,
      baseDamage: 300,
      goldReward: 310,
      costReward: 7.5
    },
    boss_leviathan: {
      id: 'boss_leviathan',
      isBoss: true,
      name: '아비스 레비아탄 (심우주 거신함)',
      emoji: '🌌',
      color: '#06b6d4',
      radius: 34,
      maxHp: 6650,
      atk: 102,
      def: 25,
      speed: 24,
      range: 240,
      attackInterval: 1.3,
      skillType: 'gravityBeam',
      skillInterval: 5.5,
      skillRadius: 235,
      skillDamage: 90,
      blockWeight: 3,
      rangedResist: 0.35,
      baseDamage: 360,
      goldReward: 420,
      costReward: 9.0
    },
    boss_emperor: {
      id: 'boss_emperor',
      isBoss: true,
      name: '블랙홀 디스트로이어 (해적 황제)',
      emoji: '🕳️',
      color: '#e11d48',
      radius: 36,
      maxHp: 8400,
      atk: 116,
      def: 30,
      speed: 22,
      range: 56,
      attackInterval: 1.25,
      skillType: 'orbitalBarrage',
      skillInterval: 5.2,
      skillRadius: 225,
      skillDamage: 102,
      meteorCount: 3,
      meteorDamage: 88,
      blockWeight: 4,
      rangedResist: 0.42,
      baseDamage: 450,
      goldReward: 560,
      costReward: 11.0
    }
  },

  CHAPTERS: [
    { chapter: 1, name: '외곽 소행성대 습격', midBoss: 'boss_krag', finalBoss: 'boss_krag' },
    { chapter: 2, name: '유령 성운의 매복', midBoss: 'boss_krag', finalBoss: 'boss_wraith' },
    { chapter: 3, name: '적색 거성 화염 항로', midBoss: 'boss_wraith', finalBoss: 'boss_nova' },
    { chapter: 4, name: '암흑 물질 단층 지대', midBoss: 'boss_nova', finalBoss: 'boss_leviathan' },
    { chapter: 5, name: '강철 해적단 우주 요새', midBoss: 'boss_leviathan', finalBoss: 'boss_emperor' },
    { chapter: 6, name: '망령 함대의 워프 미궁', midBoss: 'boss_wraith', finalBoss: 'boss_nova' },
    { chapter: 7, name: '초신성 잔해 폭풍권', midBoss: 'boss_nova', finalBoss: 'boss_leviathan' },
    { chapter: 8, name: '사건의 지평선 포위전', midBoss: 'boss_leviathan', finalBoss: 'boss_emperor' },
    { chapter: 9, name: '해적 제국 황실 성계', midBoss: 'boss_nova', finalBoss: 'boss_leviathan' },
    { chapter: 10, name: '블랙홀 중심부 최종 결전', midBoss: 'boss_leviathan', finalBoss: 'boss_emperor' }
  ],

  WAVES: [],

  AUDIO: {
    masterVolume: 0.52,
    bgmVolume: 0.14,
    sfxVolume: 0.4,
    normalBpm: 126,
    bossBpm: 150,
    calmBpm: 88,
    minHitSfxIntervalMs: 65
  },

  LORE: {
    storyTitle: '🌌 에테리아 성계 수호전 - 작전 브리핑',
    storyText:
      '은하 외곽의 마지막 푸른 생명의 혹성 「에테리아(Aetheria)」가 은하 해적 연합의 대규모 침공을 받고 있습니다! 사방 360도 워프 게이트에서 몰려오는 해적 우주선과 5대 기함 보스들이 행성의 에너지 쉴드를 무너뜨리려 합니다. 사령관인 당신은 행성 주위의 2중 방어 궤도(내부 6거점 · 외부 12거점)에 4종의 첨단 방어 함선을 전략적으로 배치하고 육성해, 총 10섹터 100단계의 해적 공세로부터 행성을 지켜내야 합니다!',
    heroGuides: {
      aegis: {
        title: '궤도 방벽 · 이지스 방어함',
        bio: '외부 궤도에서 중력 견인 빔으로 접근하는 해적선을 포박하는 철벽 탱커 함선입니다.',
        mechanics:
          '높은 선체 내구도와 방어력, 기본 저지 수 3을 보유해 주변 반경에 접근한 해적선을 중력 빔으로 강제 정지시키고 행성 침투를 차단합니다.',
        growth: '15레벨마다 기본 저지 수 +1 (최대 9척 저지) · 25/50/75레벨 장갑·위상 링·에너지 윙 진화'
      },
      striker: {
        title: '근접 파괴 · 블레이드 강습함',
        bio: '고출력 플라즈마 블레이드로 중장갑 해적 순양함을 단숨에 절단하는 근접 화력함입니다.',
        mechanics:
          '넓은 근접 사거리(158)와 동시 다중 타격(기본 2척), 장갑 관통 35%를 갖춰 레이저 저항이 높은 순양함·아이언클라드 전함 격파에 필수입니다.',
        growth: '20레벨마다 동시 타격 대상 +1 (최대 6척) · 25/50/75레벨 트윈 블레이드·오라·윙 진화'
      },
      railgun: {
        title: '초장거리 저격 · 레일건 저격함',
        bio: '내부 궤도에서 360도 전방위를 커버하며 초고속 전자기 탄환으로 해적선을 저격합니다.',
        mechanics:
          '긴 사거리(345)와 높은 치명타 확률로 사방 어디서 오는 적이든 즉시 요격합니다. 선체가 약하므로 외부 궤도의 이지스함·강습함과 조합하세요.',
        growth: '레벨업 시 사거리·치명타 지속 증가 · 25/50/75레벨 듀얼 레일·타겟팅 오라·윙 진화'
      },
      repair: {
        title: '함대 지원 · 나노 수리함',
        bio: '손상된 아군 함선에 나노 드론 광선을 발사해 전선을 유지하는 핵심 지원함입니다.',
        mechanics:
          '사거리 내 내구도 비율이 가장 낮은 아군 함선을 자동 우선 수리하며, 아군이 모두 완충 상태면 방어력 20%를 관통하는 이온 탄환으로 지원 사격합니다.',
        growth: '30/60/90레벨 달성 시 동시 수리 대상 +1척 증가 (최대 4척 동시 회복) · 외형 진화'
      }
    },
    enemyGuides: {
      raider: { role: '고속 약탈정', desc: '빠른 속도로 사방에서 몰려오는 해적 정찰선입니다. 비어 있는 방향을 빠르게 돌파합니다.' },
      corsair: { role: '근접 강습함 · 원거리저항 22%', desc: '튼튼한 선체와 레이저 편향 장갑을 지닌 주력 해적선입니다.' },
      sniper_drone: { role: '원거리 플라즈마 저격정', desc: '사거리 245에서 아군 함선을 포격하며 행성으로 접근합니다.' },
      interceptor: { role: '초고속 기습 요격기', desc: '매우 빠른 추진력으로 외부 궤도 저지 수를 순식간에 소모시키는 교란기입니다.' },
      dread_hulk: { role: '중장갑 순양함 · 원거리저항 45%', desc: '저지 수 2를 차지하고 원거리 피해를 45% 경감합니다. 강습함의 관통 화력이 효과적입니다.' },
      jammer_ship: { role: '장거리 이온 포격함', desc: '사거리 270에서 강력한 이온 포격을 퍼부으며 전진합니다. 수리함과 집중 포화로 제압하세요.' },
      rammer: { role: '고화력 돌격 충각함', desc: '빠른 속도와 매서운 근접 화력으로 외부 궤도 방어선을 압박합니다.' },
      iron_frigate: { role: '철벽 중장갑 전함 · 원거리저항 55%', desc: '높은 방어력과 중장갑으로 원거리 피해를 55% 막아냅니다. 강습함 배치와 EMP 스킬이 핵심입니다.' },
      boss_krag: { role: '1섹터 보스 · 자가수리 & EMP', desc: '주기적으로 최대 내구도의 8%를 자가 수리하고 주변에 EMP 충격파를 방출합니다.' },
      boss_wraith: { role: '2섹터 보스 · 함재기 사출', desc: '원거리 암흑 빔과 함께 주변 해적선을 수리하고 스나이퍼·요격기를 즉시 사출합니다.' },
      boss_nova: { role: '3섹터 보스 · 초신성 노바', desc: '넓은 반경에 강력한 플라즈마 노바 폭발을 일으킵니다. 수리함 [4] 나노재생으로 대응하세요.' },
      boss_leviathan: { role: '4섹터 보스 · 중력자 빔', desc: '장거리 포격과 광역 중력자 충격파를 날리는 심우주 거신함입니다.' },
      boss_emperor: { role: '최종 대보스 · 궤도 폭격', desc: '저지 수 4가 필요하며 광역 중력파와 아군 함선 위 다중 어뢰 폭격(3발)을 퍼붓습니다.' }
    }
  }
};

// 100단계(10섹터 x 10웨이브) 성간 캠페인 데이터 생성
(function initHundredWaves() {
  const tacticNames = [
    '외곽 정찰 습격',
    '원거리 포격 진형',
    '중장갑 돌파 함대',
    '360° 기습 강습대',
    '중간 보스 기함전',
    '이온 포격 포위망',
    '버서커 충각 돌격',
    '철벽 순양함 편대',
    '친위 함대 총공세',
    '섹터 대보스 결전'
  ];

  for (let w = 1; w <= 100; w++) {
    const idx = w - 1;
    const chIdx = Math.floor(idx / 10);
    const stageInCh = idx % 10;
    const chapter = CONFIG.CHAPTERS[chIdx];
    const isMidBoss = w % 10 === 5;
    const isMajorBoss = w % 10 === 0;
    const isBossWave = isMidBoss || isMajorBoss;

    let pool;
    if (w === 1) {
      pool = ['raider', 'corsair', 'raider', 'sniper_drone', 'corsair'];
    } else if (w <= 3) {
      pool = ['raider', 'corsair', 'sniper_drone', 'interceptor', 'corsair', 'dread_hulk'];
    } else if (w <= 8) {
      pool = ['corsair', 'sniper_drone', 'interceptor', 'dread_hulk', 'jammer_ship', 'corsair'];
    } else if (w <= 18) {
      pool = ['interceptor', 'sniper_drone', 'dread_hulk', 'jammer_ship', 'rammer', 'iron_frigate'];
    } else if (w <= 35) {
      pool = ['interceptor', 'jammer_ship', 'rammer', 'dread_hulk', 'iron_frigate', 'rammer', 'jammer_ship'];
    } else {
      pool = ['interceptor', 'jammer_ship', 'rammer', 'iron_frigate', 'jammer_ship', 'iron_frigate', 'rammer', 'dread_hulk'];
    }

    const totalCount = Math.min(48, 12 + Math.floor(idx * 0.34) + (isBossWave ? 4 : 0));
    const enemies = [];
    for (let i = 0; i < totalCount; i++) {
      enemies.push(pool[(i * 3 + w) % pool.length]);
    }

    let title = `섹터 ${chapter.chapter}(${w}단계) · ${chapter.name} - ${tacticNames[stageInCh]}`;
    if (isMidBoss) {
      const bId = chapter.midBoss;
      enemies.splice(Math.floor(enemies.length * 0.45), 0, bId);
      if (w >= 55) enemies.splice(Math.floor(enemies.length * 0.75), 0, 'boss_krag');
      title = `⚠️ 섹터 ${chapter.chapter} 중간보스 · ${CONFIG.ENEMIES[bId].name}`;
    } else if (isMajorBoss) {
      const bId = chapter.finalBoss;
      enemies.splice(Math.floor(enemies.length * 0.5), 0, bId);
      if (w >= 40) enemies.splice(Math.floor(enemies.length * 0.3), 0, chapter.midBoss);
      if (w === 100) {
        enemies.splice(Math.floor(enemies.length * 0.2), 0, 'boss_wraith');
        enemies.splice(Math.floor(enemies.length * 0.4), 0, 'boss_nova');
        enemies.splice(Math.floor(enemies.length * 0.65), 0, 'boss_leviathan');
        title = '🔥 제100단계 최종 결전 · 해적 황제 & 은하 사천왕 기함';
      } else {
        title = `🚨 섹터 ${chapter.chapter} 대보스 · ${CONFIG.ENEMIES[bId].name}`;
      }
    }

    const spawnInterval = Math.max(0.45, Number((1.32 - idx * 0.009).toFixed(2)));
    const squadSize = w >= 15 ? 3 : w >= 2 ? 2 : 1;
    const baseClear = Math.round(95 + idx * 42 + Math.pow(idx, 1.58) * 5.8);
    const clearGold = isMajorBoss ? Math.round(baseClear * 1.45) : isMidBoss ? Math.round(baseClear * 1.22) : baseClear;

    CONFIG.WAVES.push({
      wave: w,
      isBossWave,
      title,
      spawnInterval,
      squadSize,
      clearGold,
      enemies
    });
  }
})();

const BOOKMARK_STORAGE_KEY = 'defenders2_bookmarks_v1';
const BOOKMARK_SLOT_COUNT = 3;
const HERO_ORDER = ['aegis', 'striker', 'railgun', 'repair'];

const SHOP_ITEMS = [
  {
    id: 'hpBoost',
    key: 'Q',
    icon: '❤️',
    name: '나노 선체 강화제',
    basePrice: 80,
    maxStack: 5,
    duration: 15,
    buffKey: 'hpBoostTimer',
    desc: '모든 함선 내구도 60% 즉시 회복 + 행성 쉴드 25% 복구 + 15초간 전 함선 최대체력 +35%'
  },
  {
    id: 'invincible',
    key: 'W',
    icon: '🛡️',
    name: '행성 절대 방어막',
    basePrice: 140,
    maxStack: 5,
    duration: 6,
    buffKey: 'invincibleTimer',
    desc: '6초간 모든 아군 함선과 에테리아 행성이 완전 무적 상태가 되어 피해를 전혀 받지 않습니다'
  },
  {
    id: 'frenzy',
    key: 'E',
    icon: '🔥',
    name: '오버드라이브 코어',
    basePrice: 110,
    maxStack: 5,
    duration: 8,
    buffKey: 'frenzyTimer',
    desc: '8초간 전 함선 공격력 +55%, 연사속도 +45%, 치명타 확률 +25% 폭발적 증폭'
  },
  {
    id: 'freeze',
    key: 'R',
    icon: '❄️',
    name: '극저온 정지장',
    basePrice: 120,
    maxStack: 5,
    duration: 4.5,
    buffKey: null,
    desc: '전장의 모든 해적선·보스를 4.5초간 완전 정지(마비)시키고 8.5초간 추진속도 40% 감속'
  },
  {
    id: 'manaSurge',
    key: 'T',
    icon: '⚡',
    name: '에너지 과충전 셀',
    basePrice: 70,
    maxStack: 5,
    duration: 10,
    buffKey: 'manaSurgeTimer',
    desc: '즉시 배치 에너지 +25 충전 + 10초간 에너지 자연 회복 속도 2배 가속'
  },
  {
    id: 'goldRush',
    key: 'Y',
    icon: '💎',
    name: '크레딧 부스터',
    basePrice: 95,
    maxStack: 5,
    duration: 15,
    buffKey: 'goldRushTimer',
    desc: '15초간 해적 격추 크레딧 2배 획득 + 모든 함대 액티브 스킬 쿨타임 즉시 50% 단축'
  }
];

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function getDistance(ax, ay, bx, by) {
  return Math.hypot(bx - ax, by - ay);
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// 18개 동심원 궤도 거점(내부 6개 + 외부 12개) 좌표 생성
const ORBIT_NODES = (function buildOrbitNodes() {
  const nodes = [];
  let idx = 0;
  for (let i = 0; i < CONFIG.SPACE.innerSlots; i++) {
    const angle = (i / CONFIG.SPACE.innerSlots) * Math.PI * 2 - Math.PI / 2;
    nodes.push({
      id: idx++,
      ring: 0,
      slot: i,
      angle,
      radius: CONFIG.SPACE.innerRingRadius,
      x: Math.cos(angle) * CONFIG.SPACE.innerRingRadius,
      y: Math.sin(angle) * CONFIG.SPACE.innerRingRadius
    });
  }
  for (let i = 0; i < CONFIG.SPACE.outerSlots; i++) {
    const angle = ((i + 0.5) / CONFIG.SPACE.outerSlots) * Math.PI * 2 - Math.PI / 2;
    nodes.push({
      id: idx++,
      ring: 1,
      slot: i,
      angle,
      radius: CONFIG.SPACE.outerRingRadius,
      x: Math.cos(angle) * CONFIG.SPACE.outerRingRadius,
      y: Math.sin(angle) * CONFIG.SPACE.outerRingRadius
    });
  }
  return nodes;
})();

/**
 * ============================================================================
 * Web Audio API 우주 신스 사운드 매니저 (외부 파일 없이 SF 효과음 + 우주 BGM 합성)
 * ============================================================================
 */
class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.outputNode = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;
    this.lastSfxTime = {};
    this.bgmStep = 0;
    this.bgmTimer = 0;
    this.bgmMode = 'normal';

    try {
      this.muted = window.localStorage && window.localStorage.getItem('defenders2_muted') === '1';
    } catch (_) {
      this.muted = false;
    }
  }

  unlock() {
    if (this.muted) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
        compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
        compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
        compressor.release.setValueAtTime(0.15, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(CONFIG.AUDIO.masterVolume, this.ctx.currentTime);
        compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
        this.outputNode = compressor;
        this.noiseBuffer = this.createNoiseBuffer(0.24);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      if (!this.unlocked && this.ctx) {
        const silentBuf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(this.ctx.destination);
        src.start(0);
        this.unlocked = true;
      }
    } catch (_) {}
  }

  createNoiseBuffer(durationSec) {
    const length = Math.floor(this.ctx.sampleRate * durationSec);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      if (window.localStorage) {
        window.localStorage.setItem('defenders2_muted', this.muted ? '1' : '0');
      }
    } catch (_) {}

    if (!this.muted) {
      this.unlock();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setValueAtTime(CONFIG.AUDIO.masterVolume, this.ctx.currentTime);
      }
      this.playTone(587.33, 880.0, 0.1, 'sine', 0.25, 0);
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    }
    return this.muted;
  }

  canPlaySfx(tag, minIntervalMs = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return false;
    if (minIntervalMs > 0) {
      const now = performance.now();
      if (now - (this.lastSfxTime[tag] || 0) < minIntervalMs) return false;
      this.lastSfxTime[tag] = now;
    }
    return true;
  }

  playTone(startFreq, endFreq, duration, type = 'triangle', volume = 0.3, delay = 0) {
    if (this.muted || !this.ctx || !this.outputNode || this.ctx.state !== 'running') return;
    try {
      const t0 = this.ctx.currentTime + delay;
      const t1 = t0 + duration;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, startFreq), t0);
      if (endFreq && endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t1);
      }

      const peak = Math.max(0.001, volume * CONFIG.AUDIO.sfxVolume);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(0.01, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, t1);

      osc.connect(gain);
      gain.connect(this.outputNode);
      osc.start(t0);
      osc.stop(t1 + 0.01);
    } catch (_) {}
  }

  playNoise(duration, filterFreq = 900, volume = 0.25, delay = 0) {
    if (this.muted || !this.ctx || !this.noiseBuffer || !this.outputNode || this.ctx.state !== 'running') return;
    try {
      const t0 = this.ctx.currentTime + delay;
      const t1 = t0 + duration;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, t0);

      const gain = this.ctx.createGain();
      const peak = Math.max(0.001, volume * CONFIG.AUDIO.sfxVolume);
      gain.gain.setValueAtTime(peak, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t1);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.outputNode);
      src.start(t0);
      src.stop(t1 + 0.01);
    } catch (_) {}
  }

  playSummon() {
    if (!this.canPlaySfx('summon', 40)) return;
    this.playTone(440, 660, 0.09, 'sine', 0.32, 0);
    this.playTone(660, 990, 0.14, 'triangle', 0.35, 0.07);
  }

  playRetreat() {
    if (!this.canPlaySfx('retreat', 40)) return;
    this.playTone(620, 340, 0.12, 'sine', 0.3, 0);
    this.playTone(340, 220, 0.14, 'triangle', 0.25, 0.08);
  }

  playPlasma(isCrit = false) {
    if (!this.canPlaySfx('plasma', CONFIG.AUDIO.minHitSfxIntervalMs)) return;
    this.playTone(isCrit ? 420 : 280, 90, 0.09, 'sawtooth', isCrit ? 0.38 : 0.24, 0);
    this.playNoise(0.055, isCrit ? 2200 : 1200, isCrit ? 0.3 : 0.18, 0);
    if (isCrit) {
      this.playTone(1100, 1480, 0.1, 'sine', 0.3, 0.02);
    }
  }

  playLaser() {
    if (!this.canPlaySfx('laser', CONFIG.AUDIO.minHitSfxIntervalMs)) return;
    this.playTone(980, 320, 0.07, 'sine', 0.22, 0);
  }

  playHeal() {
    if (!this.canPlaySfx('heal', 90)) return;
    this.playTone(660, 880, 0.1, 'sine', 0.22, 0);
    this.playTone(990, 1320, 0.13, 'sine', 0.2, 0.05);
  }

  playExplosion() {
    if (!this.canPlaySfx('explosion', 85)) return;
    this.playTone(140, 42, 0.16, 'sawtooth', 0.3, 0);
    this.playNoise(0.14, 700, 0.32, 0);
  }

  playSkill(key) {
    if (!this.canPlaySfx(`skill_${key}`, 100)) return;
    if (key === '1') {
      this.playTone(261.63, 392.0, 0.28, 'sine', 0.42, 0);
      this.playTone(523.25, 783.99, 0.34, 'triangle', 0.4, 0.06);
    } else if (key === '2') {
      this.playTone(210, 36, 0.34, 'sawtooth', 0.52, 0);
      this.playNoise(0.22, 950, 0.48, 0);
    } else if (key === '3') {
      for (let i = 0; i < 5; i++) {
        this.playTone(1100 - i * 80, 420, 0.07, 'triangle', 0.28, i * 0.045);
      }
      this.playNoise(0.16, 1900, 0.24, 0.04);
    } else if (key === '4') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, idx) => {
        this.playTone(n, n, 0.22, 'sine', 0.34, idx * 0.055);
      });
    }
  }

  playBossShockwave() {
    if (!this.canPlaySfx('bossWave', 200)) return;
    this.playTone(115, 34, 0.42, 'sawtooth', 0.5, 0);
    this.playNoise(0.22, 550, 0.45, 0);
  }

  playBaseHit() {
    if (!this.canPlaySfx('baseHit', 120)) return;
    this.playTone(150, 46, 0.24, 'square', 0.42, 0);
    this.playNoise(0.15, 520, 0.36, 0);
  }

  playUpgrade() {
    if (!this.canPlaySfx('upgrade', 50)) return;
    [440.0, 554.37, 659.25, 880.0].forEach((n, idx) => {
      this.playTone(n, n, 0.11, 'triangle', 0.34, idx * 0.05);
    });
  }

  playWaveStart(isBoss) {
    if (!this.canPlaySfx('waveStart', 150)) return;
    if (isBoss) {
      this.playTone(130.81, 110.0, 0.26, 'sawtooth', 0.42, 0);
      this.playTone(98.0, 82.41, 0.4, 'sawtooth', 0.46, 0.22);
    } else {
      this.playTone(329.63, 440.0, 0.14, 'triangle', 0.32, 0);
      this.playTone(440.0, 659.25, 0.24, 'sine', 0.36, 0.12);
    }
  }

  playWaveClear() {
    if (!this.canPlaySfx('waveClear', 200)) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((n, idx) => {
      this.playTone(n, n, 0.16, 'triangle', 0.38, idx * 0.08);
    });
  }

  playGameEnd(victory) {
    if (!this.canPlaySfx('gameEnd', 200)) return;
    if (victory) {
      const notes = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
      const delays = [0, 0.1, 0.2, 0.32, 0.42, 0.55];
      notes.forEach((n, idx) => {
        this.playTone(n, n, idx === 5 ? 0.45 : 0.14, 'triangle', 0.42, delays[idx]);
      });
    } else {
      [440.0, 392.0, 349.23, 261.63].forEach((n, idx) => {
        this.playTone(n, n * 0.94, 0.24, 'sawtooth', 0.34, idx * 0.16);
      });
    }
  }

  playError() {
    if (!this.canPlaySfx('error', 120)) return;
    this.playTone(190, 140, 0.09, 'sine', 0.24, 0);
  }

  updateBgm(rawDt, phase, paused, isBossWave) {
    if (this.muted || paused || phase === 'ended' || !this.ctx || this.ctx.state !== 'running') {
      return;
    }

    const nextMode = phase === 'intermission' ? 'calm' : isBossWave ? 'boss' : 'normal';
    if (nextMode !== this.bgmMode) {
      this.bgmMode = nextMode;
      this.bgmStep = 0;
    }

    const bpm =
      this.bgmMode === 'boss'
        ? CONFIG.AUDIO.bossBpm
        : this.bgmMode === 'calm'
          ? CONFIG.AUDIO.calmBpm
          : CONFIG.AUDIO.normalBpm;
    const stepDur = 60 / bpm / 2;

    this.bgmTimer -= Math.min(rawDt, 0.1);
    if (this.bgmTimer > 0) return;
    this.bgmTimer += stepDur;

    const bgmScale = CONFIG.AUDIO.bgmVolume / Math.max(0.01, CONFIG.AUDIO.sfxVolume);

    if (this.bgmMode === 'calm') {
      const melody = [392.0, 493.88, 587.33, 493.88, 440.0, 523.25, 392.0, 0];
      const bass = [130.81, 0, 146.83, 0, 164.81, 0, 130.81, 0];
      const idx = this.bgmStep % melody.length;
      if (melody[idx] > 0) this.playTone(melody[idx], melody[idx], stepDur * 0.9, 'sine', 0.52 * bgmScale, 0);
      if (bass[idx] > 0) this.playTone(bass[idx], bass[idx], stepDur * 0.9, 'triangle', 0.46 * bgmScale, 0);
    } else if (this.bgmMode === 'boss') {
      const melody = [
        329.63, 392.0, 329.63, 0, 493.88, 440.0, 392.0, 329.63,
        523.25, 0, 493.88, 440.0, 392.0, 329.63, 293.66, 329.63
      ];
      const bass = [
        82.41, 164.81, 82.41, 164.81, 98.0, 196.0, 82.41, 164.81,
        110.0, 220.0, 98.0, 196.0, 87.31, 174.61, 82.41, 123.47
      ];
      const idx = this.bgmStep % melody.length;
      if (melody[idx] > 0) this.playTone(melody[idx], melody[idx], stepDur * 0.72, 'sawtooth', 0.42 * bgmScale, 0);
      if (bass[idx] > 0) this.playTone(bass[idx], bass[idx], stepDur * 0.78, 'triangle', 0.72 * bgmScale, 0);
    } else {
      // 우주 신스 아르페지오
      const melody = [
        329.63, 0, 392.0, 440.0, 523.25, 0, 440.0, 392.0,
        349.23, 0, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0
      ];
      const bass = [
        110.0, 110.0, 130.81, 130.81, 146.83, 146.83, 130.81, 110.0,
        174.61, 174.61, 164.81, 164.81, 146.83, 146.83, 130.81, 110.0
      ];
      const idx = this.bgmStep % melody.length;
      if (melody[idx] > 0) this.playTone(melody[idx], melody[idx], stepDur * 0.78, 'triangle', 0.6 * bgmScale, 0);
      if (bass[idx] > 0) this.playTone(bass[idx], bass[idx], stepDur * 0.82, 'sine', 0.68 * bgmScale, 0);
    }

    this.bgmStep = (this.bgmStep + 1) % 16;
  }
}

/**
 * ============================================================================
 * 우주선 벡터 렌더링 유틸리티 (아군 방어 함선 & 은하 해적선 + 보스 기함)
 * ============================================================================
 */
function drawAllyShipGraphic(ctx, heroType, tier, nowSec, attackAnim, shieldActive) {
  const pulse = 0.5 + 0.5 * Math.sin(nowSec * 6);

  // 진화 등급 오라 (Lv.50+, Lv.75+)
  if (tier >= 2) {
    ctx.save();
    ctx.strokeStyle = tier >= 3 ? 'rgba(250, 204, 21, 0.55)' : 'rgba(56, 189, 248, 0.45)';
    ctx.lineWidth = tier >= 3 ? 2.2 : 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 21 + pulse * 2.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 추진기 불꽃 (후방 -X)
  ctx.fillStyle = tier >= 3 ? '#fde047' : '#38bdf8';
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.lineTo(-22 - pulse * 5, 0);
  ctx.lineTo(-14, 4);
  ctx.closePath();
  ctx.fill();

  if (heroType === 'aegis') {
    // 육각 중장갑 방벽함
    ctx.fillStyle = '#0f294a';
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(8, -14);
    ctx.lineTo(-12, -12);
    ctx.lineTo(-16, 0);
    ctx.lineTo(-12, 12);
    ctx.lineTo(8, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 중앙 에너지 코어
    ctx.fillStyle = '#7dd3fc';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // 전면 위상 방패 아크
    ctx.strokeStyle = shieldActive ? '#facc15' : '#60a5fa';
    ctx.lineWidth = shieldActive ? 3.5 : 2.2;
    ctx.beginPath();
    ctx.arc(4, 0, 17, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.stroke();

    if (tier >= 1) {
      ctx.strokeStyle = '#bae6fd';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, -15);
      ctx.lineTo(6, -16);
      ctx.moveTo(-6, 15);
      ctx.lineTo(6, 16);
      ctx.stroke();
    }
  } else if (heroType === 'striker') {
    // 전진익 블레이드 강습함
    const recoil = attackAnim > 0 ? 3 : 0;
    ctx.fillStyle = '#4c0519';
    ctx.strokeStyle = '#fb7185';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(19 + recoil, 0);
    ctx.lineTo(4, -7);
    ctx.lineTo(10, -16);
    ctx.lineTo(-13, -12);
    ctx.lineTo(-15, 0);
    ctx.lineTo(-13, 12);
    ctx.lineTo(10, 16);
    ctx.lineTo(4, 7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 플라즈마 블레이드 에지
    ctx.strokeStyle = tier >= 2 ? '#fde047' : '#fda4af';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(6, -15);
    ctx.lineTo(18 + recoil, -6);
    ctx.moveTo(6, 15);
    ctx.lineTo(18 + recoil, 6);
    ctx.stroke();

    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(-1, 0, 4.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (heroType === 'railgun') {
    // 듀얼 레일건 저격함
    const kick = attackAnim > 0 ? -3 : 0;
    ctx.fillStyle = '#064e3b';
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(-4, -13);
    ctx.lineTo(-15, -9);
    ctx.lineTo(-11, 0);
    ctx.lineTo(-15, 9);
    ctx.lineTo(-4, 13);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 듀얼 레일 포신
    ctx.fillStyle = '#86efac';
    ctx.fillRect(2 + kick, -5.5, 19, 3);
    ctx.fillRect(2 + kick, 2.5, 19, 3);
    if (tier >= 1) {
      ctx.fillStyle = '#fde047';
      ctx.fillRect(8 + kick, -1.3, 14, 2.6);
    }

    ctx.fillStyle = '#bbf7d0';
    ctx.beginPath();
    ctx.arc(-3, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 나노 수리 지원함 (링 코어형)
    ctx.fillStyle = '#422006';
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 회전하는 나노 링 아크
    ctx.save();
    ctx.rotate(nowSec * 2.2);
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 3; i++) {
      const a0 = (i * Math.PI * 2) / 3;
      ctx.beginPath();
      ctx.arc(0, 0, 16, a0, a0 + 0.9);
      ctx.stroke();
    }
    ctx.restore();

    // 십자 수리 코어
    ctx.fillStyle = '#4ade80';
    ctx.fillRect(-5.5, -2, 11, 4);
    ctx.fillRect(-2, -5.5, 4, 11);
  }

  // Lv.75+ 에너지 윙
  if (tier >= 3) {
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-8, -14);
    ctx.lineTo(-18, -22);
    ctx.moveTo(-8, 14);
    ctx.lineTo(-18, 22);
    ctx.stroke();
  }
}

function drawPirateShipGraphic(ctx, enemyId, color, radius, nowSec, isBoss) {
  const pulse = 0.5 + 0.5 * Math.sin(nowSec * 8);
  const r = radius;

  // 해적 추진기 불꽃 (후방 -X)
  ctx.fillStyle = isBoss ? '#fb7185' : '#f97316';
  ctx.beginPath();
  ctx.moveTo(-r * 0.72, -r * 0.28);
  ctx.lineTo(-r * (1.28 + pulse * 0.3), 0);
  ctx.lineTo(-r * 0.72, r * 0.28);
  ctx.closePath();
  ctx.fill();

  if (isBoss) {
    // 보스 거대 해적 기함
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.35 + pulse * 0.25;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#1f1224';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(r * 1.12, 0);
    ctx.lineTo(r * 0.55, -r * 0.45);
    ctx.lineTo(r * 0.22, -r * 0.92);
    ctx.lineTo(-r * 0.65, -r * 0.85);
    ctx.lineTo(-r * 0.92, -r * 0.35);
    ctx.lineTo(-r * 0.76, 0);
    ctx.lineTo(-r * 0.92, r * 0.35);
    ctx.lineTo(-r * 0.65, r * 0.85);
    ctx.lineTo(r * 0.22, r * 0.92);
    ctx.lineTo(r * 0.55, r * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 기함 양쪽 포대
    ctx.fillStyle = color;
    ctx.fillRect(r * 0.1, -r * 0.78, r * 0.55, r * 0.16);
    ctx.fillRect(r * 0.1, r * 0.62, r * 0.55, r * 0.16);

    // 중앙 리액터 코어
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(r * 0.08, 0, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(r * 0.08, 0, r * 0.18, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // 일반 해적선 8종 실루엣
  ctx.fillStyle = '#1b1426';
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;

  if (enemyId === 'interceptor' || enemyId === 'raider') {
    // 날렵한 삼각 해적 약탈정/요격기
    ctx.beginPath();
    ctx.moveTo(r * 1.12, 0);
    ctx.lineTo(-r * 0.78, -r * 0.86);
    ctx.lineTo(-r * 0.42, 0);
    ctx.lineTo(-r * 0.78, r * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (enemyId === 'dread_hulk' || enemyId === 'iron_frigate') {
    // 중장갑 순양함 / 아이언클라드 전함
    ctx.beginPath();
    ctx.moveTo(r * 0.98, -r * 0.32);
    ctx.lineTo(r * 0.98, r * 0.32);
    ctx.lineTo(r * 0.35, r * 0.86);
    ctx.lineTo(-r * 0.82, r * 0.75);
    ctx.lineTo(-r * 0.95, 0);
    ctx.lineTo(-r * 0.82, -r * 0.75);
    ctx.lineTo(r * 0.35, -r * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 중장갑 라인
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-r * 0.45, -r * 0.55);
    ctx.lineTo(r * 0.55, -r * 0.35);
    ctx.moveTo(-r * 0.45, r * 0.55);
    ctx.lineTo(r * 0.55, r * 0.35);
    ctx.stroke();
  } else if (enemyId === 'sniper_drone' || enemyId === 'jammer_ship') {
    // 원거리 해적 포격정 (포신 돌출형)
    ctx.beginPath();
    ctx.moveTo(r * 0.85, 0);
    ctx.lineTo(0, -r * 0.85);
    ctx.lineTo(-r * 0.85, -r * 0.35);
    ctx.lineTo(-r * 0.85, r * 0.35);
    ctx.lineTo(0, r * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.fillRect(r * 0.3, -2.5, r * 0.85, 5);
  } else {
    // 커세어 강습함 / 버서커 충각함 (쌍뿔 충각형)
    ctx.beginPath();
    ctx.moveTo(r * 1.15, -r * 0.35);
    ctx.lineTo(r * 0.48, 0);
    ctx.lineTo(r * 1.15, r * 0.35);
    ctx.lineTo(0, r * 0.9);
    ctx.lineTo(-r * 0.85, r * 0.52);
    ctx.lineTo(-r * 0.65, 0);
    ctx.lineTo(-r * 0.85, -r * 0.52);
    ctx.lineTo(0, -r * 0.9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // 해적선 콕핏 코어
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(r * 0.08, 0, Math.max(2.8, r * 0.22), 0, Math.PI * 2);
  ctx.fill();
}


/**
 * ============================================================================
 * Defenders2Game: 360도 행성 수호 우주 디펜스 메인 엔진
 * ============================================================================
 */
class Defenders2Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    this.dom = {
      appContainer: document.getElementById('appContainer'),
      waveText: document.getElementById('waveText'),
      waveSubText: document.getElementById('waveSubText'),
      baseHpBar: document.getElementById('baseHpBar'),
      baseHpText: document.getElementById('baseHpText'),
      costBar: document.getElementById('costBar'),
      costText: document.getElementById('costText'),
      goldText: document.getElementById('goldText'),
      unitCountText: document.getElementById('unitCountText'),
      synergyList: document.getElementById('synergyList'),
      shopBtn: document.getElementById('shopBtn'),
      bookmarkBtn: document.getElementById('bookmarkBtn'),
      menuBtn: document.getElementById('menuBtn'),
      fullscreenBtn: document.getElementById('fullscreenBtn'),
      soundBtn: document.getElementById('soundBtn'),
      speedBtn: document.getElementById('speedBtn'),
      pauseBtn: document.getElementById('pauseBtn'),
      retreatModeBtn: document.getElementById('retreatModeBtn'),
      heroCardsContainer: document.getElementById('heroCardsContainer'),
      skillCardsContainer: document.getElementById('skillCardsContainer'),
      activeBuffBanner: document.getElementById('activeBuffBanner'),
      potionQuickBar: document.getElementById('potionQuickBar'),
      battleToast: document.getElementById('battleToast'),
      resumeUpgradeModalBtn: document.getElementById('resumeUpgradeModalBtn'),
      upgradeModal: document.getElementById('upgradeModal'),
      upgradeModalTitle: document.getElementById('upgradeModalTitle'),
      upgradeModalReward: document.getElementById('upgradeModalReward'),
      modalGoldText: document.getElementById('modalGoldText'),
      upgradeList: document.getElementById('upgradeList'),
      upgradeBookmarkBtn: document.getElementById('upgradeBookmarkBtn'),
      upgradeShopBtn: document.getElementById('upgradeShopBtn'),
      inspectFieldBtn: document.getElementById('inspectFieldBtn'),
      nextWaveBtn: document.getElementById('nextWaveBtn'),
      gameMenuModal: document.getElementById('gameMenuModal'),
      menuTabs: document.getElementById('menuTabs'),
      menuTabContent: document.getElementById('menuTabContent'),
      menuTopCloseBtn: document.getElementById('menuTopCloseBtn'),
      menuResumeBookmarkBtn: document.getElementById('menuResumeBookmarkBtn'),
      closeMenuBtn: document.getElementById('closeMenuBtn'),
      shopModal: document.getElementById('shopModal'),
      shopGoldText: document.getElementById('shopGoldText'),
      shopItemList: document.getElementById('shopItemList'),
      closeShopBtn: document.getElementById('closeShopBtn'),
      bookmarkModal: document.getElementById('bookmarkModal'),
      bookmarkSlotList: document.getElementById('bookmarkSlotList'),
      bookmarkTopCloseBtn: document.getElementById('bookmarkTopCloseBtn'),
      closeBookmarkBtn: document.getElementById('closeBookmarkBtn'),
      gameEndModal: document.getElementById('gameEndModal'),
      endTitle: document.getElementById('endTitle'),
      endSummary: document.getElementById('endSummary'),
      endStats: document.getElementById('endStats'),
      endReturnBookmarkBtn: document.getElementById('endReturnBookmarkBtn'),
      endOpenBookmarksBtn: document.getElementById('endOpenBookmarksBtn'),
      restartBtn: document.getElementById('restartBtn')
    };

    this.toastTimer = null;
    this.lastTimestamp = performance.now();
    this.hoverNodeId = null;
    this.viewW = 1280;
    this.viewH = 480;
    this.dpr = 1;
    this.worldScale = 0.92;

    this.lastTapHeroId = null;
    this.lastTapTime = 0;
    this.menuOpen = false;
    this.shopOpen = false;
    this.bookmarkOpen = false;
    this.activeMenuTab = 'story';
    this.pausedBeforeMenu = false;
    this.pausedBeforeShop = false;
    this.pausedBeforeBookmark = false;
    this.hasStartedBattle = false;
    this.bookmarks = [null, null, null];
    this.sound = new SoundManager();

    this.stars = this.createStarfield(160);
    this.shootingStars = [];
    this.planetHitFlash = 0;
    this.screenShake = 0;
    this.planetAutoCooldown = 0.6;

    this.loadBookmarksFromStorage();
    this.resetState();
    this.bindEvents();
    this.syncSoundButton();
    this.syncFullscreenButton();
    this.handleViewportScale();
    this.openGameMenu('story', true);

    requestAnimationFrame((ts) => this.gameLoop(ts));
  }

  createStarfield(count) {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        nx: Math.random(),
        ny: Math.random(),
        size: 0.6 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.7,
        speed: 0.8 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        tint: i % 9 === 0 ? '#7dd3fc' : i % 13 === 0 ? '#fde68a' : i % 17 === 0 ? '#f0abfc' : '#ffffff'
      });
    }
    return arr;
  }

  resetState() {
    this.waveIndex = 0;
    this.phase = 'combat'; // 'combat' | 'intermission' | 'ended'
    this.paused = false;
    this.gameSpeed = 1;

    this.cost = CONFIG.ECONOMY.initialCost;
    this.maxCost = CONFIG.ECONOMY.maxCost;
    this.gold = CONFIG.ECONOMY.initialGold;

    this.levels = {
      aegis: 1,
      striker: 1,
      railgun: 1,
      repair: 1,
      base: 1
    };

    this.baseMaxHp = CONFIG.BASE.initialMaxHp;
    this.baseHp = this.baseMaxHp;

    this.selectedHeroId = 'aegis';
    this.retreatMode = false;

    this.heroes = [];
    this.enemies = [];
    this.projectiles = [];
    this.beams = [];
    this.effects = [];
    this.particles = [];
    this.floatingTexts = [];

    this.skillCooldowns = { '1': 0, '2': 0, '3': 0, '4': 0 };
    this.globalBuffs = { repairHasteTimer: 0 };

    this.potions = {};
    for (const item of SHOP_ITEMS) {
      this.potions[item.id] = 0;
    }
    this.potionBuffs = {
      hpBoostTimer: 0,
      invincibleTimer: 0,
      frenzyTimer: 0,
      manaSurgeTimer: 0,
      goldRushTimer: 0
    };

    this.activeSynergies = new Set();
    this.synergyMods = this.computeSynergyMods();

    this.totalKills = 0;
    this.totalGoldEarned = CONFIG.ECONOMY.initialGold;
    this.nextEntityId = 1;
    this.planetHitFlash = 0;
    this.screenShake = 0;

    this.dom.upgradeModal.classList.add('hidden');
    this.dom.gameEndModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');
    if (this.dom.gameMenuModal) this.dom.gameMenuModal.classList.add('hidden');
    if (this.dom.shopModal) this.dom.shopModal.classList.add('hidden');
    if (this.dom.bookmarkModal) this.dom.bookmarkModal.classList.add('hidden');

    this.menuOpen = false;
    this.shopOpen = false;
    this.bookmarkOpen = false;
    this.pausedBeforeMenu = false;
    this.pausedBeforeShop = false;
    this.pausedBeforeBookmark = false;
    this.dom.pauseBtn.innerHTML = '⏸<span class="btn-label"> 정지</span>';
    this.dom.pauseBtn.classList.remove('active-toggle');
    this.dom.speedBtn.textContent = '⏩ 1x';
    this.dom.speedBtn.classList.remove('active-toggle');

    this.startWave(0);
    this.renderStaticUI();
    this.syncBookmarkButtons();
    this.updateDynamicUI();
  }

  /**
   * ============================================================================
   * 좌표 변환 & 반응형 스케일
   * ============================================================================
   */
  handleViewportScale() {
    const wrapper = this.canvas.parentElement;
    if (!wrapper) return;

    const vv = window.visualViewport;
    const winW = vv ? Math.floor(vv.width) : window.innerWidth;
    const winH = vv ? Math.floor(vv.height) : window.innerHeight;
    document.documentElement.style.setProperty('--app-width', `${winW}px`);
    document.documentElement.style.setProperty('--app-height', `${winH}px`);

    const rect = wrapper.getBoundingClientRect();
    const cssW = Math.max(240, Math.floor(rect.width));
    const cssH = Math.max(180, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.viewW = cssW;
    this.viewH = cssH;
    this.dpr = dpr;
    this.worldScale = Math.min(cssW / 500, cssH / 460);

    const targetW = Math.floor(cssW * dpr);
    const targetH = Math.floor(cssH * dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
  }

  worldToScreen(wx, wy) {
    return {
      x: this.viewW * 0.5 + wx * this.worldScale,
      y: this.viewH * 0.5 + wy * this.worldScale
    };
  }

  screenToWorld(sx, sy) {
    return {
      x: (sx - this.viewW * 0.5) / this.worldScale,
      y: (sy - this.viewH * 0.5) / this.worldScale
    };
  }

  getCanvasWorldPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    return this.screenToWorld(sx, sy);
  }

  getOrbitNodeFromWorldPos(wx, wy) {
    let best = null;
    let bestDist = CONFIG.SPACE.nodeHitRadius + 9;
    for (const node of ORBIT_NODES) {
      const d = getDistance(wx, wy, node.x, node.y);
      if (d <= bestDist) {
        bestDist = d;
        best = node;
      }
    }
    return best;
  }

  getSpawnPosForAngle(angle) {
    const halfW = (this.viewW * 0.5) / this.worldScale;
    const halfH = (this.viewH * 0.5) / this.worldScale;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const dx = Math.abs(cos) > 0.001 ? halfW / Math.abs(cos) : 9999;
    const dy = Math.abs(sin) > 0.001 ? halfH / Math.abs(sin) : 9999;
    const edgeDist = Math.min(dx, dy);
    const spawnDist = clamp(edgeDist + 26, 265, 480);
    return {
      x: cos * spawnDist,
      y: sin * spawnDist
    };
  }

  /**
   * ============================================================================
   * 이벤트 바인딩
   * ============================================================================
   */
  bindEvents() {
    window.addEventListener('resize', () => this.handleViewportScale());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.handleViewportScale(), 80);
      setTimeout(() => this.handleViewportScale(), 320);
    });
    if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
      window.visualViewport.addEventListener('resize', () => this.handleViewportScale());
      window.visualViewport.addEventListener('scroll', () => this.handleViewportScale());
    }
    if (typeof document.addEventListener === 'function') {
      const onFsChange = () => {
        this.syncFullscreenButton();
        setTimeout(() => this.handleViewportScale(), 60);
      };
      document.addEventListener('fullscreenchange', onFsChange);
      document.addEventListener('webkitfullscreenchange', onFsChange);
    }
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this.resizeObserver = new ResizeObserver(() => this.handleViewportScale());
      this.resizeObserver.observe(this.canvas.parentElement);
    }

    const unlockAudio = () => this.sound.unlock();
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('mousedown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    this.dom.shopBtn.addEventListener('click', () => (this.shopOpen ? this.closeShopModal() : this.openShopModal()));
    this.dom.bookmarkBtn.addEventListener('click', () =>
      this.bookmarkOpen ? this.closeBookmarkModal() : this.openBookmarkModal()
    );
    this.dom.menuBtn.addEventListener('click', () =>
      this.menuOpen ? this.closeGameMenu() : this.openGameMenu(this.activeMenuTab, false)
    );
    this.dom.closeShopBtn.addEventListener('click', () => this.closeShopModal());
    this.dom.bookmarkTopCloseBtn.addEventListener('click', () => this.closeBookmarkModal());
    this.dom.closeBookmarkBtn.addEventListener('click', () => this.closeBookmarkModal());
    this.dom.upgradeBookmarkBtn.addEventListener('click', () => this.openBookmarkModal());
    this.dom.upgradeShopBtn.addEventListener('click', () => this.openShopModal());
    this.dom.menuTopCloseBtn.addEventListener('click', () => this.closeGameMenu());
    this.dom.closeMenuBtn.addEventListener('click', () => this.closeGameMenu());

    this.dom.menuResumeBookmarkBtn.addEventListener('click', () => {
      const latest = this.getLatestBookmarkSlot();
      if (latest !== -1) this.loadBookmark(latest);
      else this.openBookmarkModal();
    });
    this.dom.endReturnBookmarkBtn.addEventListener('click', () => {
      const latest = this.getLatestBookmarkSlot();
      if (latest !== -1) this.loadBookmark(latest);
    });
    this.dom.endOpenBookmarksBtn.addEventListener('click', () => this.openBookmarkModal());

    this.dom.menuTabs.addEventListener('click', (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('.menu-tab-btn') : null;
      if (!btn) return;
      this.renderGameMenuTab(btn.dataset.tab || 'story');
    });

    this.dom.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
    this.dom.soundBtn.addEventListener('click', () => {
      this.sound.toggleMute();
      this.syncSoundButton();
    });
    this.dom.speedBtn.addEventListener('click', () => {
      this.gameSpeed = this.gameSpeed === 1 ? 2 : 1;
      this.dom.speedBtn.textContent = `⏩ ${this.gameSpeed}x`;
      this.dom.speedBtn.classList.toggle('active-toggle', this.gameSpeed === 2);
    });
    this.dom.pauseBtn.addEventListener('click', () => this.togglePause());
    this.dom.retreatModeBtn.addEventListener('click', () => {
      this.retreatMode = !this.retreatMode;
      this.updateDynamicUI();
      this.showToast(
        this.retreatMode ? '🔄 회수 모드 ON: 회수할 궤도 함선을 클릭하세요.' : '회수 모드를 해제했습니다.'
      );
    });

    this.dom.inspectFieldBtn.addEventListener('click', () => {
      this.dom.upgradeModal.classList.add('hidden');
      this.dom.resumeUpgradeModalBtn.classList.remove('hidden');
      this.showToast('🛰️ 정비 모드: 궤도 함선을 추가 배치하거나 회수할 수 있습니다.');
    });

    this.dom.resumeUpgradeModalBtn.addEventListener('click', () => {
      this.dom.resumeUpgradeModalBtn.classList.add('hidden');
      this.openUpgradeModal(false);
    });

    this.dom.nextWaveBtn.addEventListener('click', () => {
      this.dom.upgradeModal.classList.add('hidden');
      this.dom.resumeUpgradeModalBtn.classList.add('hidden');
      this.startWave(this.waveIndex + 1);
    });

    this.dom.restartBtn.addEventListener('click', () => {
      this.resetState();
      this.showToast('🚀 에테리아 성계 방어 작전을 재개합니다!');
    });

    // 캔버스 마우스/터치 상호작용
    this.canvas.addEventListener('mousemove', (e) => {
      const pos = this.getCanvasWorldPos(e);
      const node = this.getOrbitNodeFromWorldPos(pos.x, pos.y);
      this.hoverNodeId = node ? node.id : null;
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoverNodeId = null;
    });

    this.canvas.addEventListener('click', (e) => {
      if (this.phase === 'ended' || this.menuOpen || this.shopOpen || this.bookmarkOpen) return;
      const pos = this.getCanvasWorldPos(e);
      const node = this.getOrbitNodeFromWorldPos(pos.x, pos.y);
      if (!node) return;

      const existing = this.getHeroAtNode(node.id);
      if (this.retreatMode) {
        if (existing) {
          this.retreatHeroAtNode(node.id);
        } else {
          this.showToast('회수할 함선이 없는 빈 궤도 거점입니다.');
        }
        return;
      }

      if (existing) {
        this.showToast(`이미 [${existing.name}]이 배치된 거점입니다. 우클릭으로 회수할 수 있습니다.`);
        return;
      }

      if (this.selectedHeroId) {
        this.deployHero(this.selectedHeroId, node.id);
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (this.phase === 'ended' || this.menuOpen || this.shopOpen || this.bookmarkOpen) return;
      const pos = this.getCanvasWorldPos(e);
      const node = this.getOrbitNodeFromWorldPos(pos.x, pos.y);
      if (node && this.getHeroAtNode(node.id)) {
        this.retreatHeroAtNode(node.id);
      }
    });

    // 키보드 단축키
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
        return;
      }

      const key = e.key;
      const lower = key.toLowerCase();

      if (key === 'Escape') {
        if (this.bookmarkOpen) { this.closeBookmarkModal(); return; }
        if (this.shopOpen) { this.closeShopModal(); return; }
        if (this.menuOpen) { this.closeGameMenu(); return; }
        if (this.retreatMode) {
          this.retreatMode = false;
          this.updateDynamicUI();
        }
        return;
      }

      if (lower === 'm') { this.sound.toggleMute(); this.syncSoundButton(); return; }
      if (lower === 'f') { this.toggleFullscreen(); return; }
      if (lower === 'h') { this.menuOpen ? this.closeGameMenu() : this.openGameMenu(this.activeMenuTab, false); return; }
      if (lower === 's') { this.shopOpen ? this.closeShopModal() : this.openShopModal(); return; }
      if (lower === 'b') { this.bookmarkOpen ? this.closeBookmarkModal() : this.openBookmarkModal(); return; }

      if (this.menuOpen || this.shopOpen || this.bookmarkOpen || this.phase === 'ended') return;

      if (key === ' ') {
        e.preventDefault();
        this.togglePause();
        return;
      }

      if (['1', '2', '3', '4'].includes(key)) {
        this.activateSkill(key);
        return;
      }

      const potionByKey = SHOP_ITEMS.find((item) => item.key.toLowerCase() === lower);
      if (potionByKey) {
        this.usePotion(potionByKey.id);
      }
    });
  }

  isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  syncFullscreenButton() {
    if (!this.dom.fullscreenBtn) return;
    const active = this.isFullscreenActive();
    this.dom.fullscreenBtn.textContent = active ? '⤢' : '⛶';
    this.dom.fullscreenBtn.classList.toggle('active-toggle', active);
  }

  toggleFullscreen() {
    try {
      if (this.isFullscreenActive()) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      } else {
        const el = document.documentElement;
        if (el.requestFullscreen) el.requestFullscreen();
        else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
      }
    } catch (_) {}
  }

  syncSoundButton() {
    if (!this.dom.soundBtn) return;
    this.dom.soundBtn.textContent = this.sound.muted ? '🔇' : '🔊';
    this.dom.soundBtn.classList.toggle('muted-toggle', this.sound.muted);
  }

  togglePause() {
    if (this.phase === 'ended') return;
    this.paused = !this.paused;
    this.dom.pauseBtn.innerHTML = this.paused
      ? '▶<span class="btn-label"> 재개</span>'
      : '⏸<span class="btn-label"> 정지</span>';
    this.dom.pauseBtn.classList.toggle('active-toggle', this.paused);
  }

  showToast(msg) {
    if (!this.dom.battleToast) return;
    this.dom.battleToast.textContent = msg;
    this.dom.battleToast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.dom.battleToast.classList.add('hidden');
    }, 2600);
  }

  /**
   * ============================================================================
   * 웨이브 & 해적 우주선 스폰 (사방 360도 워프 진입)
   * ============================================================================
   */
  startWave(index) {
    this.waveIndex = index;
    this.phase = 'combat';
    const waveCfg = CONFIG.WAVES[index];
    this.spawnQueue = [...waveCfg.enemies];
    this.currentSpawnInterval = waveCfg.spawnInterval;
    this.spawnTimer = 0.85;

    this.sound.playWaveStart(waveCfg.isBossWave);
    this.showToast(`🚨 WAVE ${waveCfg.wave} 개시: ${waveCfg.title}`);
    this.updateDynamicUI();
  }

  spawnNextEnemy(forcedType = null, forcedAngle = null, forcedPos = null) {
    const enemyType = forcedType || this.spawnQueue.shift();
    if (!enemyType) return null;
    const cfg = CONFIG.ENEMIES[enemyType];
    if (!cfg) return null;

    const wIdx = this.waveIndex;
    const hpScale = 1 + wIdx * 0.145 + Math.pow(wIdx, 1.56) * 0.012;
    const atkScale = 1 + wIdx * 0.115 + Math.pow(wIdx, 1.44) * 0.007;
    const defBonus = Math.floor(wIdx * 0.35);

    const angle = forcedAngle != null ? forcedAngle : Math.random() * Math.PI * 2;
    const pos = forcedPos ? { x: forcedPos.x, y: forcedPos.y } : this.getSpawnPosForAngle(angle);

    const enemy = {
      uid: this.nextEntityId++,
      type: enemyType,
      name: cfg.name,
      emoji: cfg.emoji,
      color: cfg.color,
      isBoss: Boolean(cfg.isBoss),
      radius: cfg.radius,
      x: pos.x,
      y: pos.y,
      angle: Math.atan2(-pos.y, -pos.x),
      maxHp: Math.round(cfg.maxHp * hpScale),
      hp: Math.round(cfg.maxHp * hpScale),
      atk: Math.round(cfg.atk * atkScale),
      def: cfg.def + defBonus,
      speed: cfg.speed,
      range: cfg.range,
      attackInterval: cfg.attackInterval,
      attackCooldown: 0.35,
      attackAnim: 0,
      blockWeight: cfg.blockWeight,
      rangedResist: cfg.rangedResist || 0,
      baseDamage: Math.round(cfg.baseDamage * (1 + wIdx * 0.04)),
      goldReward: Math.round(cfg.goldReward * (1 + wIdx * 0.11)),
      costReward: cfg.costReward,
      blockedById: null,
      stunTimer: 0,
      slowTimer: 0,
      slowRatio: 0,
      skillType: cfg.skillType || null,
      skillInterval: cfg.skillInterval || 0,
      skillTimer: cfg.skillInterval ? cfg.skillInterval * 0.72 : 0,
      skillCfg: cfg,
      atkScale
    };

    this.enemies.push(enemy);

    // 워프 게이트 진입 링 이펙트
    this.effects.push({
      type: 'ring',
      x: pos.x,
      y: pos.y,
      radius: 8,
      maxRadius: cfg.isBoss ? 68 : 34,
      color: cfg.isBoss ? '#f43f5e' : cfg.color,
      alpha: 0.85,
      duration: 0.45,
      elapsed: 0
    });

    return enemy;
  }

  /**
   * ============================================================================
   * 함선 스탯, 시너지, 궤도 배치/자동배치/회수
   * ============================================================================
   */
  getMaxPartyUnits() {
    const extra = Math.min(
      CONFIG.BASE.maxExtraUnits,
      Math.floor((this.levels.base - 1) / CONFIG.BASE.unitCapStepLevels)
    );
    return CONFIG.ECONOMY.maxPartyUnits + extra;
  }

  getHeroAtNode(nodeId) {
    return this.heroes.find((h) => h.nodeId === nodeId) || null;
  }

  computeHeroBaseStats(heroType) {
    const cfg = CONFIG.HEROES[heroType];
    const lv = this.levels[heroType] || 1;
    const lvOffset = lv - 1;
    const hpMult = 1 + lvOffset * CONFIG.UPGRADES.hpGrowthPerLv;
    const atkMult = 1 + lvOffset * CONFIG.UPGRADES.atkGrowthPerLv;
    const healMult = 1 + lvOffset * CONFIG.UPGRADES.healGrowthPerLv;

    let blockCount = cfg.blockCount;
    if (heroType === 'aegis') {
      blockCount += Math.min(6, Math.floor(lvOffset / 15));
    }

    let cleaveTargets = cfg.cleaveTargets;
    if (heroType === 'striker') {
      cleaveTargets += Math.min(4, Math.floor(lvOffset / 20));
    }

    let range = cfg.range;
    let critChance = cfg.critChance;
    if (heroType === 'railgun') {
      range += Math.min(90, Math.floor(lvOffset * 1.1));
      critChance = Math.min(0.65, cfg.critChance + lvOffset * 0.004);
    }

    let healTargets = 1;
    if (heroType === 'repair') {
      if (lv >= 90) healTargets = 4;
      else if (lv >= 60) healTargets = 3;
      else if (lv >= 30) healTargets = 2;
    }

    return {
      maxHp: Math.round(cfg.maxHp * hpMult),
      atk: Math.round(cfg.atk * atkMult),
      def: Math.round(cfg.def + lvOffset * CONFIG.UPGRADES.defGrowthPerLv),
      heal: Math.round(cfg.heal * healMult),
      range,
      attackInterval: cfg.attackInterval,
      blockCount,
      cleaveTargets,
      armorPierce: cfg.armorPierce,
      critChance,
      critMultiplier: cfg.critMultiplier,
      healTargets
    };
  }

  computeSynergyMods() {
    const deployedTypes = new Set(this.heroes.map((h) => h.type));
    const mods = {
      meleeHpMult: 0,
      meleeDefAdd: 0,
      globalAtkMult: 0,
      globalHpMult: 0,
      healMult: 0,
      aegisBlockAdd: 0,
      globalAtkSpeedMult: 0,
      cooldownHaste: 0,
      costRegenMult: 0
    };

    const nextActive = new Set();
    for (const syn of CONFIG.SYNERGIES) {
      if (syn.required.every((t) => deployedTypes.has(t))) {
        nextActive.add(syn.id);
        for (const [k, v] of Object.entries(syn.bonuses)) {
          mods[k] = (mods[k] || 0) + v;
        }
      }
    }
    this.activeSynergies = nextActive;
    return mods;
  }

  refreshAllHeroStats(healDelta = true) {
    this.synergyMods = this.computeSynergyMods();
    const hpBoostMult = this.potionBuffs && this.potionBuffs.hpBoostTimer > 0 ? 1.35 : 1;

    for (const hero of this.heroes) {
      const base = this.computeHeroBaseStats(hero.type);
      const isMelee = hero.type === 'aegis' || hero.type === 'striker';
      const nextMaxHp = Math.round(
        base.maxHp * (1 + this.synergyMods.globalHpMult + (isMelee ? this.synergyMods.meleeHpMult : 0)) * hpBoostMult
      );
      const hpDiff = nextMaxHp - hero.maxHp;

      hero.maxHp = nextMaxHp;
      if (healDelta && hpDiff > 0) {
        hero.hp = Math.min(hero.maxHp, hero.hp + hpDiff);
      } else {
        hero.hp = Math.min(hero.maxHp, hero.hp);
      }

      hero.atk = Math.round(base.atk * (1 + this.synergyMods.globalAtkMult));
      hero.def = base.def + (isMelee ? this.synergyMods.meleeDefAdd : 0);
      hero.heal = Math.round(base.heal * (1 + this.synergyMods.healMult));
      hero.range = base.range;
      hero.baseAttackInterval = base.attackInterval;
      hero.baseBlockCount = base.blockCount + (hero.type === 'aegis' ? this.synergyMods.aegisBlockAdd : 0);
      hero.cleaveTargets = base.cleaveTargets;
      hero.armorPierce = base.armorPierce;
      hero.critChance = base.critChance;
      hero.critMultiplier = base.critMultiplier;
      hero.healTargets = base.healTargets;
    }
  }

  deployHero(heroType, nodeId) {
    const cfg = CONFIG.HEROES[heroType];
    const node = ORBIT_NODES[nodeId];
    if (!cfg || !node) return false;

    if (this.getHeroAtNode(nodeId)) {
      this.sound.playError();
      this.showToast('이미 방어 함선이 배치된 궤도 거점입니다!');
      return false;
    }

    const maxUnits = this.getMaxPartyUnits();
    if (this.heroes.length >= maxUnits) {
      this.sound.playError();
      this.showToast(`최대 배치 함선(${maxUnits}척)에 도달했습니다! (행성 코어 강화 시 확장)`);
      return false;
    }

    if (this.cost < cfg.cost) {
      this.sound.playError();
      this.showToast(`배치 에너지가 부족합니다! (필요: ${cfg.cost})`);
      return false;
    }

    this.cost -= cfg.cost;
    const base = this.computeHeroBaseStats(heroType);

    const hero = {
      uid: this.nextEntityId++,
      type: heroType,
      name: cfg.name,
      emoji: cfg.emoji,
      color: cfg.color,
      nodeId,
      ring: node.ring,
      x: node.x,
      y: node.y,
      angle: node.angle,
      maxHp: base.maxHp,
      hp: base.maxHp,
      atk: base.atk,
      def: base.def,
      heal: base.heal,
      range: base.range,
      baseAttackInterval: base.attackInterval,
      attackCooldown: 0.15,
      attackAnim: 0,
      baseBlockCount: base.blockCount,
      cleaveTargets: base.cleaveTargets,
      armorPierce: base.armorPierce,
      critChance: base.critChance,
      critMultiplier: base.critMultiplier,
      healTargets: base.healTargets,
      shieldBuffTimer: 0
    };

    this.heroes.push(hero);
    this.refreshAllHeroStats(true);
    this.effects.push({
      type: 'ring',
      x: hero.x,
      y: hero.y,
      radius: 10,
      maxRadius: 46,
      color: cfg.color,
      alpha: 0.9,
      duration: 0.4,
      elapsed: 0
    });
    this.addFloatingText(hero.x, hero.y - 24, `${cfg.emoji} ${cfg.name} 출격!`, '#7dd3fc');
    this.sound.playSummon();
    this.updateDynamicUI();
    return true;
  }

  autoDeployHero(heroType) {
    const cfg = CONFIG.HEROES[heroType];
    if (!cfg) return;

    const preferredRing = cfg.preferredRing;
    const ringOrder = preferredRing === 1 ? [1, 0] : [0, 1];

    for (const ring of ringOrder) {
      const candidates = ORBIT_NODES.filter((n) => n.ring === ring && !this.getHeroAtNode(n.id));
      if (candidates.length === 0) continue;

      // 현재 살아있는 해적선이 가장 위협적으로 접근 중인 방향에 가까운 빈 거점 우선 선택
      candidates.sort((a, b) => {
        const threatA = this.computeNodeThreatScore(a);
        const threatB = this.computeNodeThreatScore(b);
        return threatB - threatA;
      });

      this.deployHero(heroType, candidates[0].id);
      return;
    }

    this.showToast('배치 가능한 빈 궤도 거점이 없습니다!');
  }

  computeNodeThreatScore(node) {
    let score = 0;
    for (const e of this.enemies) {
      if (e.hp <= 0) continue;
      const d = getDistance(node.x, node.y, e.x, e.y);
      score += 400 / Math.max(40, d);
    }
    // 주변에 아군이 덜 몰린 곳 약간 가산 (균등 분산)
    for (const h of this.heroes) {
      const hd = getDistance(node.x, node.y, h.x, h.y);
      if (hd < 120) score -= 1.2;
    }
    return score;
  }

  retreatHeroAtNode(nodeId) {
    const idx = this.heroes.findIndex((h) => h.nodeId === nodeId);
    if (idx === -1) return;

    const hero = this.heroes[idx];
    const refund = Math.floor(CONFIG.HEROES[hero.type].cost * CONFIG.ECONOMY.retreatRefundRatio);
    this.cost = Math.min(this.maxCost, this.cost + refund);

    this.releaseBlockedEnemies(hero.uid);
    this.heroes.splice(idx, 1);
    this.retreatMode = false;
    this.refreshAllHeroStats(false);

    this.addFloatingText(hero.x, hero.y - 20, `회수 +${refund}⚡`, '#93c5fd');
    this.sound.playRetreat();
    this.updateDynamicUI();
  }

  releaseBlockedEnemies(heroUid) {
    for (const enemy of this.enemies) {
      if (enemy.blockedById === heroUid) {
        enemy.blockedById = null;
      }
    }
  }

  getHeroBlockCapacity(hero) {
    const bonus = hero.shieldBuffTimer > 0 ? CONFIG.SKILLS[0].bonusBlock : 0;
    return hero.baseBlockCount + bonus;
  }

  getHeroCurrentBlockLoad(heroUid) {
    let sum = 0;
    for (const e of this.enemies) {
      if (e.hp > 0 && e.blockedById === heroUid) {
        sum += e.blockWeight;
      }
    }
    return sum;
  }

  /**
   * ============================================================================
   * 액티브 스킬 (단축키 1 ~ 4)
   * ============================================================================
   */
  activateSkill(key) {
    const skill = CONFIG.SKILLS.find((s) => s.key === key);
    if (!skill) return;

    if (this.skillCooldowns[key] > 0) {
      this.sound.playError();
      this.showToast(`${skill.name} 쿨타임 중입니다! (${this.skillCooldowns[key].toFixed(1)}초)`);
      return;
    }

    const casters = this.heroes.filter((h) => h.type === skill.heroId);
    if (casters.length === 0) {
      this.sound.playError();
      this.showToast(`궤도에 배치된 [${CONFIG.HEROES[skill.heroId].name}]이 있어야 가동 가능합니다!`);
      return;
    }

    this.skillCooldowns[key] = skill.cooldown;
    this.sound.playSkill(key);

    if (key === '1') {
      for (const k of casters) {
        const healAmt = Math.round(k.maxHp * skill.instantHealRatio);
        k.hp = Math.min(k.maxHp, k.hp + healAmt);
        k.shieldBuffTimer = skill.duration;
        this.effects.push({
          type: 'ring',
          x: k.x,
          y: k.y,
          radius: 14,
          maxRadius: 68,
          color: '#38bdf8',
          alpha: 0.95,
          duration: 0.55,
          elapsed: 0
        });
        this.addFloatingText(k.x, k.y - 26, `🛡️보호막 +${healAmt}`, '#7dd3fc');
      }
      this.showToast('🛡️ [위상 보호막] 가동! 이지스함 피해감소 및 저지력 상승!');
    } else if (key === '2') {
      let hitCount = 0;
      for (const w of casters) {
        this.effects.push({
          type: 'shockwave',
          x: w.x,
          y: w.y,
          radius: 15,
          maxRadius: skill.radius,
          color: '#fb7185',
          alpha: 0.9,
          duration: 0.45,
          elapsed: 0
        });
        const rawDmg = Math.round(w.atk * skill.damageMultiplier);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (getDistance(w.x, w.y, e.x, e.y) <= skill.radius) {
            this.damageEnemy(e, rawDmg, true, { armorPierce: 0.4, isRanged: false });
            e.stunTimer = Math.max(e.stunTimer, skill.stunDuration);
            hitCount++;
          }
        }
      }
      this.showToast(`💥 [EMP 충격파] 가동! 광역 플라즈마 타격 및 시스템 마비! (${hitCount}회 타격)`);
    } else if (key === '3') {
      for (const a of casters) {
        const maxRange = a.range + skill.rangeBonus;
        const targets = this.enemies
          .filter((e) => e.hp > 0 && getDistance(a.x, a.y, e.x, e.y) <= maxRange)
          .sort((x, y) => Math.hypot(x.x, x.y) - Math.hypot(y.x, y.y))
          .slice(0, skill.maxTargetsPerUnit);

        for (const t of targets) {
          const dmg = Math.round(a.atk * skill.damageMultiplier);
          this.beams.push({
            x1: a.x,
            y1: a.y,
            x2: t.x,
            y2: t.y,
            color: '#4ade80',
            width: 3,
            duration: 0.35,
            elapsed: 0
          });
          this.effects.push({
            type: 'ring',
            x: t.x,
            y: t.y,
            radius: 6,
            maxRadius: 34,
            color: '#4ade80',
            alpha: 0.9,
            duration: 0.35,
            elapsed: 0
          });
          this.damageEnemy(t, dmg, true, { isRanged: true });
          t.slowTimer = Math.max(t.slowTimer, skill.slowDuration);
          t.slowRatio = skill.slowRatio;
        }
      }
      this.showToast('🚀 [유도 미사일] 일제 발사! 전방위 해적선 타격 및 감속!');
    } else if (key === '4') {
      const totalHealPower = casters.reduce((acc, c) => acc + Math.round(c.heal * skill.healMultiplier), 0);
      for (const h of this.heroes) {
        h.hp = Math.min(h.maxHp, h.hp + totalHealPower);
        this.effects.push({
          type: 'ring',
          x: h.x,
          y: h.y,
          radius: 10,
          maxRadius: 48,
          color: '#fde047',
          alpha: 0.9,
          duration: 0.5,
          elapsed: 0
        });
        this.addFloatingText(h.x, h.y - 24, `+${totalHealPower}✨`, '#4ade80');
      }
      this.baseHp = Math.min(this.baseMaxHp, this.baseHp + skill.baseRepair);
      this.effects.push({
        type: 'ring',
        x: 0,
        y: 0,
        radius: CONFIG.SPACE.planetRadius,
        maxRadius: CONFIG.SPACE.planetRadius + 46,
        color: '#38bdf8',
        alpha: 0.9,
        duration: 0.55,
        elapsed: 0
      });
      this.globalBuffs.repairHasteTimer = skill.buffDuration;
      this.showToast(`🌟 [행성 나노재생] 가동! 전 함대 수리 및 행성 쉴드 +${skill.baseRepair} 복구!`);
    }

    this.updateDynamicUI();
  }

  /**
   * ============================================================================
   * 메인 게임 루프 & 전투 업데이트
   * ============================================================================
   */
  gameLoop(timestamp) {
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    if (!this.paused && this.phase !== 'ended') {
      const dt = Math.min(rawDt, 0.05) * this.gameSpeed;
      this.update(dt);
    }

    const currentWaveCfg = CONFIG.WAVES[this.waveIndex];
    this.sound.updateBgm(rawDt, this.phase, this.paused, Boolean(currentWaveCfg && currentWaveCfg.isBossWave));

    this.render();
    requestAnimationFrame((ts) => this.gameLoop(ts));
  }

  update(dt) {
    if (this.planetHitFlash > 0) this.planetHitFlash = Math.max(0, this.planetHitFlash - dt * 2.5);
    if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - dt * 24);

    // 유성 연출
    if (Math.random() < dt * 0.25 && this.shootingStars.length < 2) {
      const sx = (Math.random() - 0.5) * 900;
      const sy = -280 + Math.random() * 180;
      this.shootingStars.push({ x: sx, y: sy, vx: 320 + Math.random() * 180, vy: 110 + Math.random() * 90, life: 0.7 });
    }
    for (const st of this.shootingStars) {
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      st.life -= dt;
    }
    this.shootingStars = this.shootingStars.filter((st) => st.life > 0);

    // 1. 에너지 코스트 회복
    if (this.phase === 'combat') {
      const baseRegenBonus = (this.levels.base - 1) * CONFIG.BASE.upgradeCostRegenBonus;
      const manaPotionMult = this.potionBuffs.manaSurgeTimer > 0 ? 2 : 1;
      const regenRate =
        (CONFIG.ECONOMY.costRegenPerSec + baseRegenBonus) * (1 + this.synergyMods.costRegenMult) * manaPotionMult;
      this.cost = Math.min(this.maxCost, this.cost + regenRate * dt);
    }

    // 2. 쿨타임 & 버프 타이머
    const cdRate = 1 + this.synergyMods.cooldownHaste;
    for (const key of ['1', '2', '3', '4']) {
      if (this.skillCooldowns[key] > 0) {
        this.skillCooldowns[key] = Math.max(0, this.skillCooldowns[key] - dt * cdRate);
      }
    }
    if (this.globalBuffs.repairHasteTimer > 0) {
      this.globalBuffs.repairHasteTimer = Math.max(0, this.globalBuffs.repairHasteTimer - dt);
    }

    const hadHpBoost = this.potionBuffs.hpBoostTimer > 0;
    for (const bKey of ['hpBoostTimer', 'invincibleTimer', 'frenzyTimer', 'manaSurgeTimer', 'goldRushTimer']) {
      if (this.potionBuffs[bKey] > 0) {
        this.potionBuffs[bKey] = Math.max(0, this.potionBuffs[bKey] - dt);
      }
    }
    if (hadHpBoost && this.potionBuffs.hpBoostTimer <= 0) {
      this.refreshAllHeroStats(false);
    }

    // 3. 사방 360도 해적선 스폰
    if (this.phase === 'combat' && this.spawnQueue.length > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        const waveCfg = CONFIG.WAVES[this.waveIndex];
        const maxSquad = waveCfg && waveCfg.squadSize ? waveCfg.squadSize : 1;
        const burstCount =
          maxSquad > 1 && this.spawnQueue.length >= 2 && this.spawnQueue.length % 2 === 0
            ? Math.min(maxSquad, this.spawnQueue.length)
            : 1;
        const baseAngle = Math.random() * Math.PI * 2;
        for (let b = 0; b < burstCount; b++) {
          // 다중 스폰 시 서로 다른 방향(사방 분산)에서 몰려오도록 각도 분산
          const angle = baseAngle + (b * Math.PI * 2) / burstCount + (Math.random() - 0.5) * 0.45;
          this.spawnNextEnemy(null, angle);
        }
        this.spawnTimer = this.currentSpawnInterval * (burstCount > 1 ? 1.35 : 1);
      }
    }

    // 4. 행성 자체 근접 자동 방어 포탑
    this.updatePlanetDefense(dt);

    // 5. 아군 함선, 해적선, 투사체, 이펙트 업데이트
    this.updateHeroes(dt);
    this.updateEnemies(dt);
    this.updateProjectiles(dt);
    this.updateEffects(dt);
    this.cleanupEntities();

    if (this.baseHp <= 0 && this.phase !== 'ended') {
      this.baseHp = 0;
      this.finishGame(false);
      return;
    }

    if (this.phase === 'combat' && this.spawnQueue.length === 0 && this.enemies.length === 0) {
      this.onWaveCleared();
    }

    this.updateDynamicUI();
  }

  updatePlanetDefense(dt) {
    if (this.phase !== 'combat' || this.enemies.length === 0) return;
    this.planetAutoCooldown -= dt;
    if (this.planetAutoCooldown > 0) return;

    const near = this.enemies
      .filter((e) => e.hp > 0 && Math.hypot(e.x, e.y) <= CONFIG.SPACE.planetAutoRange)
      .sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));

    if (near.length === 0) return;
    const target = near[0];
    const dmg = Math.round(CONFIG.SPACE.planetAutoBaseDmg * (1 + (this.levels.base - 1) * 0.14));
    this.beams.push({
      x1: 0,
      y1: 0,
      x2: target.x,
      y2: target.y,
      color: '#38bdf8',
      width: 2.6,
      duration: 0.18,
      elapsed: 0
    });
    this.damageEnemy(target, dmg, false, { armorPierce: 0.2, isRanged: true });
    this.sound.playLaser();
    this.planetAutoCooldown = CONFIG.SPACE.planetAutoInterval;
  }

  updateHeroes(dt) {
    const frenzyActive = this.potionBuffs.frenzyTimer > 0;
    const speedMultiplier =
      1 +
      this.synergyMods.globalAtkSpeedMult +
      (this.globalBuffs.repairHasteTimer > 0 ? CONFIG.SKILLS[3].atkSpeedBonus : 0) +
      (frenzyActive ? 0.45 : 0);

    for (const hero of this.heroes) {
      if (hero.shieldBuffTimer > 0) hero.shieldBuffTimer = Math.max(0, hero.shieldBuffTimer - dt);
      if (hero.attackAnim > 0) hero.attackAnim = Math.max(0, hero.attackAnim - dt);

      hero.attackCooldown -= dt * speedMultiplier;
      if (hero.attackCooldown > 0) continue;

      if (hero.type === 'repair') {
        const injured = this.heroes
          .filter((ally) => ally.hp < ally.maxHp && getDistance(hero.x, hero.y, ally.x, ally.y) <= hero.range)
          .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);

        if (injured.length > 0) {
          const targets = injured.slice(0, hero.healTargets || 1);
          for (const target of targets) {
            target.hp = Math.min(target.maxHp, target.hp + hero.heal);
            this.beams.push({
              x1: hero.x,
              y1: hero.y,
              x2: target.x,
              y2: target.y,
              color: '#4ade80',
              width: 2.8,
              duration: 0.24,
              elapsed: 0
            });
            this.addFloatingText(target.x, target.y - 20, `+${hero.heal}`, '#4ade80');
          }
          hero.angle = Math.atan2(targets[0].y - hero.y, targets[0].x - hero.x);
          hero.attackAnim = 0.24;
          this.sound.playHeal();
          hero.attackCooldown = hero.baseAttackInterval;
          continue;
        }
      }

      const candidates = this.enemies.filter((e) => e.hp > 0 && getDistance(hero.x, hero.y, e.x, e.y) <= hero.range);
      if (candidates.length === 0) continue;

      // 저지 중인 해적선 우선, 그 다음 행성(0,0)에 가장 가까운 해적선 우선
      candidates.sort((a, b) => {
        const aBlocked = a.blockedById === hero.uid ? -1 : 0;
        const bBlocked = b.blockedById === hero.uid ? -1 : 0;
        if (aBlocked !== bBlocked) return aBlocked - bBlocked;
        return Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y);
      });

      const primary = candidates[0];
      hero.angle = Math.atan2(primary.y - hero.y, primary.x - hero.x);

      const effectiveCritChance = Math.min(0.95, hero.critChance + (frenzyActive ? 0.25 : 0));
      const isCrit = Math.random() < effectiveCritChance;
      const atkBoostMult = frenzyActive ? 1.55 : 1;
      const dmg = Math.round(hero.atk * atkBoostMult * (isCrit ? hero.critMultiplier : 1));
      hero.attackAnim = 0.24;

      if (hero.type === 'aegis' || hero.type === 'striker') {
        const hitTargets = candidates.slice(0, hero.cleaveTargets);
        this.sound.playPlasma(isCrit);
        for (const target of hitTargets) {
          this.damageEnemy(target, dmg, isCrit, { armorPierce: hero.armorPierce || 0, isRanged: false });
          this.beams.push({
            x1: hero.x,
            y1: hero.y,
            x2: target.x,
            y2: target.y,
            color: hero.color,
            width: hero.type === 'striker' ? 3.2 : 2.2,
            duration: 0.16,
            elapsed: 0
          });
          this.effects.push({
            type: 'slash',
            x: target.x,
            y: target.y,
            color: hero.color,
            duration: 0.22,
            elapsed: 0
          });
        }
      } else {
        this.sound.playLaser();
        this.projectiles.push({
          kind: 'enemyHit',
          x: hero.x + Math.cos(hero.angle) * 14,
          y: hero.y + Math.sin(hero.angle) * 14,
          targetEnemyId: primary.uid,
          tx: primary.x,
          ty: primary.y,
          speed: hero.type === 'railgun' ? 620 : 460,
          value: dmg,
          isCrit,
          isRanged: hero.type === 'railgun',
          armorPierce: hero.armorPierce || 0,
          color: hero.type === 'railgun' ? '#4ade80' : '#fde047'
        });
      }

      hero.attackCooldown = hero.baseAttackInterval;
    }
  }

  updateEnemies(dt) {
    for (const enemy of this.enemies) {
      if (enemy.hp <= 0) continue;
      if (enemy.attackAnim > 0) enemy.attackAnim = Math.max(0, enemy.attackAnim - dt);

      if (enemy.stunTimer > 0) {
        enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
        continue;
      }
      if (enemy.slowTimer > 0) {
        enemy.slowTimer = Math.max(0, enemy.slowTimer - dt);
      }

      if (enemy.skillType) {
        enemy.skillTimer -= dt;
        if (enemy.skillTimer <= 0) {
          enemy.skillTimer = enemy.skillInterval;
          this.executeBossSkill(enemy);
        }
      }

      // 360도 중력 견인 저지 확인
      let blocker = enemy.blockedById
        ? this.heroes.find((h) => h.uid === enemy.blockedById && h.hp > 0)
        : null;

      if (!blocker) {
        enemy.blockedById = null;
        const nearHeroes = this.heroes
          .filter((h) => h.hp > 0 && getDistance(enemy.x, enemy.y, h.x, h.y) <= CONFIG.SPACE.blockCaptureRadius)
          .sort((a, b) => {
            // 이지스/강습함 우선, 가까운 순
            const prioA = a.type === 'aegis' ? 0 : a.type === 'striker' ? 1 : 2;
            const prioB = b.type === 'aegis' ? 0 : b.type === 'striker' ? 1 : 2;
            if (prioA !== prioB) return prioA - prioB;
            return getDistance(enemy.x, enemy.y, a.x, a.y) - getDistance(enemy.x, enemy.y, b.x, b.y);
          });

        for (const h of nearHeroes) {
          const cap = this.getHeroBlockCapacity(h);
          const load = this.getHeroCurrentBlockLoad(h.uid);
          if (load + enemy.blockWeight <= cap) {
            enemy.blockedById = h.uid;
            blocker = h;
            // 저지된 위치 조정 (함선 외곽 유지)
            const a = Math.atan2(enemy.y - h.y, enemy.x - h.x);
            const standDist = Math.max(CONFIG.SPACE.blockStandOff, enemy.radius + 14);
            enemy.x = h.x + Math.cos(a) * standDist;
            enemy.y = h.y + Math.sin(a) * standDist;
            break;
          }
        }
      }

      // 공격 대상 탐색
      let attackTarget = blocker;
      if (!attackTarget && enemy.range > 60) {
        const nearHeroes = this.heroes
          .filter((h) => h.hp > 0 && getDistance(enemy.x, enemy.y, h.x, h.y) <= enemy.range)
          .sort((a, b) => getDistance(enemy.x, enemy.y, a.x, a.y) - getDistance(enemy.x, enemy.y, b.x, b.y));
        if (nearHeroes.length > 0) {
          attackTarget = nearHeroes[0];
        }
      }

      if (attackTarget) {
        enemy.angle = Math.atan2(attackTarget.y - enemy.y, attackTarget.x - enemy.x);
        enemy.attackCooldown -= dt;
        if (enemy.attackCooldown <= 0) {
          enemy.attackAnim = 0.24;
          if (enemy.range > 60 && !blocker) {
            this.projectiles.push({
              kind: 'heroHit',
              x: enemy.x,
              y: enemy.y,
              targetHeroId: attackTarget.uid,
              tx: attackTarget.x,
              ty: attackTarget.y,
              speed: 360,
              value: enemy.atk,
              color: '#fb7185'
            });
          } else {
            this.damageHero(attackTarget, enemy.atk);
            this.beams.push({
              x1: enemy.x,
              y1: enemy.y,
              x2: attackTarget.x,
              y2: attackTarget.y,
              color: '#fb7185',
              width: 2,
              duration: 0.14,
              elapsed: 0
            });
          }
          enemy.attackCooldown = enemy.attackInterval;
        }
      }

      // 저지되지 않은 해적선은 화면 중앙 행성(0,0)을 향해 직진
      if (!blocker && (!attackTarget || (enemy.range > 60 && enemy.attackAnim <= 0))) {
        const distToPlanet = Math.hypot(enemy.x, enemy.y);
        const dirAngle = Math.atan2(-enemy.y, -enemy.x);
        enemy.angle = dirAngle;

        const advanceFactor = attackTarget ? 0.52 : 1;
        const moveSpeed = enemy.speed * advanceFactor * (enemy.slowTimer > 0 ? 1 - enemy.slowRatio : 1);
        enemy.x += Math.cos(dirAngle) * moveSpeed * dt;
        enemy.y += Math.sin(dirAngle) * moveSpeed * dt;

        // 중앙 행성 대기권/쉴드 충돌 판정
        if (distToPlanet <= CONFIG.SPACE.planetRadius + enemy.radius * 0.55) {
          const isInvincible = this.potionBuffs.invincibleTimer > 0;
          enemy.hp = 0;
          enemy.breached = true;

          if (isInvincible) {
            this.addFloatingText(enemy.x, enemy.y - 14, '🛡️ 행성 무적!', '#fde047');
            this.effects.push({
              type: 'ring',
              x: enemy.x,
              y: enemy.y,
              radius: 8,
              maxRadius: 48,
              color: '#facc15',
              alpha: 0.9,
              duration: 0.35,
              elapsed: 0
            });
          } else {
            this.baseHp = Math.max(0, this.baseHp - enemy.baseDamage);
            this.planetHitFlash = 1;
            this.screenShake = 8;
            this.addFloatingText(enemy.x, enemy.y - 14, `🪐 -${enemy.baseDamage}`, '#fb7185');
            this.sound.playBaseHit();
            this.spawnExplosionParticles(enemy.x, enemy.y, '#ef4444', 12);
          }
        }
      }
    }
  }

  executeBossSkill(boss) {
    const scfg = boss.skillCfg;
    const scale = boss.atkScale || 1;
    this.sound.playBossShockwave();

    if (scfg.skillType === 'repairPulse') {
      const healAmt = Math.round(boss.maxHp * scfg.selfHealRatio);
      boss.hp = Math.min(boss.maxHp, boss.hp + healAmt);
      const dmg = Math.round(scfg.skillDamage * scale);
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 18,
        maxRadius: scfg.skillRadius,
        color: '#10b981',
        alpha: 0.88,
        duration: 0.55,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      this.addFloatingText(boss.x, boss.y - 36, `☠️ 긴급수리 +${healAmt}!`, '#34d399');
    } else if (scfg.skillType === 'carrierLaunch') {
      for (const ally of this.enemies) {
        if (ally.hp > 0 && getDistance(boss.x, boss.y, ally.x, ally.y) <= scfg.skillRadius) {
          ally.hp = Math.min(ally.maxHp, ally.hp + Math.round(ally.maxHp * scfg.allyHealRatio));
        }
      }
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 16,
        maxRadius: scfg.skillRadius,
        color: '#a855f7',
        alpha: 0.85,
        duration: 0.55,
        elapsed: 0
      });
      for (const summonType of scfg.summonList || []) {
        const offsetAngle = Math.random() * Math.PI * 2;
        this.spawnNextEnemy(summonType, null, {
          x: boss.x + Math.cos(offsetAngle) * 34,
          y: boss.y + Math.sin(offsetAngle) * 34
        });
      }
      this.addFloatingText(boss.x, boss.y - 36, '👻 함재기 사출!', '#c084fc');
    } else if (scfg.skillType === 'solarNova' || scfg.skillType === 'gravityBeam') {
      const dmg = Math.round(scfg.skillDamage * scale);
      const color = scfg.skillType === 'solarNova' ? '#f97316' : '#06b6d4';
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 20,
        maxRadius: scfg.skillRadius,
        color,
        alpha: 0.9,
        duration: 0.6,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      this.addFloatingText(
        boss.x,
        boss.y - 38,
        scfg.skillType === 'solarNova' ? '☀️ 솔라 노바!' : '🌌 중력자 빔!',
        color
      );
    } else if (scfg.skillType === 'orbitalBarrage') {
      const dmg = Math.round(scfg.skillDamage * scale);
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 22,
        maxRadius: scfg.skillRadius,
        color: '#e11d48',
        alpha: 0.92,
        duration: 0.6,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      // 아군 함선 위 다중 어뢰 폭격
      const targets = [...this.heroes].sort(() => Math.random() - 0.5).slice(0, scfg.meteorCount || 3);
      const mDmg = Math.round((scfg.meteorDamage || 85) * scale);
      for (const t of targets) {
        this.damageHero(t, mDmg);
        this.effects.push({
          type: 'ring',
          x: t.x,
          y: t.y,
          radius: 8,
          maxRadius: 50,
          color: '#f43f5e',
          alpha: 0.95,
          duration: 0.45,
          elapsed: 0
        });
      }
      this.addFloatingText(boss.x, boss.y - 40, '🕳️ 블랙홀 어뢰 폭격!', '#fb7185');
    }
  }

  damageEnemy(enemy, rawDamage, isCrit = false, options = {}) {
    if (!enemy || enemy.hp <= 0) return;
    const armorPierce = options.armorPierce || 0;
    const effectiveDef = enemy.def * (1 - armorPierce);
    let dmg = Math.max(4, Math.round(rawDamage - effectiveDef * 0.65));

    if (options.isRanged && enemy.rangedResist > 0) {
      dmg = Math.max(3, Math.round(dmg * (1 - enemy.rangedResist)));
    }

    enemy.hp -= dmg;
    this.addFloatingText(
      enemy.x + (Math.random() - 0.5) * 14,
      enemy.y - enemy.radius - 6,
      isCrit ? `💥${dmg}` : `${dmg}`,
      isCrit ? '#fde047' : '#f8fafc'
    );

    if (enemy.hp <= 0) {
      const goldMult = this.potionBuffs.goldRushTimer > 0 ? 2 : 1;
      const earned = Math.round(enemy.goldReward * goldMult);
      this.gold += earned;
      this.totalGoldEarned += earned;
      this.cost = Math.min(this.maxCost, this.cost + enemy.costReward);
      this.totalKills++;
      this.sound.playExplosion();
      this.spawnExplosionParticles(enemy.x, enemy.y, enemy.color, enemy.isBoss ? 24 : 10);
      this.addFloatingText(enemy.x, enemy.y - 10, `+${earned}CR`, '#67e8f9');
    }
  }

  damageHero(hero, rawDamage) {
    if (!hero || hero.hp <= 0) return;
    if (this.potionBuffs.invincibleTimer > 0) {
      this.addFloatingText(hero.x, hero.y - 20, '🛡️무적', '#fde047');
      return;
    }

    let dmg = Math.max(3, Math.round(rawDamage - hero.def * 0.7));
    if (hero.shieldBuffTimer > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - CONFIG.SKILLS[0].damageReduction)));
    }

    hero.hp -= dmg;
    if (hero.hp <= 0) {
      this.releaseBlockedEnemies(hero.uid);
      this.spawnExplosionParticles(hero.x, hero.y, hero.color, 14);
      this.sound.playExplosion();
      this.addFloatingText(hero.x, hero.y - 18, '💥 격침!', '#f87171');
    }
  }

  updateProjectiles(dt) {
    for (const p of this.projectiles) {
      if (p.kind === 'enemyHit') {
        const target = this.enemies.find((e) => e.uid === p.targetEnemyId && e.hp > 0);
        if (target) { p.tx = target.x; p.ty = target.y; }
        const dist = getDistance(p.x, p.y, p.tx, p.ty);
        if (dist <= p.speed * dt + 10) {
          if (target) {
            this.damageEnemy(target, p.value, p.isCrit, {
              armorPierce: p.armorPierce || 0,
              isRanged: Boolean(p.isRanged)
            });
          }
          p.done = true;
        } else {
          const a = Math.atan2(p.ty - p.y, p.tx - p.x);
          p.x += Math.cos(a) * p.speed * dt;
          p.y += Math.sin(a) * p.speed * dt;
        }
      } else if (p.kind === 'heroHit') {
        const target = this.heroes.find((h) => h.uid === p.targetHeroId && h.hp > 0);
        if (target) { p.tx = target.x; p.ty = target.y; }
        const dist = getDistance(p.x, p.y, p.tx, p.ty);
        if (dist <= p.speed * dt + 10) {
          if (target) this.damageHero(target, p.value);
          p.done = true;
        } else {
          const a = Math.atan2(p.ty - p.y, p.tx - p.x);
          p.x += Math.cos(a) * p.speed * dt;
          p.y += Math.sin(a) * p.speed * dt;
        }
      }
    }
    this.projectiles = this.projectiles.filter((p) => !p.done);
  }

  spawnExplosionParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 35 + Math.random() * 110;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 1.8 + Math.random() * 2.8,
        color: i % 3 === 0 ? '#fde047' : color,
        life: 0.35 + Math.random() * 0.3,
        maxLife: 0.65
      });
    }
  }

  updateEffects(dt) {
    for (const ef of this.effects) ef.elapsed += dt;
    this.effects = this.effects.filter((ef) => ef.elapsed < ef.duration);

    for (const b of this.beams) b.elapsed += dt;
    this.beams = this.beams.filter((b) => b.elapsed < b.duration);

    for (const pt of this.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.94;
      pt.vy *= 0.94;
      pt.life -= dt;
    }
    this.particles = this.particles.filter((pt) => pt.life > 0);

    for (const ft of this.floatingTexts) {
      ft.y -= 28 * dt;
      ft.elapsed += dt;
    }
    this.floatingTexts = this.floatingTexts.filter((ft) => ft.elapsed < ft.duration);
  }

  addFloatingText(x, y, text, color) {
    if (this.floatingTexts.length > 42) this.floatingTexts.shift();
    this.floatingTexts.push({ x, y, text, color, elapsed: 0, duration: 0.85 });
  }

  cleanupEntities() {
    const beforeHeroCount = this.heroes.length;
    this.heroes = this.heroes.filter((h) => h.hp > 0);
    if (this.heroes.length !== beforeHeroCount) {
      this.refreshAllHeroStats(false);
    }
    this.enemies = this.enemies.filter((e) => e.hp > 0);
  }

  onWaveCleared() {
    const waveCfg = CONFIG.WAVES[this.waveIndex];
    this.gold += waveCfg.clearGold;
    this.totalGoldEarned += waveCfg.clearGold;

    for (const h of this.heroes) {
      h.hp = Math.min(h.maxHp, h.hp + Math.round(h.maxHp * CONFIG.ECONOMY.waveClearHealRatio));
    }

    if (this.waveIndex >= CONFIG.WAVES.length - 1) {
      this.finishGame(true);
      return;
    }

    this.phase = 'intermission';
    this.sound.playWaveClear();
    this.openUpgradeModal(true, waveCfg.clearGold);
  }

  /**
   * ============================================================================
   * 업그레이드 시스템 (함선 4종 + 행성 쉴드/코어)
   * ============================================================================
   */
  getUpgradeCost(targetKey, lvOverride = null) {
    const lv = lvOverride != null ? lvOverride : this.levels[targetKey] || 1;
    const step = lv - 1;
    const base = targetKey === 'base' ? CONFIG.UPGRADES.baseUpgradeCost : CONFIG.UPGRADES.heroBaseCost;
    const linear = targetKey === 'base' ? CONFIG.UPGRADES.baseCostStep : CONFIG.UPGRADES.heroCostStep;
    const quad = Math.round(step * step * linear * CONFIG.UPGRADES.quadFactor);
    return base + step * linear + quad;
  }

  getBulkUpgradeInfo(targetKey, maxSteps = 5) {
    const curLv = this.levels[targetKey] || 1;
    const steps = Math.min(maxSteps, CONFIG.UPGRADES.maxLevel - curLv);
    let totalCost = 0;
    for (let i = 0; i < steps; i++) {
      totalCost += this.getUpgradeCost(targetKey, curLv + i);
    }
    return { steps, totalCost };
  }

  computeBaseMaxHp(baseLv) {
    return CONFIG.BASE.initialMaxHp + (baseLv - 1) * CONFIG.BASE.upgradeHpBonus;
  }

  buyUpgrade(targetKey, count = 1) {
    const curLv = this.levels[targetKey] || 1;
    if (curLv >= CONFIG.UPGRADES.maxLevel) return;

    const info = this.getBulkUpgradeInfo(targetKey, count);
    if (info.steps <= 0 || this.gold < info.totalCost) {
      this.sound.playError();
      return;
    }

    this.gold -= info.totalCost;
    this.levels[targetKey] = curLv + info.steps;

    if (targetKey === 'base') {
      const prevMax = this.baseMaxHp;
      this.baseMaxHp = this.computeBaseMaxHp(this.levels.base);
      const gain = this.baseMaxHp - prevMax;
      const heal = Math.round(this.baseMaxHp * CONFIG.BASE.upgradeHealRatio);
      this.baseHp = Math.min(this.baseMaxHp, this.baseHp + gain + heal);
      this.maxCost = CONFIG.ECONOMY.maxCost + (this.levels.base - 1) * CONFIG.BASE.upgradeMaxCostBonus;
    } else {
      this.refreshAllHeroStats(true);
    }

    this.sound.playUpgrade();
    this.renderUpgradeCards();
    this.updateDynamicUI();
  }

  openUpgradeModal(justCleared, bonusGold = 0) {
    const waveNum = this.waveIndex + 1;
    this.dom.upgradeModalTitle.textContent = justCleared
      ? `🎉 WAVE ${waveNum} 해적 격퇴 완료!`
      : `⚒️ WAVE ${waveNum} 궤도 함대 정비`;
    this.dom.upgradeModalReward.textContent = justCleared
      ? `격퇴 보상 +${bonusGold} CR 획득! 방어 함대와 행성 쉴드를 강화한 뒤 다음 웨이브에 출격하세요.`
      : '크레딧으로 방어 함대와 행성 코어를 강화하세요.';
    this.renderUpgradeCards();
    this.dom.upgradeModal.classList.remove('hidden');
  }

  renderUpgradeCards() {
    this.dom.modalGoldText.textContent = `${this.gold} CR`;
    const items = [
      ...HERO_ORDER.map((id) => {
        const cfg = CONFIG.HEROES[id];
        return {
          key: id,
          icon: cfg.emoji,
          title: `${cfg.name} 강화`,
          desc: `내구도·화력·장갑 대폭 상승 (${cfg.role})`
        };
      }),
      {
        key: 'base',
        icon: '🪐',
        title: '행성 쉴드 · 코어',
        desc: `최대 쉴드 +${CONFIG.BASE.upgradeHpBonus}, 회복, 에너지 가속, 10Lv마다 함선 상한 +1`
      }
    ];

    this.dom.upgradeList.innerHTML = items
      .map((item) => {
        const lv = this.levels[item.key] || 1;
        const isMax = lv >= CONFIG.UPGRADES.maxLevel;
        const cost1 = this.getUpgradeCost(item.key);
        const bulk5 = this.getBulkUpgradeInfo(item.key, 5);
        return `
          <div class="upgrade-item">
            <div class="upgrade-item-icon">${item.icon}</div>
            <div class="upgrade-item-title">${item.title}</div>
            <div class="upgrade-item-lv">Lv.${lv} / ${CONFIG.UPGRADES.maxLevel}</div>
            <div class="upgrade-item-desc">${item.desc}</div>
            <div class="upgrade-btn-row">
              <button class="upgrade-buy-btn" type="button" data-upg="${item.key}" data-cnt="1" ${isMax || this.gold < cost1 ? 'disabled' : ''}>
                ${isMax ? 'MAX' : `+1 (${cost1}CR)`}
              </button>
              <button class="upgrade-buy-btn bulk-btn" type="button" data-upg="${item.key}" data-cnt="5" ${isMax || bulk5.steps <= 1 || this.gold < bulk5.totalCost ? 'disabled' : ''}>
                ${isMax ? '-' : `+${bulk5.steps}`}
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    this.dom.upgradeList.querySelectorAll('.upgrade-buy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.buyUpgrade(btn.dataset.upg, Number(btn.dataset.cnt) || 1);
      });
    });
  }

  /**
   * ============================================================================
   * 전술 보급 상점 (단축키 Q ~ Y)
   * ============================================================================
   */
  getShopItemPrice(item) {
    const scale = 1 + this.waveIndex * 0.045;
    return Math.round(item.basePrice * scale);
  }

  openShopModal() {
    if (this.bookmarkOpen) this.closeBookmarkModal();
    if (this.menuOpen) this.closeGameMenu();
    this.pausedBeforeShop = this.paused;
    this.paused = true;
    this.shopOpen = true;
    this.renderShopModal();
    this.dom.shopModal.classList.remove('hidden');
  }

  closeShopModal() {
    if (!this.shopOpen) return;
    this.shopOpen = false;
    this.dom.shopModal.classList.add('hidden');
    this.paused = this.pausedBeforeShop;
    this.updateDynamicUI();
  }

  buyShopItem(itemId) {
    const item = SHOP_ITEMS.find((x) => x.id === itemId);
    if (!item) return;
    const stock = this.potions[itemId] || 0;
    const price = this.getShopItemPrice(item);
    if (stock >= item.maxStack || this.gold < price) {
      this.sound.playError();
      return;
    }
    this.gold -= price;
    this.potions[itemId] = stock + 1;
    this.sound.playUpgrade();
    this.renderShopModal();
    this.updateDynamicUI();
  }

  usePotion(itemId) {
    const item = SHOP_ITEMS.find((x) => x.id === itemId);
    if (!item) return;
    if ((this.potions[itemId] || 0) <= 0) {
      this.sound.playError();
      this.showToast(`${item.name} 재고가 없습니다! 보급 상점(S)에서 구매하세요.`);
      return;
    }

    this.potions[itemId]--;
    this.sound.playSkill(item.id === 'freeze' ? '2' : item.id === 'invincible' ? '1' : '4');

    if (itemId === 'hpBoost') {
      this.potionBuffs.hpBoostTimer = item.duration;
      this.refreshAllHeroStats(true);
      for (const h of this.heroes) {
        h.hp = Math.min(h.maxHp, h.hp + Math.round(h.maxHp * 0.6));
      }
      this.baseHp = Math.min(this.baseMaxHp, this.baseHp + Math.round(this.baseMaxHp * 0.25));
      this.showToast('❤️ [나노 선체 강화제] 가동! 전 함대 및 행성 쉴드 회복!');
    } else if (itemId === 'invincible') {
      this.potionBuffs.invincibleTimer = item.duration;
      this.showToast('🛡️ [행성 절대 방어막] 가동! 6초간 완전 무적!');
    } else if (itemId === 'frenzy') {
      this.potionBuffs.frenzyTimer = item.duration;
      this.showToast('🔥 [오버드라이브 코어] 가동! 8초간 화력·연사·치명 폭발!');
    } else if (itemId === 'freeze') {
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        e.stunTimer = Math.max(e.stunTimer, item.duration);
        e.slowTimer = Math.max(e.slowTimer, 8.5);
        e.slowRatio = 0.4;
      }
      this.effects.push({
        type: 'shockwave',
        x: 0,
        y: 0,
        radius: 30,
        maxRadius: 420,
        color: '#38bdf8',
        alpha: 0.9,
        duration: 0.65,
        elapsed: 0
      });
      this.showToast('❄️ [극저온 정지장] 전개! 모든 해적선 4.5초 완전 정지!');
    } else if (itemId === 'manaSurge') {
      this.cost = Math.min(this.maxCost, this.cost + 25);
      this.potionBuffs.manaSurgeTimer = item.duration;
      this.showToast('⚡ [에너지 과충전 셀] 가동! 에너지 +25 & 회복속도 2배!');
    } else if (itemId === 'goldRush') {
      this.potionBuffs.goldRushTimer = item.duration;
      for (const key of ['1', '2', '3', '4']) {
        this.skillCooldowns[key] *= 0.5;
      }
      this.showToast('💎 [크레딧 부스터] 가동! 크레딧 2배 & 스킬 쿨타임 50% 단축!');
    }

    if (this.shopOpen) this.renderShopModal();
    this.updateDynamicUI();
  }

  renderShopModal() {
    this.dom.shopGoldText.textContent = `${this.gold} CR`;
    this.dom.shopItemList.innerHTML = SHOP_ITEMS.map((item) => {
      const stock = this.potions[item.id] || 0;
      const price = this.getShopItemPrice(item);
      const canBuy = stock < item.maxStack && this.gold >= price;
      return `
        <div class="shop-item-card">
          <div class="shop-item-top">
            <span class="shop-item-name">${item.icon} ${item.name}</span>
            <span class="shop-item-stock ${stock > 0 ? 'has-stock' : ''}">${stock} / ${item.maxStack}</span>
          </div>
          <div class="shop-item-desc">${item.desc}</div>
          <div class="shop-item-meta">단축키 [${item.key}] · 가격 ${price} CR</div>
          <div class="shop-item-actions">
            <button class="shop-buy-btn" type="button" data-buy="${item.id}" ${canBuy ? '' : 'disabled'}>
              ${stock >= item.maxStack ? '보관 가득' : `구매 (${price} CR)`}
            </button>
            <button class="shop-use-btn" type="button" data-use="${item.id}" ${stock > 0 ? '' : 'disabled'}>사용</button>
          </div>
        </div>
      `;
    }).join('');

    this.dom.shopItemList.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => this.buyShopItem(btn.dataset.buy));
    });
    this.dom.shopItemList.querySelectorAll('[data-use]').forEach((btn) => {
      btn.addEventListener('click', () => this.usePotion(btn.dataset.use));
    });
  }

  /**
   * ============================================================================
   * 책갈피 (3슬롯 localStorage 체크포인트 저장/회귀)
   * ============================================================================
   */
  loadBookmarksFromStorage() {
    try {
      const raw = window.localStorage && window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.bookmarks = [0, 1, 2].map((i) => parsed[i] || null);
      }
    } catch (_) {}
  }

  saveBookmarksToStorage() {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(this.bookmarks));
      }
    } catch (_) {}
  }

  getLatestBookmarkSlot() {
    let latestIdx = -1;
    let latestTs = 0;
    this.bookmarks.forEach((bm, idx) => {
      if (bm && bm.savedAt > latestTs) {
        latestTs = bm.savedAt;
        latestIdx = idx;
      }
    });
    return latestIdx;
  }

  syncBookmarkButtons() {
    const hasAny = this.getLatestBookmarkSlot() !== -1;
    if (this.dom.menuResumeBookmarkBtn) this.dom.menuResumeBookmarkBtn.classList.toggle('hidden', !hasAny);
    if (this.dom.endReturnBookmarkBtn) this.dom.endReturnBookmarkBtn.classList.toggle('hidden', !hasAny);
    if (this.dom.endOpenBookmarksBtn) this.dom.endOpenBookmarksBtn.classList.toggle('hidden', !hasAny);
  }

  openBookmarkModal() {
    if (this.shopOpen) this.closeShopModal();
    if (this.menuOpen) this.closeGameMenu();
    this.pausedBeforeBookmark = this.paused;
    this.paused = true;
    this.bookmarkOpen = true;
    this.renderBookmarkSlots();
    this.dom.bookmarkModal.classList.remove('hidden');
  }

  closeBookmarkModal() {
    if (!this.bookmarkOpen) return;
    this.bookmarkOpen = false;
    this.dom.bookmarkModal.classList.add('hidden');
    this.paused = this.pausedBeforeBookmark;
    this.updateDynamicUI();
  }

  saveBookmark(slotIdx) {
    const snapshot = {
      savedAt: Date.now(),
      waveIndex: this.waveIndex,
      phase: this.phase === 'ended' ? 'combat' : this.phase,
      cost: Math.floor(this.cost),
      maxCost: this.maxCost,
      gold: this.gold,
      baseHp: Math.max(1, Math.round(this.baseHp)),
      baseMaxHp: this.baseMaxHp,
      levels: { ...this.levels },
      potions: { ...this.potions },
      totalKills: this.totalKills,
      totalGoldEarned: this.totalGoldEarned,
      heroes: this.heroes.map((h) => ({ type: h.type, nodeId: h.nodeId, hpRatio: h.hp / Math.max(1, h.maxHp) }))
    };
    this.bookmarks[slotIdx] = snapshot;
    this.saveBookmarksToStorage();
    this.syncBookmarkButtons();
    this.renderBookmarkSlots();
    this.sound.playUpgrade();
    this.showToast(`🔖 책갈피 ${slotIdx + 1}번 슬롯에 WAVE ${this.waveIndex + 1} 작전을 저장했습니다.`);
  }

  loadBookmark(slotIdx) {
    const bm = this.bookmarks[slotIdx];
    if (!bm) return;

    this.waveIndex = clamp(bm.waveIndex || 0, 0, CONFIG.WAVES.length - 1);
    this.levels = { aegis: 1, striker: 1, railgun: 1, repair: 1, base: 1, ...(bm.levels || {}) };
    this.baseMaxHp = bm.baseMaxHp || this.computeBaseMaxHp(this.levels.base);
    this.baseHp = clamp(bm.baseHp || this.baseMaxHp, 1, this.baseMaxHp);
    this.maxCost = bm.maxCost || CONFIG.ECONOMY.maxCost;
    this.cost = clamp(bm.cost || CONFIG.ECONOMY.initialCost, 0, this.maxCost);
    this.gold = bm.gold || 0;
    this.totalKills = bm.totalKills || 0;
    this.totalGoldEarned = bm.totalGoldEarned || this.gold;
    this.potions = {};
    for (const item of SHOP_ITEMS) {
      this.potions[item.id] = (bm.potions && bm.potions[item.id]) || 0;
    }

    this.heroes = [];
    this.enemies = [];
    this.projectiles = [];
    this.beams = [];
    this.effects = [];
    this.particles = [];
    this.floatingTexts = [];
    this.skillCooldowns = { '1': 0, '2': 0, '3': 0, '4': 0 };

    for (const hs of bm.heroes || []) {
      const node = ORBIT_NODES[hs.nodeId];
      const cfg = CONFIG.HEROES[hs.type];
      if (!node || !cfg) continue;
      const base = this.computeHeroBaseStats(hs.type);
      this.heroes.push({
        uid: this.nextEntityId++,
        type: hs.type,
        name: cfg.name,
        emoji: cfg.emoji,
        color: cfg.color,
        nodeId: hs.nodeId,
        ring: node.ring,
        x: node.x,
        y: node.y,
        angle: node.angle,
        maxHp: base.maxHp,
        hp: Math.max(1, Math.round(base.maxHp * (hs.hpRatio || 1))),
        atk: base.atk,
        def: base.def,
        heal: base.heal,
        range: base.range,
        baseAttackInterval: base.attackInterval,
        attackCooldown: 0.2,
        attackAnim: 0,
        baseBlockCount: base.blockCount,
        cleaveTargets: base.cleaveTargets,
        armorPierce: base.armorPierce,
        critChance: base.critChance,
        critMultiplier: base.critMultiplier,
        healTargets: base.healTargets,
        shieldBuffTimer: 0
      });
    }
    this.refreshAllHeroStats(false);

    this.dom.gameEndModal.classList.add('hidden');
    this.dom.upgradeModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');
    this.bookmarkOpen = false;
    this.menuOpen = false;
    this.shopOpen = false;
    this.dom.bookmarkModal.classList.add('hidden');
    this.dom.gameMenuModal.classList.add('hidden');
    this.paused = false;
    this.hasStartedBattle = true;

    if (bm.phase === 'intermission') {
      this.phase = 'intermission';
      this.openUpgradeModal(false);
    } else {
      this.startWave(this.waveIndex);
    }

    this.updateDynamicUI();
    this.showToast(`🔖 책갈피 ${slotIdx + 1}번(WAVE ${this.waveIndex + 1})으로 회귀했습니다!`);
  }

  deleteBookmark(slotIdx) {
    this.bookmarks[slotIdx] = null;
    this.saveBookmarksToStorage();
    this.syncBookmarkButtons();
    this.renderBookmarkSlots();
  }

  renderBookmarkSlots() {
    this.dom.bookmarkSlotList.innerHTML = [0, 1, 2]
      .map((idx) => {
        const bm = this.bookmarks[idx];
        if (!bm) {
          return `
            <div class="bookmark-slot-card">
              <div class="bookmark-slot-info">
                <div class="bookmark-slot-title">슬롯 ${idx + 1} · 비어 있음</div>
                <div class="bookmark-slot-meta">현재 작전 상태를 체크포인트로 저장할 수 있습니다.</div>
              </div>
              <div class="bookmark-slot-actions">
                <button class="mini-action-btn edit-btn" type="button" data-bm-save="${idx}">💾 현재 상태 저장</button>
              </div>
            </div>
          `;
        }
        const dtStr = new Date(bm.savedAt).toLocaleString('ko-KR');
        return `
          <div class="bookmark-slot-card is-filled">
            <div class="bookmark-slot-info">
              <div class="bookmark-slot-title">슬롯 ${idx + 1} · WAVE ${(bm.waveIndex || 0) + 1} (${bm.phase === 'intermission' ? '정비 중' : '전투 중'})</div>
              <div class="bookmark-slot-meta">🪐 쉴드 ${bm.baseHp}/${bm.baseMaxHp} · 🚀 함선 ${(bm.heroes || []).length}척 · 💎 ${bm.gold} CR</div>
              <div class="bookmark-slot-time">저장 시각: ${dtStr}</div>
            </div>
            <div class="bookmark-slot-actions">
              <button class="mini-action-btn edit-btn" type="button" data-bm-load="${idx}">⏮ 회귀하기</button>
              <button class="mini-action-btn" type="button" data-bm-save="${idx}">💾 덮어쓰기</button>
              <button class="mini-action-btn danger-btn" type="button" data-bm-del="${idx}">🗑 삭제</button>
            </div>
          </div>
        `;
      })
      .join('');

    this.dom.bookmarkSlotList.querySelectorAll('[data-bm-save]').forEach((btn) => {
      btn.addEventListener('click', () => this.saveBookmark(Number(btn.dataset.bmSave)));
    });
    this.dom.bookmarkSlotList.querySelectorAll('[data-bm-load]').forEach((btn) => {
      btn.addEventListener('click', () => this.loadBookmark(Number(btn.dataset.bmLoad)));
    });
    this.dom.bookmarkSlotList.querySelectorAll('[data-bm-del]').forEach((btn) => {
      btn.addEventListener('click', () => this.deleteBookmark(Number(btn.dataset.bmDel)));
    });
  }

  /**
   * ============================================================================
   * 게임 메뉴 · 도감 모달 (4탭 + 실시간 캔버스 초상화)
   * ============================================================================
   */
  openGameMenu(tab = 'story', isInitialLaunch = false) {
    if (this.shopOpen) this.closeShopModal();
    if (this.bookmarkOpen) this.closeBookmarkModal();
    this.pausedBeforeMenu = isInitialLaunch ? false : this.paused;
    this.paused = true;
    this.menuOpen = true;
    this.dom.closeMenuBtn.textContent = this.hasStartedBattle ? '🚀 전장으로 복귀' : '🚀 궤도 방어 개시!';
    this.renderGameMenuTab(tab);
    this.syncBookmarkButtons();
    this.dom.gameMenuModal.classList.remove('hidden');
  }

  closeGameMenu() {
    if (!this.menuOpen) return;
    this.menuOpen = false;
    this.dom.gameMenuModal.classList.add('hidden');
    if (!this.hasStartedBattle) {
      this.hasStartedBattle = true;
      this.paused = false;
      this.showToast('🪐 에테리아 행성 궤도 방어 개시! 사방에서 접근하는 해적선을 막으세요!');
    } else {
      this.paused = this.pausedBeforeMenu;
    }
    this.updateDynamicUI();
  }

  renderGameMenuTab(tab) {
    this.activeMenuTab = tab;
    this.dom.menuTabs.querySelectorAll('.menu-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    });

    const container = this.dom.menuTabContent;
    if (tab === 'story') {
      const chaptersHtml = CONFIG.CHAPTERS.map(
        (ch) => `<div class="chapter-chip"><b>섹터 ${ch.chapter} (${(ch.chapter - 1) * 10 + 1}~${ch.chapter * 10}W)</b>${escapeHtml(ch.name)}</div>`
      ).join('');
      container.innerHTML = `
        <div class="story-banner">
          <h3>${escapeHtml(CONFIG.LORE.storyTitle)}</h3>
          <p>${escapeHtml(CONFIG.LORE.storyText)}</p>
        </div>
        <div class="info-two-col">
          <div class="info-panel">
            <h4>🛰️ 360° 궤도 방어 핵심 전술</h4>
            <ul class="info-list">
              <li><strong>외부 궤도 (12거점)</strong>: 이지스함·강습함을 배치해 사방에서 다가오는 해적선을 중력 견인 빔으로 포박하세요.</li>
              <li><strong>내부 궤도 (6거점)</strong>: 레일건함·수리함을 배치하면 360도 전방위 화력 지원과 함대 수리가 가능합니다.</li>
              <li><strong>스마트 자동 배치</strong>: 하단 함선 카드를 <strong>더블클릭</strong>하면 현재 해적이 가장 몰리는 방향에 즉시 배치됩니다.</li>
              <li><strong>함선 회수</strong>: 우클릭 또는 [회수 모드]로 함선을 철수시켜 배치 에너지 50%를 회수할 수 있습니다.</li>
            </ul>
          </div>
          <div class="info-panel">
            <h4>⌨️ 작전 단축키 안내</h4>
            <ul class="info-list">
              <li><strong>1 ~ 4</strong>: 함대 액티브 스킬 즉시 발동</li>
              <li><strong>Q · W · E · R · T · Y</strong>: 전술 보급 장비 즉시 가동</li>
              <li><strong>S / B / H</strong>: 보급 상점 / 책갈피 / 작전 메뉴 열기</li>
              <li><strong>Space / M / F</strong>: 일시정지 / 사운드 / 전체화면</li>
            </ul>
          </div>
        </div>
        <div class="info-panel">
          <h4>🌌 10섹터 100단계 성간 캠페인 로드맵</h4>
          <div class="chapter-roadmap">${chaptersHtml}</div>
        </div>
      `;
    } else if (tab === 'heroes') {
      container.innerHTML = `<div class="guide-hero-grid">${HERO_ORDER.map((id) => {
        const cfg = CONFIG.HEROES[id];
        const g = CONFIG.LORE.heroGuides[id];
        const sk = CONFIG.SKILLS.find((s) => s.heroId === id);
        const st = this.computeHeroBaseStats(id);
        return `
          <div class="guide-hero-card">
            <div class="portrait-frame"><canvas class="portrait-canvas" width="82" height="82" data-hero-portrait="${id}"></canvas></div>
            <div class="guide-hero-body">
              <div class="guide-hero-head">
                <span class="guide-hero-title">${cfg.emoji} ${escapeHtml(g.title)}</span>
                <span class="guide-role-pill">${escapeHtml(cfg.role)} · Lv.${this.levels[id]}</span>
              </div>
              <div class="guide-stat-chips">
                <span class="guide-chip">⚡${cfg.cost}</span>
                <span class="guide-chip">HP ${st.maxHp}</span>
                <span class="guide-chip">${id === 'repair' ? `수리 ${st.heal}` : `화력 ${st.atk}`}</span>
                <span class="guide-chip">사거리 ${st.range}</span>
                <span class="guide-chip">저지 ${st.blockCount}</span>
              </div>
              <div class="guide-desc-text">${escapeHtml(g.bio)} ${escapeHtml(g.mechanics)}</div>
              <div class="guide-skill-box">⚡ 스킬 [${sk.key}] <strong>${escapeHtml(sk.name)}</strong> (쿨타임 ${sk.cooldown}초): ${escapeHtml(sk.desc)}</div>
              <div class="guide-perk-text">🌟 진화: ${escapeHtml(g.growth)}</div>
            </div>
          </div>
        `;
      }).join('')}</div>`;

      container.querySelectorAll('[data-hero-portrait]').forEach((cv) => {
        const ctx = cv.getContext('2d');
        ctx.save();
        ctx.translate(41, 41);
        ctx.scale(1.5, 1.5);
        const lv = this.levels[cv.dataset.heroPortrait] || 1;
        const tier = lv >= 75 ? 3 : lv >= 50 ? 2 : lv >= 25 ? 1 : 0;
        drawAllyShipGraphic(ctx, cv.dataset.heroPortrait, tier, 1.2, 0, false);
        ctx.restore();
      });
    } else if (tab === 'synergy') {
      container.innerHTML = `
        <div class="info-panel">
          <h4>✨ 함대 편성 시너지 효과</h4>
          <div class="synergy-guide-grid">
            ${CONFIG.SYNERGIES.map((syn) => {
              const active = this.activeSynergies.has(syn.id);
              return `
                <div class="synergy-guide-card ${active ? 'is-active' : ''}">
                  <div class="synergy-guide-top">
                    <span>${escapeHtml(syn.name)}</span>
                    <span class="synergy-status-tag">${active ? '가동 중' : '미발동'}</span>
                  </div>
                  <div class="guide-desc-text">${escapeHtml(syn.desc)}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
        <div class="info-panel">
          <h4>🚀 Lv.100 함선 진화 단계</h4>
          <ul class="info-list">
            <li><strong>Lv.25 (Mk.II 개량형)</strong>: 보조 장갑판 및 듀얼 포신 외형 추가</li>
            <li><strong>Lv.50 (Mk.III 프라임)</strong>: 선체 주변 에너지 오라 링 활성화</li>
            <li><strong>Lv.75+ (초월 은하함)</strong>: 황금 에너지 윙 전개 & 최고 출력 진화</li>
            <li><strong>행성 코어 강화</strong>: 10레벨마다 최대 배치 함선 수 +1 (최대 18척 전 궤도 풀가동)</li>
          </ul>
        </div>
      `;
    } else if (tab === 'enemies') {
      const normals = Object.values(CONFIG.ENEMIES).filter((e) => !e.isBoss);
      const bosses = Object.values(CONFIG.ENEMIES).filter((e) => e.isBoss);
      const makeCard = (e) => {
        const g = CONFIG.LORE.enemyGuides[e.id] || { role: '해적선', desc: '' };
        return `
          <div class="bestiary-card ${e.isBoss ? 'boss-card' : ''}">
            <div class="bestiary-portrait"><canvas class="bestiary-canvas" width="68" height="68" data-enemy-portrait="${e.id}"></canvas></div>
            <div class="bestiary-info">
              <div class="bestiary-name-row">
                <span class="bestiary-name">${e.emoji} ${escapeHtml(e.name)}</span>
                <span class="bestiary-tag">${escapeHtml(g.role)}</span>
              </div>
              <div class="guide-stat-chips">
                <span class="guide-chip">HP ${e.maxHp}</span>
                <span class="guide-chip">화력 ${e.atk}</span>
                <span class="guide-chip">속도 ${e.speed}</span>
                <span class="guide-chip">저지 ${e.blockWeight}</span>
              </div>
              <div class="bestiary-desc">${escapeHtml(g.desc)}</div>
            </div>
          </div>
        `;
      };

      container.innerHTML = `
        <div class="bestiary-section-title">☠️ 은하 해적단 일반 함선 (8종)</div>
        <div class="bestiary-grid">${normals.map(makeCard).join('')}</div>
        <div class="bestiary-section-title">🚨 섹터 대보스 기함 (5종)</div>
        <div class="bestiary-grid">${bosses.map(makeCard).join('')}</div>
      `;

      container.querySelectorAll('[data-enemy-portrait]').forEach((cv) => {
        const e = CONFIG.ENEMIES[cv.dataset.enemyPortrait];
        if (!e) return;
        const ctx = cv.getContext('2d');
        ctx.save();
        ctx.translate(34, 34);
        const scale = e.isBoss ? 0.72 : 1.15;
        ctx.scale(scale, scale);
        drawPirateShipGraphic(ctx, e.id, e.color, e.radius, 1.0, e.isBoss);
        ctx.restore();
      });
    }
  }

  /**
   * ============================================================================
   * 게임 종료 및 정적/동적 UI 동기화
   * ============================================================================
   */
  finishGame(victory) {
    this.phase = 'ended';
    this.sound.playGameEnd(victory);
    this.dom.upgradeModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');

    this.dom.endTitle.textContent = victory ? '🏆 은하 행성 수호 완료!' : '💥 에테리아 행성 쉴드 붕괴...';
    this.dom.endSummary.textContent = victory
      ? '총 100단계의 은하 해적 함대 침공을 모두 격퇴하고 에테리아 행성을 지켜냈습니다!'
      : `WAVE ${this.waveIndex + 1}에서 행성 쉴드가 파괴되었습니다. 책갈피로 회귀하거나 재도전하세요.`;

    this.dom.endStats.innerHTML = `
      <div class="end-stat-row">도달 웨이브: <strong>WAVE ${this.waveIndex + 1} / 100</strong></div>
      <div class="end-stat-row">격추한 해적선: <strong>${this.totalKills}척</strong></div>
      <div class="end-stat-row">총 획득 크레딧: <strong>${this.totalGoldEarned} CR</strong></div>
      <div class="end-stat-row">행성 코어 레벨: <strong>Lv.${this.levels.base}</strong></div>
    `;

    this.syncBookmarkButtons();
    this.dom.gameEndModal.classList.remove('hidden');
  }

  renderStaticUI() {
    // 함선 소환 카드
    this.dom.heroCardsContainer.innerHTML = HERO_ORDER.map((id) => {
      const cfg = CONFIG.HEROES[id];
      return `
        <div class="hero-card" data-hero="${id}">
          <div class="hero-card-top">
            <div class="hero-identity">
              <span class="hero-emoji">${cfg.emoji}</span>
              <div class="hero-name-wrap">
                <span class="hero-name">${cfg.name}</span>
                <span class="hero-role">${cfg.role}</span>
              </div>
            </div>
            <span class="hero-cost-badge">⚡${cfg.cost}</span>
          </div>
          <div class="hero-stats-line">
            <span class="hero-lv-tag" id="cardLv_${id}">Lv.1</span>
            <span id="cardStat_${id}">HP ${cfg.maxHp}</span>
            <span id="cardCnt_${id}">0척</span>
          </div>
        </div>
      `;
    }).join('');

    this.dom.heroCardsContainer.querySelectorAll('.hero-card').forEach((card) => {
      const id = card.dataset.hero;
      card.addEventListener('click', () => {
        const now = performance.now();
        this.retreatMode = false;
        this.selectedHeroId = id;
        if (this.lastTapHeroId === id && now - this.lastTapTime < 340) {
          this.autoDeployHero(id);
          this.lastTapHeroId = null;
        } else {
          this.lastTapHeroId = id;
          this.lastTapTime = now;
        }
        this.updateDynamicUI();
      });
    });

    // 액티브 스킬 카드
    this.dom.skillCardsContainer.innerHTML = CONFIG.SKILLS.map(
      (sk) => `
        <div class="skill-card" data-skill="${sk.key}" title="${sk.desc}">
          <span class="skill-key">${sk.key}</span>
          <span class="skill-icon">${sk.icon}</span>
          <span class="skill-name">${sk.name}</span>
          <span class="skill-desc">${sk.desc}</span>
          <div class="skill-cd-overlay hidden" id="skillCd_${sk.key}"></div>
        </div>
      `
    ).join('');

    this.dom.skillCardsContainer.querySelectorAll('.skill-card').forEach((card) => {
      card.addEventListener('click', () => this.activateSkill(card.dataset.skill));
    });

    // 전술 보급 퀵바
    this.dom.potionQuickBar.innerHTML = SHOP_ITEMS.map(
      (item) => `
        <button class="potion-quick-btn" type="button" data-quick-potion="${item.id}" title="${item.name} (${item.key}): ${item.desc}">
          <span class="potion-quick-key">${item.key}</span>
          <span>${item.icon}</span>
          <span class="potion-quick-count" id="quickCount_${item.id}">0</span>
        </button>
      `
    ).join('');

    this.dom.potionQuickBar.querySelectorAll('[data-quick-potion]').forEach((btn) => {
      btn.addEventListener('click', () => this.usePotion(btn.dataset.quickPotion));
    });

    // 시너지 배지
    this.dom.synergyList.innerHTML = CONFIG.SYNERGIES.map(
      (syn) => `<span class="synergy-badge" id="synBadge_${syn.id}" title="${syn.desc}">${syn.name}</span>`
    ).join('');
  }

  updateDynamicUI() {
    const waveCfg = CONFIG.WAVES[this.waveIndex];
    const remaining = this.spawnQueue.length + this.enemies.length;
    this.dom.waveText.textContent = `WAVE ${this.waveIndex + 1} / ${CONFIG.WAVES.length}`;
    this.dom.waveSubText.textContent =
      this.phase === 'intermission'
        ? '정비 대기'
        : waveCfg.isBossWave
          ? `보스전 · 잔여 ${remaining}`
          : `해적 잔여 ${remaining}`;

    const hpPct = clamp((this.baseHp / Math.max(1, this.baseMaxHp)) * 100, 0, 100);
    this.dom.baseHpBar.style.width = `${hpPct}%`;
    this.dom.baseHpText.textContent = `${Math.ceil(this.baseHp)} / ${this.baseMaxHp}`;

    const costPct = clamp((this.cost / Math.max(1, this.maxCost)) * 100, 0, 100);
    this.dom.costBar.style.width = `${costPct}%`;
    this.dom.costText.textContent = `${Math.floor(this.cost)} / ${this.maxCost}`;

    this.dom.goldText.textContent = `${this.gold} CR`;
    this.dom.unitCountText.textContent = `${this.heroes.length} / ${this.getMaxPartyUnits()}`;
    this.dom.retreatModeBtn.classList.toggle('active', this.retreatMode);

    // 함선 카드
    const maxUnitsReached = this.heroes.length >= this.getMaxPartyUnits();
    this.dom.heroCardsContainer.querySelectorAll('.hero-card').forEach((card) => {
      const id = card.dataset.hero;
      const cfg = CONFIG.HEROES[id];
      const st = this.computeHeroBaseStats(id);
      const cnt = this.heroes.filter((h) => h.type === id).length;

      card.classList.toggle('selected', !this.retreatMode && this.selectedHeroId === id);
      card.classList.toggle('disabled', this.cost < cfg.cost || maxUnitsReached);

      const lvEl = document.getElementById(`cardLv_${id}`);
      const stEl = document.getElementById(`cardStat_${id}`);
      const cntEl = document.getElementById(`cardCnt_${id}`);
      if (lvEl) lvEl.textContent = `Lv.${this.levels[id]}`;
      if (stEl) stEl.textContent = id === 'repair' ? `수리 ${st.heal}` : `화력 ${st.atk}`;
      if (cntEl) cntEl.textContent = `${cnt}척`;
    });

    // 스킬 카드
    this.dom.skillCardsContainer.querySelectorAll('.skill-card').forEach((card) => {
      const key = card.dataset.skill;
      const sk = CONFIG.SKILLS.find((s) => s.key === key);
      const hasCaster = this.heroes.some((h) => h.type === sk.heroId);
      const cd = this.skillCooldowns[key] || 0;
      const cdOverlay = document.getElementById(`skillCd_${key}`);

      card.classList.toggle('locked', !hasCaster);
      card.classList.toggle('ready', hasCaster && cd <= 0);
      if (cdOverlay) {
        if (cd > 0) {
          cdOverlay.classList.remove('hidden');
          cdOverlay.textContent = `${cd.toFixed(1)}s`;
        } else {
          cdOverlay.classList.add('hidden');
        }
      }
    });

    // 시너지 배지
    for (const syn of CONFIG.SYNERGIES) {
      const el = document.getElementById(`synBadge_${syn.id}`);
      if (el) el.classList.toggle('active', this.activeSynergies.has(syn.id));
    }

    // 전술 보급 퀵바 + 활성 버프 배너
    const activePills = [];
    for (const item of SHOP_ITEMS) {
      const btn = this.dom.potionQuickBar.querySelector(`[data-quick-potion="${item.id}"]`);
      const countEl = document.getElementById(`quickCount_${item.id}`);
      const stock = this.potions[item.id] || 0;
      const buffSec = item.buffKey ? this.potionBuffs[item.buffKey] || 0 : 0;

      if (countEl) countEl.textContent = `${stock}`;
      if (btn) {
        btn.disabled = stock <= 0;
        btn.classList.toggle('has-stock', stock > 0);
        btn.classList.toggle('is-active-buff', buffSec > 0);
      }

      if (buffSec > 0) {
        const cls =
          item.id === 'invincible'
            ? 'buff-invincible'
            : item.id === 'hpBoost'
              ? 'buff-hp'
              : item.id === 'frenzy'
                ? 'buff-frenzy'
                : item.id === 'manaSurge'
                  ? 'buff-mana'
                  : 'buff-gold';
        activePills.push(`<span class="buff-pill ${cls}">${item.icon} ${item.name} ${buffSec.toFixed(1)}s</span>`);
      }
    }

    if (activePills.length > 0) {
      this.dom.activeBuffBanner.innerHTML = activePills.join('');
      this.dom.activeBuffBanner.classList.remove('hidden');
    } else {
      this.dom.activeBuffBanner.classList.add('hidden');
    }
  }

  /**
   * ============================================================================
   * 360도 우주 전장 렌더링 (심우주 배경 · 에테리아 행성 · 2중 궤도 · 함선 · 해적)
   * ============================================================================
   */
  render() {
    if (!this.viewW || !this.viewH) this.handleViewportScale();
    const ctx = this.ctx;
    const vw = this.viewW;
    const vh = this.viewH;
    const dpr = this.dpr || 1;
    const sc = this.worldScale;
    const nowSec = performance.now() * 0.001;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    // 1. 딥 스페이스 배경 & 성운(Nebula)
    const bgGrad = ctx.createRadialGradient(vw * 0.5, vh * 0.5, 30, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.72);
    bgGrad.addColorStop(0, '#0c1633');
    bgGrad.addColorStop(0.45, '#070d20');
    bgGrad.addColorStop(1, '#03050d');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, vw, vh);

    // 성운 구름 2개
    const neb1 = ctx.createRadialGradient(vw * 0.2, vh * 0.25, 10, vw * 0.2, vh * 0.25, vw * 0.32);
    neb1.addColorStop(0, 'rgba(99, 102, 241, 0.14)');
    neb1.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, vw, vh);

    const neb2 = ctx.createRadialGradient(vw * 0.82, vh * 0.72, 10, vw * 0.82, vh * 0.72, vw * 0.3);
    neb2.addColorStop(0, 'rgba(14, 165, 233, 0.13)');
    neb2.addColorStop(1, 'rgba(14, 165, 233, 0)');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, vw, vh);

    // 반짝이는 별빛
    for (const s of this.stars) {
      const tw = 0.45 + 0.55 * Math.sin(nowSec * s.speed + s.phase);
      ctx.globalAlpha = s.alpha * tw;
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.nx * vw, s.ny * vh, s.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 유성
    for (const st of this.shootingStars) {
      const p1 = this.worldToScreen(st.x, st.y);
      const p2 = this.worldToScreen(st.x - st.vx * 0.08, st.y - st.vy * 0.08);
      ctx.strokeStyle = `rgba(186, 230, 253, ${clamp(st.life, 0, 1) * 0.6})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // 월드 좌표 변환 적용 (행성 중심 0,0 + 미세 피격 흔들림)
    const shakeX = this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake : 0;
    const shakeY = this.screenShake > 0 ? (Math.random() - 0.5) * this.screenShake : 0;
    ctx.save();
    ctx.translate(vw * 0.5 + shakeX, vh * 0.5 + shakeY);
    ctx.scale(sc, sc);

    // 2. 2중 궤도 링 가이드 (내부: 원딜·지원 / 외부: 방벽·근접)
    ctx.setLineDash([6, 7]);
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.24)';
    ctx.beginPath();
    ctx.arc(0, 0, CONFIG.SPACE.innerRingRadius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.beginPath();
    ctx.arc(0, 0, CONFIG.SPACE.outerRingRadius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. 18개 궤도 거점(도킹 노드) 렌더링
    for (const node of ORBIT_NODES) {
      const occupied = Boolean(this.getHeroAtNode(node.id));
      const isHover = this.hoverNodeId === node.id;

      if (isHover && !occupied && !this.retreatMode && this.selectedHeroId) {
        const previewStats = this.computeHeroBaseStats(this.selectedHeroId);
        ctx.beginPath();
        ctx.arc(node.x, node.y, previewStats.range, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, isHover ? 16 : 13, 0, Math.PI * 2);
      if (this.retreatMode && occupied) {
        ctx.fillStyle = isHover ? 'rgba(239, 68, 68, 0.42)' : 'rgba(239, 68, 68, 0.2)';
        ctx.strokeStyle = '#f87171';
      } else if (isHover && !occupied) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.34)';
        ctx.strokeStyle = '#7dd3fc';
      } else if (!occupied) {
        ctx.fillStyle = node.ring === 0 ? 'rgba(74, 222, 128, 0.08)' : 'rgba(56, 189, 248, 0.09)';
        ctx.strokeStyle = node.ring === 0 ? 'rgba(74, 222, 128, 0.38)' : 'rgba(56, 189, 248, 0.4)';
      } else {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      }
      ctx.lineWidth = isHover ? 2 : 1.2;
      ctx.fill();
      ctx.stroke();

      if (!occupied) {
        ctx.fillStyle = node.ring === 0 ? 'rgba(134, 239, 172, 0.65)' : 'rgba(125, 211, 252, 0.65)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 4. 중앙 수호 행성 「에테리아」 렌더링
    this.renderPlanet(ctx, nowSec);

    // 5. 중력 견인 빔 (저지 중인 아군 함선 <-> 해적선 연결)
    for (const enemy of this.enemies) {
      if (!enemy.blockedById) continue;
      const blocker = this.heroes.find((h) => h.uid === enemy.blockedById);
      if (!blocker) continue;
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.58)';
      ctx.lineWidth = 2.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(blocker.x, blocker.y);
      ctx.lineTo(enemy.x, enemy.y);
      ctx.stroke();
      ctx.restore();
    }

    // 6. 레이저/플라즈마/수리 빔 잔상
    for (const b of this.beams) {
      const alpha = 1 - b.elapsed / b.duration;
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.stroke();
      ctx.restore();
    }

    // 7. 아군 방어 함선 렌더링
    for (const hero of this.heroes) {
      this.renderHero(ctx, hero, nowSec);
    }

    // 8. 해적 우주선 & 보스 기함 렌더링
    for (const enemy of this.enemies) {
      this.renderEnemy(ctx, enemy, nowSec);
    }

    // 9. 투사체 렌더링
    for (const p of this.projectiles) {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.isCrit ? 4.8 : 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 10. 폭발 파티클 & 링/충격파 이펙트
    for (const pt of this.particles) {
      ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    for (const ef of this.effects) {
      const t = ef.elapsed / ef.duration;
      const alpha = (1 - t) * (ef.alpha || 0.9);
      ctx.save();
      ctx.globalAlpha = clamp(alpha, 0, 1);
      if (ef.type === 'ring' || ef.type === 'shockwave') {
        const r = ef.radius + (ef.maxRadius - ef.radius) * t;
        ctx.strokeStyle = ef.color;
        ctx.lineWidth = ef.type === 'shockwave' ? 4 * (1 - t) + 1 : 2.2;
        ctx.beginPath();
        ctx.arc(ef.x, ef.y, r, 0, Math.PI * 2);
        ctx.stroke();
      } else if (ef.type === 'slash') {
        ctx.strokeStyle = ef.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ef.x - 14, ef.y - 12);
        ctx.lineTo(ef.x + 14, ef.y + 12);
        ctx.moveTo(ef.x + 12, ef.y - 12);
        ctx.lineTo(ef.x - 12, ef.y + 12);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 11. 플로팅 텍스트
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const ft of this.floatingTexts) {
      const alpha = 1 - ft.elapsed / ft.duration;
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.font = 'bold 12px "Malgun Gothic", sans-serif';
      ctx.fillStyle = '#020617';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();

    // 12. 상단 보스 체력 배너 (스크린 좌표)
    this.renderBossBanner(ctx, vw);
  }

  renderPlanet(ctx, nowSec) {
    const R = CONFIG.SPACE.planetRadius;
    const hpRatio = clamp(this.baseHp / Math.max(1, this.baseMaxHp), 0, 1);
    const isInvincible = this.potionBuffs.invincibleTimer > 0;

    // 외곽 대기권 글로우
    const glow = ctx.createRadialGradient(0, 0, R * 0.78, 0, 0, R * 1.48);
    glow.addColorStop(0, isInvincible ? 'rgba(250, 204, 21, 0.42)' : 'rgba(56, 189, 248, 0.34)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.48, 0, Math.PI * 2);
    ctx.fill();

    // 행성 본체 클리핑
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.clip();

    // 푸른 해양 그라디언트
    const seaGrad = ctx.createRadialGradient(-R * 0.35, -R * 0.35, R * 0.12, 0, 0, R * 1.05);
    seaGrad.addColorStop(0, '#38bdf8');
    seaGrad.addColorStop(0.55, '#0284c7');
    seaGrad.addColorStop(1, '#082f49');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(-R, -R, R * 2, R * 2);

    // 천천히 자전하는 녹지 대륙 패턴
    const shift = ((nowSec * 8) % (R * 2.4)) - R * 1.2;
    ctx.fillStyle = '#22c55e';
    ctx.globalAlpha = 0.72;
    for (const off of [shift, shift - R * 2.4, shift + R * 2.4]) {
      ctx.beginPath();
      ctx.ellipse(off - 14, -14, 24, 14, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(off + 24, 18, 28, 15, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(off - 32, 22, 16, 10, 0.15, 0, Math.PI * 2);
      ctx.fill();
    }

    // 구름 띠
    const cShift = ((nowSec * 13) % (R * 2.6)) - R * 1.3;
    ctx.fillStyle = '#e0f2fe';
    ctx.globalAlpha = 0.32;
    for (const off of [cShift, cShift - R * 2.6, cShift + R * 2.6]) {
      ctx.beginPath();
      ctx.ellipse(off, -24, 26, 5.5, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(off + 18, 6, 30, 6, 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 행성 입체 그림자 (우측 하단 밤 영역)
    const shade = ctx.createRadialGradient(-R * 0.4, -R * 0.4, R * 0.5, 0, 0, R * 1.15);
    shade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(0.75, 'rgba(2, 6, 23, 0.32)');
    shade.addColorStop(1, 'rgba(2, 6, 23, 0.78)');
    ctx.fillStyle = shade;
    ctx.fillRect(-R, -R, R * 2, R * 2);

    // 피격 시 붉은 플래시
    if (this.planetHitFlash > 0) {
      ctx.fillStyle = `rgba(239, 68, 68, ${this.planetHitFlash * 0.45})`;
      ctx.fillRect(-R, -R, R * 2, R * 2);
    }

    ctx.restore();

    // 행성 대기권 테두리
    ctx.strokeStyle = isInvincible ? '#fde047' : '#7dd3fc';
    ctx.lineWidth = isInvincible ? 3 : 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.stroke();

    // 외곽 에너지 쉴드 링 (HP 비율만큼 호로 표시)
    ctx.strokeStyle = isInvincible ? '#facc15' : hpRatio > 0.35 ? '#38bdf8' : '#f43f5e';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(0, 0, R + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * hpRatio);
    ctx.stroke();

    // 행성 라벨
    ctx.font = 'bold 11px "Malgun Gothic", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(`에테리아 ${Math.round(hpRatio * 100)}%`, 0, R + 20);
  }

  renderHero(ctx, hero, nowSec) {
    const lv = this.levels[hero.type] || 1;
    const tier = lv >= 75 ? 3 : lv >= 50 ? 2 : lv >= 25 ? 1 : 0;

    ctx.save();
    ctx.translate(hero.x, hero.y);

    // 위상 보호막 활성 링
    if (hero.shieldBuffTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.rotate(hero.angle);
    drawAllyShipGraphic(ctx, hero.type, tier, nowSec, hero.attackAnim, hero.shieldBuffTimer > 0);
    ctx.restore();

    // 아군 함선 HP 바
    const barW = 34;
    const barH = 4.5;
    const ratio = clamp(hero.hp / Math.max(1, hero.maxHp), 0, 1);
    ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
    ctx.fillRect(-barW / 2, -26, barW, barH);
    ctx.fillStyle = ratio > 0.45 ? '#4ade80' : ratio > 0.2 ? '#facc15' : '#ef4444';
    ctx.fillRect(-barW / 2, -26, barW * ratio, barH);

    // 저지 수 표시 (이지스함 / 강습함)
    if (hero.type === 'aegis' || hero.type === 'striker') {
      const load = this.getHeroCurrentBlockLoad(hero.uid);
      const cap = this.getHeroBlockCapacity(hero);
      if (load > 0) {
        ctx.font = 'bold 9.5px "Malgun Gothic", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#bae6fd';
        ctx.fillText(`${load}/${cap}`, 0, 24);
      }
    }

    ctx.restore();
  }

  renderEnemy(ctx, enemy, nowSec) {
    ctx.save();
    ctx.translate(enemy.x, enemy.y);

    ctx.save();
    ctx.rotate(enemy.angle);
    drawPirateShipGraphic(ctx, enemy.type, enemy.color, enemy.radius, nowSec, enemy.isBoss);
    ctx.restore();

    // 상태이상 표시 (마비 / 감속)
    if (enemy.stunTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, enemy.radius + 4, 0, Math.PI * 2);
      ctx.stroke();
    } else if (enemy.slowTimer > 0) {
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.65)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.arc(0, 0, enemy.radius + 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 해적선 HP 바
    const barW = enemy.isBoss ? 56 : 30;
    const barH = enemy.isBoss ? 6 : 4;
    const ratio = clamp(enemy.hp / Math.max(1, enemy.maxHp), 0, 1);
    const yOff = -enemy.radius - 10;
    ctx.fillStyle = 'rgba(2, 6, 23, 0.85)';
    ctx.fillRect(-barW / 2, yOff, barW, barH);
    ctx.fillStyle = enemy.isBoss ? '#f43f5e' : '#fb923c';
    ctx.fillRect(-barW / 2, yOff, barW * ratio, barH);

    ctx.restore();
  }

  renderBossBanner(ctx, vw) {
    const boss = this.enemies.find((e) => e.isBoss && e.hp > 0);
    if (!boss) return;

    const barW = Math.min(420, vw - 40);
    const x = (vw - barW) * 0.5;
    const y = 10;
    const ratio = clamp(boss.hp / Math.max(1, boss.maxHp), 0, 1);

    ctx.save();
    ctx.fillStyle = 'rgba(15, 10, 28, 0.88)';
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 1.6;
    ctx.fillRect(x, y, barW, 32);
    ctx.strokeRect(x, y, barW, 32);

    ctx.fillStyle = '#e11d48';
    ctx.fillRect(x + 4, y + 18, (barW - 8) * ratio, 9);

    ctx.font = 'bold 12px "Malgun Gothic", sans-serif';
    ctx.fillStyle = '#fecdd3';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`🚨 ${boss.name}  (${Math.ceil(boss.hp)} / ${boss.maxHp})`, vw * 0.5, y + 10);
    ctx.restore();
  }
}

// 앱 시작 및 PWA Service Worker 등록
window.addEventListener('DOMContentLoaded', () => {
  window.defenders2Game = new Defenders2Game();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
