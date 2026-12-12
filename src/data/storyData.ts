import { StoryNode } from '../types/game';

export const STORY_NODES: Record<string, StoryNode> = {
  prologue_start: {
    id: 'prologue_start',
    chapter: '序章：閣樓的繪本與懷錶精靈',
    location: '海邊小鎮 · 外婆家的閣樓',
    narrative: [
      '外婆住院了。你在閣樓角落找到一本她小時候最愛的舊繪本，封面上的金色星星已經有些褪色。',
      '窗外的夕陽灑進閣樓，灰塵在光線裡緩緩飄浮，四周安靜得只聽得見你的心跳。',
      '你翻開繪本的瞬間，夾在書頁間的黃銅懷錶突然「滴答、滴答」地走了起來！',
      '懷錶蓋「喀」地彈開——一個長著透明小翅膀的小精靈伸了個大懶腰，飛了出來！'
    ],
    drippyQuote: '哎呀呀！睡了整整五十年，總算醒啦！我是繪本國的守時精靈滴答！你外婆小時候也去過繪本國喔～聽好了，繪本國的賢者薇拉被冰霜女王封印了，只要救出她，她花園裡的「回春花」或許就能治好你外婆的病！',
    choices: [
      {
        text: '【學習魔法】翻開《魔法大典》，學習開啟異世界通道的禁忌魔法【開啟之門（Gateway）】。',
        actionId: 'learn_gateway',
        leadToNodeId: 'learn_gateway_node',
        effect: {
          gainItem: '魔法大典（初級頁面）',
          mpChange: 15,
        }
      },
      {
        text: '【詢問細節】向滴答詢問：「褪色是什麼意思？繪本國究竟是個什麼樣的地方？」',
        actionId: 'ask_drippy',
        leadToNodeId: 'ask_drippy_node',
      },
      {
        text: '【準備行李】在房間裡搜索，看看有沒有外婆留下的舊物或能用作冒險道具的東西。',
        actionId: 'search_room',
        leadToNodeId: 'search_room_node',
        effect: {
          gainItem: '外婆的懷錶與色彩瓶',
          gainHeart: 'kindness',
        }
      },
      {
        text: '【緊握魔杖】凝視外婆留在繪本裡的舊魔杖，深吸一口氣，下定決心踏上旅程。',
        actionId: 'resolve_journey',
        leadToNodeId: 'resolve_node',
        effect: {
          gainHeart: 'courage',
        }
      }
    ]
  },

  ask_drippy_node: {
    id: 'ask_drippy_node',
    chapter: '序章：褪色者與冰霜女王',
    location: '海邊小鎮 · 外婆家的閣樓',
    narrative: [
      '滴答在你頭頂繞了一圈，懷錶指針轉得飛快，一副「交給我吧」的得意模樣。',
      '「聽好了小鬼！繪本國的居民全靠心裡的『色彩』過日子——開心是金黃色、勇氣是火紅色、溫柔是粉紅色！」',
      '「可是冰霜女王施了寒冬咒語，好多人的色彩被凍走了，變成灰撲撲、什麼都提不起勁的『褪色者』……」',
      '「賢者薇拉就是被冰霜女王關進冰塔裡的！只要你救出她，就能帶回回春花！」'
    ],
    drippyQuote: '所以別像個愛哭鬼一樣啦！拿起魔杖，你可是天生就看得見色彩的魔法師啊！',
    choices: [
      {
        text: '「我明白了！滴答，教我怎麼打開通往繪本國的門！」',
        actionId: 'learn_gateway',
        leadToNodeId: 'learn_gateway_node',
      },
      {
        text: '「在出發前，我想在閣樓裡找找外婆留下的東西。」',
        actionId: 'search_room',
        leadToNodeId: 'search_room_node',
        effect: {
          gainItem: '外婆的手縫護身符',
          gainHeart: 'kindness',
        }
      }
    ]
  },

  search_room_node: {
    id: 'search_room_node',
    chapter: '序章：外婆的遺物與色彩瓶',
    location: '海邊小鎮 · 閣樓的舊衣櫃',
    narrative: [
      '你輕輕拉開書桌抽屜，在厚厚的圖畫紙下，發現了一只精緻的水晶空瓶，瓶口雕刻著太陽與月亮的紋樣。',
      '滴答眼睛一亮：「唷！這不是【色彩瓶（Color Bottle）】嗎？！還有外婆的舊手帕！」',
      '當你緊握色彩瓶時，心中對外婆那份純粹的溫柔與善意化作一團翠綠色的光芒，緩緩流入瓶中——',
      '✨ 獲得了【善良的色彩光點（Kindness）】！'
    ],
    drippyQuote: '太棒了小子！這瓶子能裝進大家分享的色彩，拿來幫褪色的人恢復精神最有用啦！',
    choices: [
      {
        text: '翻開古老手冊，開始學習【開啟之門（Gateway）】！',
        actionId: 'learn_gateway',
        leadToNodeId: 'learn_gateway_node',
      }
    ]
  },

  learn_gateway_node: {
    id: 'learn_gateway_node',
    chapter: '第一章：命運的交界與開啟之門',
    location: '海邊小鎮 · 荒廢的城鎮廣場水池',
    narrative: [
      '你翻開厚重的《魔法大典》，書頁在微風中無風自翻，停在散發金芒的一頁。',
      '上面繪製著神秘的同心圓魔法符文【開啟之門（Gateway）】。',
      '在滴答的引導下，你們來到閣樓那面老舊的落地鏡前。你舉起魔杖，集中精神在心頭默念咒文……',
      '轟！虛空中泛起如同水波般的金色漣漪，一道通往異世界的巨大光之門轟然洞開！',
      '微風與青草的香氣撲面而來，繪本書頁化成的光芒將你與滴答徹底包圍！'
    ],
    drippyQuote: '抓緊啦小子！穿過這道門，前面就是傳說中的魔法國度——繪本國！',
    choices: [
      {
        text: '踏入光芒之門，降臨繪本國的青翠草原【金穗平原（Goldfield）】！',
        actionId: 'enter_ninokuni',
        leadToNodeId: 'summerlands_entry',
        effect: {
          gainHeart: 'courage',
        }
      }
    ]
  },

  summerlands_entry: {
    id: 'summerlands_entry',
    chapter: '第一章：金穗平原與使魔的共鳴',
    location: '繪本國 · 金穗平原平原',
    narrative: [
      '當光芒消散，眼前是一片望不到邊際的蔚藍天空與翠綠丘陵！',
      '遠方的群山之上，座落著壯麗的童話城堡——兔耳族與狐耳族的國度【鈴蘭城】。',
      '但在進入王國之前，一隻背著硬殼、舉著藍色小圓盾的小犰狳從灌木叢中滾了出來！',
      '那是【小盾兵（Buckle）】！牠眨著大眼睛看著你，感受到你心靈的純淨，主動跳到你的肩頭！'
    ],
    drippyQuote: '哇哈哈！這不是戰士型使魔小盾兵嗎！小子，你天生就有馴服使魔的心靈共鳴天賦啊！以後牠就是你的第一位戰鬥夥伴啦！',
    choices: [
      {
        text: '「請多指教，小盾兵！」伸出手與使魔碰拳，前往【深幽之森】尋找巨木長老。',
        actionId: 'enter_deep_wood',
        leadToNodeId: 'deep_wood_gate',
        effect: {
          gainItem: '夥伴：使魔小盾兵加入隊伍！',
        }
      }
    ]
  },

  deep_wood_gate: {
    id: 'deep_wood_gate',
    chapter: '第二章：深幽之森的異變',
    location: '深幽之森 · 古木入口',
    narrative: [
      '古樹參天的深幽之森瀰漫著幽靜的霧氣與發光的螢火蟲。',
      '傳說森林深處的【巨木長老】守護著這片大地，並知曉通往兔耳王國的古老秘密。',
      '然而，空氣中卻傳來沉重的震動聲與野獸的怒吼！',
      '原本溫和的【森林守衛】雙眼泛著不祥的漆黑紫光，巨木巨石化作的雙臂狂暴地砸向四周樹木！'
    ],
    drippyQuote: '糟了！那傢伙被冰霜女王的咒語凍走了【溫柔的粉紅色】！現在牠眼裡只有破壞！小子，我們必須打倒牠的狂暴狀態，再用【色彩瓶】把善良還給牠！',
    choices: [
      {
        text: '【進入戰鬥】拔出魔杖，召喚使魔小盾兵，迎戰【狂暴森之守衛】！',
        actionId: 'trigger_guardian_battle',
        leadToNodeId: 'after_guardian_battle',
        effect: {
          triggerBattle: 'forest_guardian',
        }
      },
      {
        text: '【觀察弱點】先讓滴答分析守衛的行動模式，尋找破綻。',
        actionId: 'observe_boss',
        leadToNodeId: 'observe_boss_node',
      }
    ]
  },

  observe_boss_node: {
    id: 'observe_boss_node',
    chapter: '第二章：滴答的戰術秘傳',
    location: '深幽之森 · 樹冠掩蔽處',
    narrative: [
      '你與滴答伏在灌木後仔細觀察。',
      '森林守衛揮拳後有短暫的遲鈍破綻，且胸口刻印著古木核心，對【火球術】十分畏懼！',
      '滴答壓低聲音說：「記住戰鬥要訣！當牠準備重擊時立刻按【防禦（Guard）】降低傷害！」',
      '「戰場上會掉落綠色（回復HP）與藍色（回復MP）的光珠，還有千載難逢的【金色奇蹟光珠】！」',
      '「最重要的是：當把牠 HP 打到 40 以下時，立刻使用【色彩瓶】注入善良碎片，就能徹底解救牠！」'
    ],
    drippyQuote: '準備好了嗎諾亞？讓這個大塊頭清醒過來吧！',
    choices: [
      {
        text: '【迎戰森林守衛】展開戰鬥！',
        actionId: 'trigger_guardian_battle',
        leadToNodeId: 'after_guardian_battle',
        effect: {
          triggerBattle: 'forest_guardian',
        }
      }
    ]
  },

  after_guardian_battle: {
    id: 'after_guardian_battle',
    chapter: '第三章：巨木長老的祝福與新啟程',
    location: '深幽之森 · 聖泉巨木',
    narrative: [
      '狂暴的守衛身上黑氣消散，翠綠的善良光芒在胸膛重新亮起。',
      '巨木長老緩緩睜開慈祥的雙眼，整座森林的花朵同時盛開！',
      '「純潔的心靈救世主啊……謝謝你拯救了森之守護者。這本《魔法大典》的遺失書頁，交予汝等。」',
      '你接過古老書頁，大典中解鎖了更多強大的精靈魔法與使魔煉化配方！',
      '前方的森林大道豁然開朗，直通宏偉繁榮的【鈴蘭城】！'
    ],
    drippyQuote: '小子，幹得漂亮！兔耳族的國度就在眼前，聽說那裡的兔國王陛下最近也變得怪怪的，我們快去瞧瞧！',
    choices: [
      {
        text: '翻閱剛解鎖的《魔法大典》，檢視新的魔法與使魔。',
        actionId: 'open_grimoire',
        leadToNodeId: 'dingdongdell_arrival',
        effect: {
          gainItem: '魔法大典：解鎖火球術與治癒秘文',
        }
      },
      {
        text: '馬不停蹄啟程，前往兔耳族的國度【鈴蘭城】！',
        actionId: 'goto_dingdongdell',
        leadToNodeId: 'dingdongdell_arrival',
        effect: {
          gainHeart: 'enthusiasm',
        }
      }
    ]
  },

  dingdongdell_arrival: {
    id: 'dingdongdell_arrival',
    chapter: '第四章：兔耳族的王國——鈴蘭城',
    location: '鈴蘭城 · 噴水廣場',
    narrative: [
      '穿過高聳的白色城門，石板路上到處是長著長長兔耳的親切市民！',
      '烤胡蘿蔔派的攤位香氣四溢，風車在河邊慢慢轉動，宛如一幅童話繪卷。',
      '然而，王宮門口的侍衛卻愁眉苦臉地嘆氣：',
      '「偉大的兔王葛藍十四世陛下……突然對任何事情都提不起勁，整天躺在王座上發呆，連最愛的胡蘿蔔餅乾都不碰了！」',
      '滴答拍了拍腦門：「果然！國王陛下也是被凍走了【熱情的金紅色】的褪色者！」'
    ],
    drippyQuote: '小子！我們要去尋找擁有滿滿熱情的人，請他分享一點熱情的色彩，然後去王宮治癒國王陛下！',
    choices: [
      {
        text: '前往城鎮的工匠街，尋找整天揮汗打造神兵的熱血鐵匠大叔！',
        actionId: 'find_blacksmith',
        leadToNodeId: 'blacksmith_quest',
      },
      {
        text: '在王國競技場中挑戰更多使魔對手，強化小盾兵的戰力！',
        actionId: 'arena_training',
        leadToNodeId: 'arena_node',
      }
    ]
  },

  blacksmith_quest: {
    id: 'blacksmith_quest',
    chapter: '第四章：滿溢的熱情之心',
    location: '鈴蘭城 · 蒸氣鐵匠鋪',
    narrative: [
      '鐵匠鋪裡傳來鏗鏘有力的打鐵聲，火花四濺！',
      '熱血沸騰的兔耳鐵匠大叔揮舞著巨錘：「哈哈哈！為了打造出繪本國最強的勇者之劍，老夫就算三天三夜不睡覺也充滿幹勁啦！」',
      '滴答小聲對你說：「看見沒！這大叔全身冒著金紅色的光彩，熱情都快滿出來溢出整個鋪子啦！」',
      '諾亞輕念【分享色彩（Share Color）】咒語，一縷火紅的光彩從鐵匠的錘子上飄起，飛進了色彩瓶！',
      '✨ 成功獲得了【熱情的金紅色彩】！'
    ],
    drippyQuote: '好耶！這下我們就能去王宮，把這份熱情點亮在兔國王身上，讓他恢復精神了！',
    choices: [
      {
        text: '前往鈴蘭王宮，拯救兔王葛藍！',
        actionId: 'heal_king',
        leadToNodeId: 'king_healed_node',
        effect: {
          gainItem: '王室通行證與賢者之杖',
        }
      }
    ]
  },

  king_healed_node: {
    id: 'king_healed_node',
    chapter: '終曲：奇蹟之光與無盡的旅途',
    location: '鈴蘭王宮 · 兔之王座',
    narrative: [
      '在王宮大殿，諾亞高高舉起色彩瓶，念動【點亮色彩（Light Color）】之咒！',
      '璀璨的金紅光彩落在兔國王身上，國王陛下一躍而起，長耳朵豎得筆直，雙眼神采奕奕！',
      '「哈哈哈哈！本王感覺全身充滿了力量！來人啊！賞賜這位年輕的魔法師諾亞最高榮譽！」',
      '國王賜予你象徵純潔魔法師的披風與王室徽記，並指引了前往冰霜女王冰塔的方向。',
      '窗外，微風吹拂著繪本國的無垠大地。你知道，尋找回春花的旅程才剛剛展開，但你的身邊已有最可靠的滴答與忠誠使魔夥伴！'
    ],
    drippyQuote: '小子，做得好啊！這才只是偉大冒險的起點呢，繼續邁進吧，繪本國的小小救星！',
    choices: [
      {
        text: '【重溫冒險】返回序章海邊小鎮，嘗試不同的選擇與自由對話！',
        actionId: 'restart_story',
        leadToNodeId: 'prologue_start',
      },
      {
        text: '【前往使魔戰鬥模式】在戰鬥競技場挑戰強大的遠古巨獸！',
        actionId: 'switch_to_battle',
        leadToNodeId: 'arena_node',
      }
    ]
  },

  arena_node: {
    id: 'arena_node',
    chapter: '番外：鈴蘭競技場',
    location: '鈴蘭 · 幻獸鬥技場',
    narrative: [
      '競技場中人聲鼎沸，來自各地的馴魔師與古代魔獸在此切磋技藝！',
      '在這裡，你可以隨時切換使魔出戰、嘗試火球術與冰霜法術、收集掉落的奇蹟光珠！'
    ],
    drippyQuote: '想要磨練戰鬥技巧嗎小子？儘管放馬過來吧！',
    choices: [
      {
        text: '返回故事章節',
        actionId: 'back_to_story',
        leadToNodeId: 'dingdongdell_arrival',
      }
    ]
  }
};
