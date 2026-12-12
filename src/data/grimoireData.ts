export interface GrimoireChapter {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  content: {
    heading: string;
    paragraphs: string[];
    runeSvg?: string;
    metadata?: { label: string; value: string }[];
  }[];
}

export const GRIMOIRE_CHAPTERS: GrimoireChapter[] = [
  {
    id: 'magic_spells',
    title: '魔法咒印篇',
    subtitle: '古賢者傳承的秘術符文',
    iconName: 'Wand2',
    content: [
      {
        heading: '開啟之門（Gateway）',
        paragraphs: [
          '跨越世界障壁的至高禁忌魔法。必須由內心毫無雜念、具備純潔靈魂的「見習魔法師」揮動合格的魔杖方可施展。',
          '在空間的薄弱節點（如鏡面、古老水池或林間空地）描繪出雙同心圓符文，以思念為引導，即可在現實世界與繪本國之間開啟光之通道。'
        ],
        runeSvg: 'gateway',
        metadata: [
          { label: '魔法學派', value: '時空界隈秘術' },
          { label: '魔力消耗', value: '心靈共鳴（無常規MP消耗）' },
          { label: '詠唱媒介', value: '老舊的魔杖、魔法大典' }
        ]
      },
      {
        heading: '分享色彩（Share Color）與 點亮色彩（Light Color）',
        paragraphs: [
          '繪本國的居民都靠心裡的色彩過日子。當某個人的色彩被冰霜女王的寒冬咒語凍走，就會變得灰撲撲、提不起勁，成為「褪色者」。',
          '帶著【色彩瓶】的見習魔法師，可以請色彩滿溢的人分享一點點光彩，再把它點亮在褪色者身上，讓他們重新變得有精神。'
        ],
        runeSvg: 'heart',
        metadata: [
          { label: '核心道具', value: '色彩瓶（Heart Bottle）' },
          { label: '心靈要素', value: '善良、勇氣、熱情、信念' },
          { label: '施法準則', value: '不可強取，只能採集自願溢出之光' }
        ]
      },
      {
        heading: '元素法術三昧：火球、冰霜與星穹脈衝',
        paragraphs: [
          '【火球術】：凝聚大氣中活躍的火精靈，對木系植物生物造成雙倍灼燒破壞。',
          '【冰霜術】：以極低溫急凍空氣中的水分子，壓制火系魔物的烈焰並延緩敵人的攻勢。',
          '【星辰脈衝】：引動太虛星辰之力的全場光明爆破，是諾亞獨有的天賦魔導威能。'
        ],
        runeSvg: 'elements',
        metadata: [
          { label: '施法要點', value: '掌握敵方屬性剋制，事半功倍' }
        ]
      }
    ]
  },
  {
    id: 'familiars_compendium',
    title: '使魔全書篇',
    subtitle: '心靈共鳴孕育的幻獸夥伴',
    iconName: 'Sparkles',
    content: [
      {
        heading: '何為使魔（Familiars / イマージェン）？',
        paragraphs: [
          '使魔是誕生於人心深處情感與自然精靈共鳴的奇妙生靈。只有具備純潔靈魂與心靈之琴的魔法師才能馴服並指揮牠們。',
          '使魔與主人共享心靈視界。在戰鬥中，主人可以將魔力傳輸給使魔，使魔也能代替主人抵擋猛烈的物理攻勢。'
        ],
        metadata: [
          { label: '使魔星象', value: '太陽（物理）、月亮（魔法）、星星（敏捷）、雙子（全能）' },
          { label: '飼育方式', value: '投餵點心甜品提升對應能力值' }
        ]
      },
      {
        heading: '代表性使魔：小盾兵（Buckle）與它的進化',
        paragraphs: [
          '小盾兵是金穗平原最常見的太陽星象使魔：一隻背著硬殼、舉著藍色小圓盾的犰狳劍士，個子小卻從不退縮。',
          '當小盾兵等級提升並食用進化星露時，將能蛻變為高階形態【鐵殼小盾】或【金光守護者】！'
        ],
        metadata: [
          { label: '最愛食物', value: '香濃巧克力（+攻擊力）' },
          { label: '特技必殺', value: '迴旋盾斬' }
        ]
      }
    ]
  },
  {
    id: 'world_history',
    title: '繪本國見聞錄',
    subtitle: '閣樓繪本與繪本國的故事',
    iconName: 'Globe',
    content: [
      {
        heading: '會呼吸的繪本（The Living Storybook）',
        paragraphs: [
          '外婆的舊繪本其實是通往繪本國的門。只要翻開它的人心裡懷著真誠的願望，書頁就會化成一條光之小徑。',
          '諾亞的外婆小時候也走過這條路。如今輪到諾亞，去救出被封印的賢者薇拉，帶回能讓人恢復元氣的回春花。'
        ],
        metadata: [
          { label: '現實世界', value: '海邊小鎮・外婆家的閣樓' },
          { label: '繪本國', value: '鈴蘭城、金穗平原、冰霜女王的冰塔' }
        ]
      },
      {
        heading: '守時精靈滴答的傳說',
        paragraphs: [
          '住在黃銅懷錶裡的小精靈滴答，是繪本國最愛碎碎念、卻最守時的引路人。五十年前陪外婆冒險後，就在懷錶裡睡著了。',
          '直到諾亞翻開繪本、懷錶重新走動，滴答才終於醒來！'
        ]
      }
    ]
  }
];
