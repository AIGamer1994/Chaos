(function (root) {
'use strict';
// ===== 以下直接取自 index1.html（原樣搬移）：牌資料 =====
// --- 卡牌定義 ---
const CARD_DEFS = [
    { v: 13, n: '地獄領主', id: 'HELL_LORD', suit: 'heart' },
    { v: 13, n: '克蘇魯', id: 'CTHULHU', suit: 'spade' },
    { v: 13, n: '滑飄', id: 'SLIP', suit: 'club' },
    { v: 12, n: '九尾狐', id: 'NINE_TAILS', suit: 'diamond' },
    { v: 10, n: '美猴王', id: 'MONKEY_KING', suit: 'diamond' },
    { v: 13, n: '閻王', id: 'DEATH', suit: 'diamond' },
    { v: 12, n: '不死鳥', id: 'PHOENIX', suit: 'heart' },
    { v: 12, n: '外星人', id: 'ALIEN', suit: 'spade' },
    { v: 12, n: '南瓜王', id: 'PUMPKIN_KING', suit: 'club' },
    { v: 7, n: '魔龍', id: 'DRAGON', suit: 'heart' },
    { v: 11, n: '海怪', id: 'SEA_MONSTER', suit: 'spade' },
    { v: 11, n: '牛頭馬面', id: 'OXHORSE', suit: 'diamond' },
    { v: 11, n: '大天狗', id: 'TENGU', suit: 'club' },
    { v: 10, n: '吸血鬼', id: 'VAMPIRE', suit: 'heart' },
    { v: 10, n: '狼人', id: 'WEREWOLF', suit: 'spade' },
    { v: 8, n: '巨魔', id: 'TROLL', suit: 'spade' },
    { v: 9, n: '夢魘', id: 'NIGHTMARE', suit: 'heart' },
    { v: 8, n: '死靈法師', id: 'NECROMANCER', suit: 'heart' },
    { v: 8, n: '赤鬼', id: 'RED_OGRE', suit: 'club' },
    { v: 8, n: '年獸', id: 'NIAN', suit: 'diamond' },
    { v: 9, n: '沙蟲', id: 'SANDWORM', suit: 'spade' },
    { v: 9, n: '夜叉', id: 'YAKSHA', suit: 'club' },
    { v: 9, n: '將臣', id: 'QUEEN', suit: 'diamond' },
    { v: 10, n: '無頭騎士', id: 'HEADLESS', suit: 'club' },
    { v: 7, n: '奇美拉', id: 'CHIMERA', suit: 'spade' },
    { v: 11, n: '地獄犬', id: 'HELLHOUND', suit: 'heart' },
    { v: 7, n: '雪女', id: 'SPIDER', suit: 'club' },
    { v: 7, n: '蜘蛛精', id: 'TREANT', suit: 'diamond' },
    { v: 6, n: '魅魔', id: 'SUCCUBUS', suit: 'heart' },
    { v: 6, n: '美杜莎', id: 'MEDUSA', suit: 'spade' },
    { v: 6, n: '裂口女', id: 'KUCHISAKE', suit: 'club' },
    { v: 6, n: '鬼娃娃', id: 'GHOST_DOLL', suit: 'diamond' },
    { v: 5, n: '女巫', id: 'WITCH', suit: 'heart' },
    { v: 5, n: '石像鬼', id: 'GARGOYLE', suit: 'spade' },
    { v: 5, n: '花子', id: 'HANAKO', suit: 'club' },
    { v: 5, n: '稻草人', id: 'SCARECROW', suit: 'diamond' },
    { v: 4, n: '科學怪人', id: 'FRANKENSTEIN', suit: 'heart' },
    { v: 4, n: '牛頭人', id: 'MINOTAUR', suit: 'spade' },
    { v: 4, n: '八尺大人', id: 'HACHISHAKU', suit: 'club' },
    { v: 4, n: '半獸人', id: 'ORC', suit: 'diamond' },
    { v: 3, n: '木乃伊', id: 'MUMMY', suit: 'heart' },
    { v: 3, n: '幽靈', id: 'GHOST', suit: 'spade' },
    { v: 3, n: '河童', id: 'KAPPA', suit: 'club' },
    { v: 3, n: '樹精', id: 'DRYAD', suit: 'diamond' },
    { v: 2, n: '喪屍', id: 'ZOMBIE' },
    { v: 1, n: '骷髏', id: 'SKELETON' }
];
const SUITS = ['spade', 'club', 'heart', 'diamond'];
const SUIT_SYMBOLS = { spade: '♠', club: '♣', heart: '♥', diamond: '♦' };
const SPECIALS = { 
    MOON: { n: '月亮', v: 0, id: 'MOON' }, 
    PUMPKIN: { n: '南瓜', v: 0, id: 'PUMPKIN' },
    BLOOD: { n: '鮮血', v: 0, id: 'BLOOD' },
    CLOUD: { n: '筋斗雲', v: 0, id: 'CLOUD' },
    NEEDLE: { n: '定海神針', v: 0, id: 'NEEDLE' },
    RED_JOKER: { n: '紅小丑', v: 0, id: 'RED_JOKER' },
    BLUE_JOKER: { n: '藍小丑', v: 0, id: 'BLUE_JOKER' }
};

// ===== 四張 13 號牌的機制版本 =====
// 'new'：面前持有滿 4 輪即勝利（克蘇魯＝額外回合、地獄領主＝棄牌、滑飄＝移牌、閻王＝保護）
// 'legacy'：舊機制（牌庫抽完勝／猜牌／最終比點最低者勝／最終比點加棄牌堆）——程式仍保留，把對應牌改成 'legacy' 即可還原
// 魔龍／巨魔／死靈法師：'new'＝花色版（魔龍：♥最少且每人棄紅牌；巨魔：♠最少且奪牌；死靈法師：♥最少）；'legacy'＝原本機制（點數總和≥30重派手牌／≥10兩張比手牌／≤2三張）
const CARD_MODE = { CTHULHU: 'new', HELL_LORD: 'new', SLIP: 'new', DEATH: 'new', DRAGON: 'new', TROLL: 'new', NECROMANCER: 'new' };
const isNew = id => CARD_MODE[id] === 'new';
const HOLD3 = ['CTHULHU', 'HELL_LORD', 'SLIP', 'DEATH'];
const isHold3 = c => !!c && HOLD3.includes(c.id) && isNew(c.id);
const CARD_GUIDE = [
    { id: 'RED_JOKER', n: '紅小丑', victory: '打出前，自己面前區有藍小丑。', effect: '選擇任何玩家面前區任意一張紅色牌，發動其效果。' },
    { id: 'BLUE_JOKER', n: '藍小丑', victory: '打出前，自己面前區有紅小丑。', effect: '選擇任何玩家面前區任意一張藍色牌，發動其效果。' },
    { id: 'CTHULHU', n: '克蘇魯', victory: '如果牌庫抽完且無人達成勝利條件，則持有克蘇魯的玩家獲勝。', effect: '令目標（可選自己）把手牌放到面前，並從牌庫重抽 1 張。' },
    { id: 'HELL_LORD', n: '地獄領主', victory: '打出時，猜中兩位玩家手牌。', effect: '猜兩位玩家手牌，猜中後放置於自己面前。' },
    { id: 'SLIP', n: '滑飄', victory: '手持此牌時，最終比點改為點數最低者獲勝。', effect: '最終結算比點前，可將自己面前區一張牌移到其他玩家面前。' },
    { id: 'NINE_TAILS', n: '九尾狐', victory: '打出前，自己面前區至少有５款不同妖怪。', effect: '面前牌被棄時，可選擇棄掉九尾狐抵消（該牌留在面前），再抽 1 張補回手牌。' },
    { id: 'MONKEY_KING', n: '美猴王', victory: '打出後獲得猴子標記；面前集齊筋斗雲與定海神針即獲勝。', effect: '把筋斗雲與定海神針各自隨機插入牌堆（不重洗整副牌）。' },
    { id: 'OXHORSE', n: '牛頭馬面', victory: '手持此牌時，閻王獲勝則共同勝利（放在面前不算）。', effect: '從牌堆找出閻王，代替目前手牌，目前手牌進入棄牌堆。' },
    { id: 'TENGU', n: '大天狗', victory: '手持此牌時，滑飄獲勝則共同勝利（放在面前不算）。', effect: '從牌堆找出滑飄，代替目前手牌，目前手牌進入棄牌堆。' },
    { id: 'DEATH', n: '閻王', victory: '手持此牌時，最終比點總分額外加上棄牌堆張數。', effect: '從棄牌堆選一張牌與自己手牌交換。' },
    { id: 'CLOUD', n: '筋斗雲', victory: '無（美猴王集齊條件之一）。', effect: '抽到時放到自己面前，再抽一張並繼續回合。' },
    { id: 'NEEDLE', n: '定海神針', victory: '無（美猴王集齊條件之一）。', effect: '抽到時放到自己面前，再抽一張並繼續回合。' },
    { id: 'PUMPKIN_KING', n: '南瓜王', victory: '南瓜牌出現過後，同時打出骷髏／無頭騎士+南瓜王。', effect: '抽到必須打出，不能放入暗牌。可與骷髏／無頭騎士一起打出。' },
    { id: 'PHOENIX', n: '不死鳥', victory: '重生三次後，擁有不死鳥的玩家直接勝利。', effect: '在面前被棄牌時，在面前區點數總和最少的玩家面前重生（同分隨機）。' },
    { id: 'ALIEN', n: '外星人', victory: '打出前，除你以外，其他玩家都在叫糊狀態。', effect: '查看牌堆頂的 1 張牌，再決定是否與手牌交換（手牌放到牌堆頂）。' },
    { id: 'DRAGON', n: '魔龍', victory: '打出前，自己面前區的牌點數總和大於或等於３０。', effect: '查看所有人手牌，並重新派發。' },
    { id: 'SEA_MONSTER', n: '海怪', victory: '手持此牌時，克蘇魯獲勝則共同勝利（放在面前不算）。', effect: '從牌堆找出克蘇魯，代替目前手牌，目前手牌進入棄牌堆。' },
    { id: 'VAMPIRE', n: '吸血鬼', victory: '達成條件成功從暗牌中召喚。', effect: '鮮血牌出現後且面前區點數為 0 時可從暗牌堆拿出。' },
    { id: 'WEREWOLF', n: '狼人', victory: '月亮牌出現時手握此牌。', effect: '棄掉面前區數值最大的牌，包括狼人自己。' },
    { id: 'SANDWORM', n: '沙蟲', victory: '打出前，自己面前區至少有２張藍色牌，而且你是場上面前區最多藍色牌的玩家（平手不算）。', effect: '查看所有人手牌，並選一張與自己的手牌交換。' },
    { id: 'YAKSHA', n: '夜叉', victory: '打出前，自己面前區至少有１張藍色牌，而且你是場上面前區最少藍色牌的玩家（平手不算）。', effect: '查看牌庫頂與玩家數目相同張數的牌，重排次序後放回牌堆。' },
    { id: 'QUEEN', n: '將臣', victory: '打出前，自己面前區至少有１張紅色牌，而且你是場上面前區最少紅色牌的玩家（平手不算）。', effect: '查看牌庫頂（玩家數目－１）張牌，每張可選擇放進棄牌堆或放回牌堆。' },
    { id: 'NIGHTMARE', n: '夢魘', victory: '打出前，自己面前區至少有２張紅色牌，而且你是場上面前區最多紅色牌的玩家（平手不算）。', effect: '查看暗牌及備用牌的卡。' },
    { id: 'NECROMANCER', n: '死靈法師', victory: '打出前，自己面前區至少有３張數值２以下的牌。', effect: '從棄牌區選一張放到自己面前。' },
    { id: 'TROLL', n: '巨魔', victory: '打出前，自己面前區至少有２張１０或以上的牌。', effect: '比手牌大，手牌較小的放在面前較大者面前。' },
    { id: 'RED_OGRE', n: '赤鬼', victory: '打出前，自己面前區至少有２張♣牌，而且你是場上面前區最多♣牌的玩家（平手也算）。', effect: '翻牌，如果大於等於７，加到面前區，否則進入棄牌區（不死鳥和鬼娃娃不會）。' },
    { id: 'NIAN', n: '年獸', victory: '打出前，自己面前區至少有２張♦牌，而且你是場上面前區最多♦牌的玩家（平手也算）。', effect: '翻牌，如果小於等於７，加到面前區，否則進入棄牌區（不死鳥和鬼娃娃不會）。' },
    { id: 'HEADLESS', n: '無頭騎士', victory: '南瓜牌打出後，手上同時有骷髏和南瓜王。', effect: '將棄牌區或他人面前的【南瓜王】放到自己面前。' },
    { id: 'CHIMERA', n: '奇美拉', victory: '打出前，自己面前區至少有１張♠牌，而且你是場上面前區最少♠牌的玩家（平手也算）。', effect: '每位玩家棄掉一張藍色牌，有多張時玩家自己選棄哪張。' },
    { id: 'HELLHOUND', n: '地獄犬', victory: '手持此牌時，地獄領主獲勝則共同勝利（放在面前不算）。', effect: '從牌堆找出地獄領主，代替目前手牌，目前手牌進入棄牌堆。' },
    { id: 'SPIDER', n: '雪女', victory: '打出前，自己面前區至少有１張♣牌，而且你是場上面前區最少♣牌的玩家（平手也算）。', effect: '棄掉所有玩家面前區數值最大的卡（不包括雪女自己）。' },
    { id: 'TREANT', n: '蜘蛛精', victory: '打出前，自己面前區至少有１張♦牌，而且你是場上面前區最少♦牌的玩家（平手也算）。', effect: '所有玩家棄掉面前區數值最小的卡（不包括蜘蛛精自己）。' },
    { id: 'SUCCUBUS', n: '魅魔', victory: '被選擇的玩家勝利才能勝利，自己無法勝利。', effect: '秘密選擇一位玩家，該玩家勝利才能勝利。' },
    { id: 'MEDUSA', n: '美杜莎', victory: '打出前，所有玩家面前牌數目一樣，且每人至少１張。', effect: '令目標（可選自己）把手牌放到面前區，並從牌庫重抽 1 張。' },
    { id: 'KUCHISAKE', n: '裂口女', victory: '打出時，猜中兩位玩家手牌。', effect: '猜兩位玩家手牌，猜中玩家手牌後，可放置於自己面前，被猜中玩家抽牌補回。' },
    { id: 'GHOST_DOLL', n: '鬼娃娃', victory: '手持此牌時，最終比點改為點數最低者獲勝。', effect: '在面前區時不會被棄牌，但可以被移動。' },
    { id: 'WITCH', n: '女巫', victory: '打出前，自己面前區至少有２張牌，而且你是場上面前區牌最少的玩家（平手不算）。', effect: '所有玩家把５或以下的牌放於各自面前。' },
    { id: 'GARGOYLE', n: '石像鬼', victory: '打出前，自己面前區至少有３張牌，而且你是場上面前區牌最多的玩家（平手不算）。', effect: '此回合免疫效果。' },
    { id: 'HANAKO', n: '花子', victory: '如果牌庫抽完且無人達成勝利條件，則持有花子的玩家獲勝。', effect: '在棄牌堆選一張牌與手牌交換。' },
    { id: 'SCARECROW', n: '稻草人', victory: '最終比點時，面前區有稻草人的玩家共同獲勝。', effect: '在面前區時不會被移動，但可以被棄牌。' },
    { id: 'FRANKENSTEIN', n: '科學怪人', victory: '打出前，自己面前區至少有３張７-９號的牌。', effect: '回合結束時可棄掉面前的科學怪人，額外獲得一回合。' },
    { id: 'MINOTAUR', n: '牛頭人', victory: '打出前，自己面前區至少有３張１０-１３號的牌。', effect: '查看別人手牌並選擇是否交換，額外獲得一回合。' },
    { id: 'HACHISHAKU', n: '八尺大人', victory: '打出前，自己面前區至少有３張４-６號的牌。', effect: '查看１張備用牌並選擇是否與手牌交換，額外獲得一回合。' },
    { id: 'ORC', n: '半獸人', victory: '打出前，自己面前區至少有３張１-３號的牌。', effect: '如果你是點數最少的玩家（面前區點數總和，打出前計算；平手也算），額外獲得一回合。' },
    { id: 'MUMMY', n: '木乃伊', victory: '打出前，自己面前區的牌至少有三張順序遞增的牌。', effect: '比手牌大，手牌較小的放在面前較大者面前，手牌較小者抽牌補回。' },
    { id: 'GHOST', n: '幽靈', victory: '打出前，自己面前區的牌至少有三張順序遞減的牌。', effect: '比手牌小，手牌較大的放在面前較小者面前，手牌較大者抽牌補回。' },
    { id: 'KAPPA', n: '河童', victory: '打出前，自己面前區的牌有兩張藍色數字相同的牌。', effect: '選兩位玩家，每位玩家棄一張藍色牌。' },
    { id: 'DRYAD', n: '樹精', victory: '打出前，自己面前區的牌有兩張紅色數字相同的牌。', effect: '選兩位玩家，每位玩家棄一張紅色牌。' },
    { id: 'ZOMBIE', n: '喪屍', victory: '打出前，自己面前區至少有兩張數字２／兩張數字１的牌。', effect: '選擇一位玩家棄掉面前一張牌。' },
    { id: 'SKELETON', n: '骷髏', victory: '南瓜牌打出後，手上同時有骷髏和南瓜王。', effect: '選擇一位玩家，猜其手牌兩個數值；猜中即可將該牌放到自己面前。' },
    { id: 'MOON', n: '月亮', victory: '無。', effect: '出現在牌庫最後 1/3。抽到時直接棄掉並補抽。狼人勝利條件之一。' },
    { id: 'PUMPKIN', n: '南瓜', victory: '無。', effect: '出現在牌庫中間 1/3。抽到時直接棄掉並補抽。南瓜王勝利條件之一。' },
    { id: 'BLOOD', n: '鮮血', victory: '無。', effect: '出現在牌庫最後 1/3。抽到時直接棄掉並補抽。召喚吸血鬼條件之一。' }
];
const HOLD3_NOTE = '（每個玩家回合只計一輪，額外回合不重複計算，於輪到下個玩家前結算；打出那回合算第１輪；被移動後在新玩家面前重新計算；被棄掉則消失）';
const NEW_GUIDE = {
    CTHULHU: { victory: '面前持有克蘇魯滿４輪即勝利' + HOLD3_NOTE + '。', effect: '在面前區時，自己的回合結束後額外獲得一回合；若有其他額外回合的牌，先觸發它們，最後才觸發克蘇魯。每個玩家回合只觸發一次。' },
    HELL_LORD: { victory: '面前持有地獄領主滿４輪即勝利' + HOLD3_NOTE + '。', effect: '在面前區時，自己的回合（含額外回合）全部結束、輪到下個玩家前，可選擇任意玩家面前一張牌棄掉（每個玩家回合只觸發一次）。' },
    SLIP: { victory: '面前持有滑飄滿４輪即勝利' + HOLD3_NOTE + '。', effect: '在面前區時，自己的回合（含額外回合）全部結束、輪到下個玩家前，可移動任意玩家面前一張牌，但不能移動到自己面前（每個玩家回合只觸發一次）。' },
    DEATH: { victory: '面前持有閻王滿４輪即勝利' + HOLD3_NOTE + '。', effect: '在面前區時，持有者面前除閻王以外的牌不受任何卡牌效果影響（不能被棄掉、移動、偷取或指定）。' },
    DRAGON: { victory: '打出前，自己面前區至少有１張♥牌，而且你是場上面前區最少♥牌的玩家（平手也算）。', effect: '每位玩家棄掉一張紅色牌，有多張時玩家自己選棄哪張。' },
    TROLL: { victory: '打出前，自己面前區至少有２張♠牌，而且你是場上面前區最多♠牌的玩家（平手也算）。', effect: '從別人面前區選一張放到自己面前。' },
    NECROMANCER: { victory: '打出前，自己面前區至少有２張♥牌，而且你是場上面前區最多♥牌的玩家（平手也算）。', effect: '從棄牌區選一張放到自己面前。' }
};
const LEGACY_GUIDE = {
    CTHULHU: { victory: '如果牌庫抽完且無人達成勝利條件，則持有克蘇魯的玩家獲勝。', effect: '令目標（可選自己）把手牌放到面前，並從牌庫重抽 1 張。' },
    HELL_LORD: { victory: '打出時，猜中兩位玩家手牌。', effect: '猜兩位玩家手牌，猜中後放置於自己面前。' },
    SLIP: { victory: '手持此牌時，最終比點改為點數最低者獲勝。', effect: '最終比點結算前，可將自己面前區一張牌移到其他玩家面前。' },
    DEATH: { victory: '手持此牌時，最終比點總分額外加上棄牌堆張數。', effect: '從棄牌堆選一張牌與自己手牌交換。' },
    DRAGON: { victory: '打出前，自己面前區的牌點數總和大於或等於３０。', effect: '查看所有人手牌，並重新派發。' },
    TROLL: { victory: '打出前，自己面前區至少有２張１０或以上的牌。', effect: '比手牌大，手牌較小的放在面前較大者面前。' },
    NECROMANCER: { victory: '打出前，自己面前區至少有３張數值２以下的牌。', effect: '從棄牌區選一張放到自己面前。' }
};
CARD_GUIDE.forEach(g => { if (g.id in CARD_MODE) Object.assign(g, isNew(g.id) ? NEW_GUIDE[g.id] : LEGACY_GUIDE[g.id]); });



// ===== 取自 index1.html：判斷輔助 =====
function isJokerCard(card) { return card.id === 'RED_JOKER' || card.id === 'BLUE_JOKER'; }
function isRedCard(card) { return card.suit === 'heart' || card.suit === 'diamond' || card.id === 'RED_JOKER'; }
function isBlueCard(card) { return card.suit === 'club' || card.suit === 'spade' || card.id === 'BLUE_JOKER'; }
function targetableHandCards(player) { return player.hand.filter(card => !isJokerCard(card)); }
// 骷髏／地獄領主的目標：有手牌且未免疫（對方只有小丑時仍可選，但效果不觸發）
function getGuessTargets(p) {
    return state.players.filter(player =>
        player.id !== p.id && player.hand.length > 0 && !player.immune);
}
function getHellLordTargets(p) { return getGuessTargets(p); }
// ===== 花式限定：3-4 人場只用 2 種花式、5-6 人場只用 3 種花式（整場比賽固定，存於 match.suits）=====
const suitNeed = n => (n <= 4 ? 2 : 3);
const suitsOf = s => (s && s.match && s.match.suits && s.match.suits.length) ? s.match.suits : SUITS;
const isMultiSuitId = id => id === 'ZOMBIE' || id === 'SKELETON'; // 喪屍／骷髏：每種花式各 1 張
const defInPlay = (def, s) => isMultiSuitId(def.id) || suitsOf(s).includes(def.suit);
function isDark() { return !!(state && state.match && state.match.darkMode); }
// 尚未公開的牌（扣除棄牌、所有面前牌及該玩家自己的手牌），供骷髏／地獄領主猜牌參考
function unplayedCards(s, player) {
    const remaining = new Map();
    CARD_DEFS.forEach(def => {
        if (!defInPlay(def, s)) return; // 本場沒有的花式不列入
        const count = isMultiSuitId(def.id) ? suitsOf(s).length : 1;
        remaining.set(`${def.n}|${def.v}`, { name: def.n, value: def.v, count });
    });
    [SPECIALS.RED_JOKER, SPECIALS.BLUE_JOKER].forEach(c => remaining.set(`${c.n}|${c.v}`, { name: c.n, value: c.v, count: 1 }));
    // 筋斗雲／定海神針：打出美猴王後才入局；仍在牌庫／他人手牌時顯示為剩餘
    ['CLOUD', 'NEEDLE'].forEach(id => {
        const def = SPECIALS[id];
        if (!def) return;
        const all = [...(s.deck || []), ...(s.reserves || []), ...(s.discard || []), ...s.players.flatMap(pl => [...pl.hand, ...pl.front])];
        const total = all.filter(c => c.id === id).length;
        if (total > 0) remaining.set(`${def.n}|${def.v}`, { name: def.n, value: def.v, count: total });
    });
    [...s.discard, ...s.players.flatMap(o => o.front), ...player.hand].forEach(c => {
        const o = remaining.get(`${c.n}|${c.v}`);
        if (o) o.count--;
    });
    return [...remaining.values()].filter(o => o.count > 0);
}
// 牌庫抽完且無人勝利時，手持即獲勝的牌：花子；克蘇魯（舊機制）
const deckEndWinCard = c => !!c && (c.id === 'HANAKO' || (c.id === 'CTHULHU' && !isNew('CTHULHU')));
function hasDescendingTriple(cards) {
    for (let first = 0; first < cards.length - 2; first++) {
        if (cards[first].v > cards[first + 1].v &&
            cards[first + 1].v > cards[first + 2].v) return true;
    }
    return false;
}

function hasAscendingTriple(cards) {
    for (let first = 0; first < cards.length - 2; first++) {
        if (cards[first].v < cards[first + 1].v &&
            cards[first + 1].v < cards[first + 2].v) return true;
    }
    return false;
}
// 河童／樹精：面前區有兩張「同色且數字相同」的牌（colorFn＝isBlueCard／isRedCard；小丑 v=0 不算）
function sameValueColorGroups(cards, colorFn) {
    const by = {};
    cards.forEach(c => { if (!isJokerCard(c) && colorFn(c) && (c.v || 0) > 0) (by[c.v] = by[c.v] || []).push(c); });
    return Object.values(by).filter(g => g.length >= 2);
}
function hasSameValueColorPair(cards, colorFn) { return sameValueColorGroups(cards, colorFn).length > 0; }
function canWinWithGargoyle(p, frontCount) {
    return frontCount >= 3 &&
        state.players.every(other => other.id === p.id || other.front.length < frontCount);
}

function canWinWithFewestFrontCards(p, frontCount) {
    return frontCount >= 2 &&
        state.players.every(other => other.id === p.id || other.front.length > frontCount);
}

function canWinWithMostColorCards(p, front, colorCheck) {
    const colorCount = front.filter(colorCheck).length;
    return colorCount >= 2 &&
        state.players.every(other => other.id === p.id ||
            colorCount > other.front.filter(colorCheck).length);
}

// 七號四獸：自己（打出前）面前至少 1 張該花色，且是場上該花色最少的玩家（平手也算）
const SEVEN_SUIT = { CHIMERA: 'spade', SPIDER: 'club', TREANT: 'diamond' };
function canWinWithFewestSuitCards(p, front, suit) {
    const mine = front.filter(c => c.suit === suit).length;
    return mine >= 1 &&
        state.players.every(other => other.id === p.id ||
            other.front.filter(c => c.suit === suit).length >= mine);
}

// 八號四鬼（新機制）：自己（打出前）面前至少 minCount 張該花色，且是場上該花色最多的玩家（平手也算）
function canWinWithMostSuitTie(p, front, suit, minCount) {
    const mine = front.filter(c => c.suit === suit).length;
    return mine >= minCount &&
        state.players.every(other => other.id === p.id || other.front.filter(c => c.suit === suit).length <= mine);
}

function canWinWithFewestColorCards(p, front, colorFn) { // 平手不算
    const mine = front.filter(colorFn).length;
    return mine >= 1 &&
        state.players.every(other => other.id === p.id || other.front.filter(colorFn).length > mine);
}

function canWinWithEqualFrontCounts(p, frontCount) {
    return frontCount >= 1 &&
        state.players.every(other => other.id === p.id || other.front.length === frontCount);
}

function hasPairExcludingLowValues(cards) {
    const counts = {};
    cards.forEach(card => {
        if (card.v > 2) counts[card.v] = (counts[card.v] || 0) + 1;
    });
    return Object.values(counts).some(count => count >= 2);
}

// 閻王（新機制）：持有者面前除閻王以外的牌，不受任何卡牌效果影響
// 13 號牌被移到別人面前：輪數歸零，在新玩家面前重新計算
function resetHold(card, ownerId) { if (card && isHold3(card)) { card.turns = 0; card.holderId = ownerId; } }
function yamaProtects(pl, card) {
    return isNew('DEATH') && !!card && card.id !== 'DEATH' && pl.front.includes(card) && pl.front.some(c => c.id === 'DEATH');
}
// 稻草人：面前區時不可被移動（可被棄）
function isImmovable(card) { return !!card && card.id === 'SCARECROW'; }
// 鬼娃娃：面前區時不可被棄牌（可被移動）；也不會進棄牌堆
function isUndiscardable(card) { return !!card && card.id === 'GHOST_DOLL'; }
function getZombieDiscardOptions(target, actorId, sourceCardUid) {
    return target.front
        .map((card, index) => ({ card, index }))
        .filter(({ card }) => (target.id !== actorId || card.uid !== sourceCardUid) && !yamaProtects(target, card) && !isUndiscardable(card));
}
function getJokerEffectTargets(joker) {
    const matchesColor = joker.id === 'RED_JOKER' ? isRedCard : isBlueCard;
    return state.players.flatMap(player => player.front
        .map((card, index) => ({ player, card, index }))
        .filter(({ card }) => !isJokerCard(card) && matchesColor(card) && !yamaProtects(player, card)));
}

// 狼人勝利：【月亮】打出（被抽到棄掉）時，手握【狼人】的玩家獲勝
function checkWerewolfWin(card) {
    if (card.id !== 'MOON' || state.gameOver) return;
    const holder = state.players.find(x => x.hand.some(c => c.id === 'WEREWOLF'));
    if (holder) declareWinner(holder, `${holder.name} 在【月亮】出現時手握【狼人】，獲得勝利！`);
}
// ===== 取自 index1.html：抽牌邏輯 =====
function checkMonkeyWin(p) {
    if (!p || !p.monkeyMark || state.gameOver) return false;
    const hasC = p.front.some(c => c.id === 'CLOUD');
    const hasN = p.front.some(c => c.id === 'NEEDLE');
    if (hasC && hasN) {
        declareWinner(p, `${p.name} 集齊【筋斗雲】與【定海神針】（猴子標記），獲得勝利！`);
        return true;
    }
    return false;
}
function drawCardLogic(player, isActiveTurn) {
    if (state.deck.length === 0) return null;
    let card = state.deck.pop();
    
    if (card.id === 'PUMPKIN' || card.id === 'MOON' || card.id === 'BLOOD') {
        const typeCls = card.id === 'BLOOD' ? 'blood' : 'win';
        
        if (isActiveTurn) {
            putToDiscard(card, `${player.name} 抽到道具牌【${card.n}】，直接棄掉`);
            if (state.gameOver) return { card: null, isItem: true };
            log(`🔔 ${player.name} 獲得額外一回合。`, typeCls);
            state.extraTurn = true; 
            return { card: null, isItem: true };
        } else {
            putToDiscard(card, `${player.name} 因效果抽到道具牌【${card.n}】，直接棄掉`);
            return { card: null, isItem: true };
        }
    }
    // 筋斗雲／定海神針：放到面前，再抽／額外回合
    if (card.id === 'CLOUD' || card.id === 'NEEDLE') {
        player.front.push(card);
        log(`☁️ ${player.name} 抽到【${card.n}】，放到面前區。`, 'effect');
        checkMonkeyWin(player);
        if (state.gameOver) return { card: null, isItem: true };
        if (isActiveTurn) {
            log(`🔔 ${player.name} 因【${card.n}】再抽並繼續回合。`, 'win');
            state.extraTurn = true;
        }
        return { card: null, isItem: true };
    }
    return { card, isItem: false };
}

// forceDraw：強制補牌。牌庫空時改抽備用牌；備用牌也空則抽不到。
// 抽到道具牌會棄掉並繼續抽，直到拿到怪物牌或兩邊都空。
function forceDraw(player, isActiveTurn = false) {
    // 先從主牌庫抽
    while (state.deck.length > 0) {
        const res = drawCardLogic(player, isActiveTurn);
        if (!res || state.gameOver) return null;
        if (!res.isItem && res.card) return res.card;
    }
    // 主牌庫空 → 被強制棄牌（失去手牌）的玩家，每人依序改抽 1 張備用牌補回；備用牌也空則抽不到
    while (state.reserves.length > 0) {
        const card = state.reserves.pop();
        if (card.id === 'PUMPKIN' || card.id === 'MOON' || card.id === 'BLOOD') {
            putToDiscard(card, `${player.name} 從備用牌抽到道具牌【${card.n}】，直接棄掉`);
            continue; // 道具牌棄掉繼續抽
        }
        if (card.id === 'CLOUD' || card.id === 'NEEDLE') {
            player.front.push(card);
            log(`☁️ ${player.name} 從備用牌抽到【${card.n}】，放到面前區。`, 'effect');
            checkMonkeyWin(player);
            continue;
        }
        log(`📦 ${player.name} 牌庫已空，從備用牌抽了 1 張牌補回（備用牌剩 ${state.reserves.length} 張）。`, 'sys');
        return card;
    }
    log(`📦 ${player.name} 牌庫與備用牌皆空，無法補抽。`, 'sys');
    return null;
}

// ===== 取自 index1.html：叫糊判定、打出後叫糊、有貢獻的面前牌 =====
function getTenpaiInfo(p, includeAlien = true) {
    const front = p.front;
    // 排除棄牌堆、所有玩家（包含自己）面前區已出現的牌
    const visibleTitles = new Set(state.discard.map(c => c.n));
    state.players.forEach(pl => {
        pl.front.forEach(c => visibleTitles.add(c.n));
    });

    const tenpaiList = [];

    const checkWin = (cardTitle, cardValue) => {
        switch(cardTitle) {
            case '克蘇魯': return false; 
            case '魔龍': return isNew('DRAGON') ? canWinWithFewestSuitCards(p, front, 'heart') : front.reduce((sum, c) => sum + (c.v || 0), 0) >= 30;
            case '骷髏':
                return state.discard.some(c => c.id === 'PUMPKIN') &&
                    p.hand.some(c => c.id === 'PUMPKIN_KING');
            case '巨魔': return isNew('TROLL') ? canWinWithMostSuitTie(p, front, 'spade', 2) : front.filter(c => c.v >= 10).length >= 2;
            case '死靈法師': return isNew('NECROMANCER') ? canWinWithMostSuitTie(p, front, 'heart', 2) : front.filter(c => c.v <= 2).length >= 3;
            case '赤鬼': return canWinWithMostSuitTie(p, front, 'club', 2);
            case '年獸': return canWinWithMostSuitTie(p, front, 'diamond', 2);
            case '無頭騎士':
                return state.discard.some(c => c.id === 'PUMPKIN') &&
                    p.hand.some(c => c.id === 'PUMPKIN_KING');
            case '奇美拉': return canWinWithFewestSuitCards(p, front, 'spade');
            case '雪女': return canWinWithFewestSuitCards(p, front, 'club');
            case '蜘蛛精': return canWinWithFewestSuitCards(p, front, 'diamond');
            case '夜叉': return canWinWithFewestColorCards(p, front, isBlueCard);
            case '將臣': return canWinWithFewestColorCards(p, front, isRedCard);
            case '魅魔': return false;
            case '沙蟲': return canWinWithMostColorCards(p, front, isBlueCard);
            case '美杜莎': return canWinWithEqualFrontCounts(p, front.length);
            case '女巫': return canWinWithFewestFrontCards(p, front.length);
            case '石像鬼': {
                return canWinWithGargoyle(p, front.length);
            }
            case '科學怪人': return front.filter(c => c.v >= 7 && c.v <= 9).length >= 3;
            case '牛頭人': return front.filter(c => c.v >= 10 && c.v <= 13).length >= 3;
            case '八尺大人': return front.filter(c => c.v >= 4 && c.v <= 6).length >= 3;
            case '半獸人': return front.filter(c => c.v >= 1 && c.v <= 3).length >= 3;
            case '木乃伊': return hasAscendingTriple(front);
            case '幽靈': return hasDescendingTriple(front);
            case '河童': return hasSameValueColorPair(front, isBlueCard);
            case '樹精': return hasSameValueColorPair(front, isRedCard);
            case '夢魘': return canWinWithMostColorCards(p, front, isRedCard);
            case '喪屍': {
                const count1 = front.filter(c => c.v === 1).length;
                const count2 = front.filter(c => c.v === 2).length;
                return count1 >= 2 || count2 >= 2;
            }
            default: return false;
        }
    };

    CARD_DEFS.forEach(def => {
        if (def.id === 'ZOMBIE') return;
        if (!defInPlay(def, state)) return; // 本場沒有的牌不會叫糊
        if (!includeAlien && def.id === 'ALIEN') return;
        if (visibleTitles.has(def.n)) return; 
        if (checkWin(def.n, def.v)) tenpaiList.push(def.n);
    });

    const visibleZombies = state.discard.filter(c => c.id === 'ZOMBIE').length +
        state.players.reduce((count, player) =>
            count + player.front.filter(c => c.id === 'ZOMBIE').length, 0);
    if (visibleZombies < suitsOf(state).length && checkWin('喪屍', 2)) {
        tenpaiList.push('喪屍');
    }

    // 小丑只要還沒出現在任何人面前區／棄牌區，就算還有機會（不洩漏它在暗牌、手牌或牌庫）
    const jokerSeen = id => state.discard.some(c => c.id === id) ||
        state.players.some(pl => pl.front.some(c => c.id === id));
    if (!jokerSeen('RED_JOKER') && front.some(c => c.id === 'BLUE_JOKER')) tenpaiList.push('紅小丑');
    if (!jokerSeen('BLUE_JOKER') && front.some(c => c.id === 'RED_JOKER')) tenpaiList.push('藍小丑');

    if (suitsOf(state).includes('heart') && !visibleTitles.has('吸血鬼')) {
        const hasBlood = state.discard.some(c => c.id === 'BLOOD');
        const frontValue = p.front.reduce((sum, c) => sum + (c.v || 0), 0);
        if (hasBlood && frontValue === 0) tenpaiList.push('吸血鬼');
    }

    // 美猴王：有猴子標記，且面前已有筋斗雲／定海神針其中一張（等另一張）才叫糊
    if (p.monkeyMark) {
        const hasC = front.some(c => c.id === 'CLOUD');
        const hasN = front.some(c => c.id === 'NEEDLE');
        if ((hasC && !hasN) || (!hasC && hasN)) tenpaiList.push('美猴王');
    }

    // 外星人叫糊：其他玩家都叫糊，而且自己沒有別的叫糊（只有「唯一沒叫糊」的那位玩家才會顯示叫外星人）
    if (includeAlien && !visibleTitles.has('外星人') && tenpaiList.filter(n => n !== '美杜莎').length === 0 && areOtherPlayersTenpai(p, true)) {
        tenpaiList.push('外星人');
    }

    return tenpaiList;
}

function areOtherPlayersTenpai(p, excludeMedusa = false) {
    return state.players.filter(other => other.id !== p.id)
        .every(other => {
            const list = getTenpaiInfo(other, false);
            if (excludeMedusa) {
                return list.filter(n => n !== '美杜莎').length > 0;
            }
            return list.length > 0;
        });
}

// 模擬打出某張牌後的叫糊列表（僅看面前區組成，不模擬複雜效果）
function getTenpaiAfterPlaying(p, cardToPlay) {
    p.front.push(cardToPlay);
    try {
        return getTenpaiInfo(p);
    } finally {
        p.front.pop();
    }
}

// 找出面前區中「對目前叫糊條件有貢獻」的牌（用於亮綠）
function getContributingFrontUids(front, tenpaiNames) {
    const uids = new Set();
    if (!tenpaiNames || tenpaiNames.length === 0 || front.length === 0) return uids;

    const has = (name) => tenpaiNames.includes(name);

    // 木乃伊：嚴格遞增的連續三張
    if (has('木乃伊')) {
        for (let i = 0; i < front.length - 2; i++) {
            if (front[i].v < front[i+1].v && front[i+1].v < front[i+2].v) {
                uids.add(front[i].uid); uids.add(front[i+1].uid); uids.add(front[i+2].uid);
            }
        }
    }
    // 幽靈：嚴格遞減的連續三張
    if (has('幽靈')) {
        for (let i = 0; i < front.length - 2; i++) {
            if (front[i].v > front[i+1].v && front[i+1].v > front[i+2].v) {
                uids.add(front[i].uid); uids.add(front[i+1].uid); uids.add(front[i+2].uid);
            }
        }
    }
    // 河童／樹精：同色且數字相同的牌
    if (has('河童')) sameValueColorGroups(front, isBlueCard).forEach(g => g.forEach(c => uids.add(c.uid)));
    if (has('樹精')) sameValueColorGroups(front, isRedCard).forEach(g => g.forEach(c => uids.add(c.uid)));
    // 夢魘／將臣：紅色牌
    if (has('夢魘') || has('將臣')) {
        front.forEach(c => { if (isRedCard(c)) uids.add(c.uid); });
    }
    // 沙蟲／夜叉：藍色牌
    if (has('沙蟲') || has('夜叉')) {
        front.forEach(c => { if (isBlueCard(c)) uids.add(c.uid); });
    }
    // 巨魔：新＝♠；舊＝≥10
    if (has('巨魔')) {
        front.forEach(c => { if (isNew('TROLL') ? c.suit === 'spade' : (c.v || 0) >= 10) uids.add(c.uid); });
    }
    // 科學怪人：7–10
    if (has('科學怪人')) {
        front.forEach(c => { if ((c.v || 0) >= 7 && (c.v || 0) <= 9) uids.add(c.uid); });
    }
    // 牛頭人：3–6
    if (has('牛頭人')) {
        front.forEach(c => { if ((c.v || 0) >= 10 && (c.v || 0) <= 13) uids.add(c.uid); });
    }
    if (has('八尺大人')) {
        front.forEach(c => { if ((c.v || 0) >= 4 && (c.v || 0) <= 6) uids.add(c.uid); });
    }
    if (has('半獸人')) {
        front.forEach(c => { if ((c.v || 0) >= 1 && (c.v || 0) <= 3) uids.add(c.uid); });
    }
    // 死靈法師：新＝♥；舊＝≤2
    if (has('死靈法師')) {
        front.forEach(c => { if (isNew('NECROMANCER') ? c.suit === 'heart' : (c.v || 0) <= 2) uids.add(c.uid); });
    }
    // 喪屍：1 或 2
    if (has('喪屍')) {
        front.forEach(c => { if (c.v === 1 || c.v === 2) uids.add(c.uid); });
    }
    // 奇美拉／地獄犬／雪女／蜘蛛精：對應花色的牌算貢獻
    [['奇美拉', 'spade'], ['雪女', 'club'], ['蜘蛛精', 'diamond'], ['赤鬼', 'club'], ['年獸', 'diamond'], ...(isNew('DRAGON') ? [['魔龍', 'heart']] : [])].forEach(([nm, su]) => {
        if (has(nm)) front.forEach(c => { if (c.suit === su) uids.add(c.uid); });
    });
    // 石像鬼 / 女巫 / 美杜莎：主要看「數量」，全部亮
    if (has('石像鬼') || has('女巫') || has('美杜莎')) {
        front.forEach(c => uids.add(c.uid));
    }
    // 魔龍（舊機制）：總點數，全部亮
    if (has('魔龍') && !isNew('DRAGON')) {
        front.forEach(c => uids.add(c.uid));
    }
    // 紅/藍小丑
    if (has('紅小丑') || has('藍小丑')) {
        front.forEach(c => {
            if (c.id === 'RED_JOKER' || c.id === 'BLUE_JOKER') uids.add(c.uid);
        });
    }

    return uids;
}

// ===== 取自 index1.html：AI 輔助（僅把『名字是你』改為『非 AI 座位』）=====
function getPlayerTotalScore(player) {
    return player.front.reduce((sum, card) => sum + (card.v || 0), 0);
}

function getAIStrategicTarget(p, targets) {
    // 魅魔綁定者：能選別人就不對自己綁定的玩家出手（要協助他獲勝）
    if (p && p.bindTo != null) { const others = targets.filter(t => t.id !== p.bindTo); if (others.length > 0) targets = others; }
    return targets.slice().sort((a, b) => {
        const wins = state.match ? state.match.wins : [];
        const winsDifference = (wins[b.id] || 0) - (wins[a.id] || 0);
        const aTenpai = !isDark() && getTenpaiInfo(a).length > 0 ? 1 : 0;
        const bTenpai = !isDark() && getTenpaiInfo(b).length > 0 ? 1 : 0;
        return winsDifference ||
            bTenpai - aTenpai ||
            getPlayerTotalScore(b) - getPlayerTotalScore(a) ||
            (!isDark() ? getTenpaiInfo(b).length - getTenpaiInfo(a).length : 0);
    })[0];
}

function getAIThreatReduction(player, cardIndex) {
    if (isDark()) return 0;
    const tenpaiBefore = getTenpaiInfo(player);
    const removed = player.front.splice(cardIndex, 1)[0];
    state.discard.push(removed);
    let tenpaiAfter;
    try {
        tenpaiAfter = getTenpaiInfo(player);
    } finally {
        state.discard.pop();
        player.front.splice(cardIndex, 0, removed);
    }
    return tenpaiBefore.length - tenpaiAfter.length;
}

// AI 自己面前的牌被迫要棄／讓出時的「損失」：越小越該先棄。保護自己累積中的 13 號牌，並盡量保住叫糊
function aiOwnLossCost(pl, index) {
    const c = pl.front[index];
    const ph = c.id === 'PHOENIX' ? -aiPhoenixDiscardScore(pl, pl, c) : 0; // 自己的不死鳥：被棄後是否讓自己人獲勝／重生到誰那裡
    return (isHold3(c) ? 100 + (c.turns || 0) * 20 : 0) + ph + getAIThreatReduction(pl, index) * 10 + (c.v || 0) * 0.1 + rand() * 0.01;
}
// ---- AI：不死鳥認知 ----
// 不死鳥被棄後會在「面前點數最低」的玩家面前重生；第 3 次重生，該玩家直接獲勝。
// 回傳「由 p 親手（或被迫）棄掉這張不死鳥」的價值：正＝對 p 有利，負＝不該棄（魅魔綁定對象視為自己人）
function aiPhoenixDiscardScore(p, holder, ph) {
    const next = (ph.rebirths || 0) + 1;
    const pts = state.players.map(pl => ({ pl, v: playerTotalPoints(pl) - (pl.id === holder.id ? (ph.v || 0) : 0) }));
    const min = Math.min(...pts.map(x => x.v));
    const dest = pts.filter(x => x.v === min).map(x => x.pl);
    const mine = dest.filter(x => x.id === p.id || x.id === p.bindTo).length / dest.length;
    const foe = 1 - mine;
    if (next >= 3) return 1000 * (mine - foe);       // 這次重生就有人獲勝：只棄「自己人會獲勝」的，絕不讓對手獲勝
    if (next === 2) return 8 * (mine - foe) - 6;     // 製造「再棄一次就有人獲勝」的局面：重生在自己人那邊才有利
    return -6;                                       // 單純讓不死鳥換位置、累積重生次數：沒有好處，不要盲目棄
}
// AI：棄掉 holder 面前這張牌的價值（叫糊減少越多越好；點數高略加分；不死鳥另外評估）
function aiDiscardScore(p, holder, o) {
    const c = o.card, tr = getAIThreatReduction(holder, o.index) * 10;
    if (c.id === 'PHOENIX') return tr + aiPhoenixDiscardScore(p, holder, c);
    return tr + (c.v || 0) * 0.3;
}
// 依 getAIStrategicTarget 的偏好排出目標順序
function aiTargetOrder(p, targets) {
    const rest = targets.slice(), out = [];
    while (rest.length) { const t = getAIStrategicTarget(p, rest); out.push(t); rest.splice(rest.indexOf(t), 1); }
    return out;
}
// 若有「棄掉不死鳥＝自己人獲勝」的選項就直接拿
function aiPhoenixWinPick(p, holders, optsFn) {
    for (const t of holders) for (const o of optsFn(t)) if (o.card.id === 'PHOENIX' && aiPhoenixDiscardScore(p, t, o.card) >= 500) return { target: t, o, score: 1000 };
    return null;
}
// 依序看每位目標：第一個「有利（分數>0）」的就用；都不利則回傳其中最好的（由呼叫者決定要不要放棄）
function aiBestFrontDiscard(p, ordered, optsFn) {
    let best = null;
    for (const t of ordered) {
        const opts = optsFn(t); if (!opts.length) continue;
        const top = opts.map(o => ({ o, s: aiDiscardScore(p, t, o) })).sort((a, b) => b.s - a.s)[0];
        const cand = { target: t, o: top.o, score: top.s };
        if (cand.score > 0) return cand;
        if (!best || cand.score > best.score) best = cand;
    }
    return best;
}
function getAIStrategicFrontCard(target) {
    return target.front
        .map((card, index) => ({
            card,
            index,
            threatReduction: getAIThreatReduction(target, index)
        }))
        .sort((a, b) =>
            b.threatReduction - a.threatReduction || (b.card.v || 0) - (a.card.v || 0))[0];
}

function getAIAttackCardIndex(p, hold) {
    const hasCalledOpponent = !isDark() && state.players.some(player =>
        player.id !== p.id && getTenpaiInfo(player).length > 0);
    const attackCardIds = hasCalledOpponent
        ? ['ZOMBIE', 'CTHULHU', 'RED_JOKER', 'BLUE_JOKER']
        : ['ZOMBIE'];

    return p.hand.findIndex(card => {
        if (hold && hold.has(card.id)) return false;
        if (!attackCardIds.includes(card.id)) return false;
        if (card.id === 'ZOMBIE') {
            return state.players.some(target =>
                target.id !== p.id && !target.immune &&
                getZombieDiscardOptions(target, p.id, card.uid).length > 0);
        }
        if (card.id === 'SANDWORM') {
            return state.players.some(target =>
                target.id !== p.id && !target.immune && target.front.length > 0);
        }
        if (card.id === 'RED_JOKER' || card.id === 'BLUE_JOKER') {
            return getJokerEffectTargets(card).some(({ card: targetCard }) =>
                ['ZOMBIE', 'CTHULHU'].includes(targetCard.id));
        }
        return state.players.some(target =>
            target.id !== p.id && !target.immune && target.front.length > 0);
    });
}

function shouldAISwapHandCards(p, target) {
    const ownCard = targetableHandCards(p)[0];
    const targetCard = targetableHandCards(target)[0];
    if (!ownCard || !targetCard) return false;

    const nightmareActive = state.players.some(player =>
        player.hand.some(card => card.id === 'NIGHTMARE') ||
        player.front.some(card => card.id === 'NIGHTMARE'));
    return nightmareActive
        ? targetCard.v < ownCard.v
        : targetCard.v > ownCard.v;
}

// ===== 取自 index1.html：比大小、奇美拉 =====
const COMPARE_LARGE = id => id === 'TROLL' || id === 'MUMMY'; // 比大：手牌較小者輸；其餘（幽靈）比小：手牌較大者輸
function executeCompare(p, target, card) {
    const isTroll = COMPARE_LARGE(card.id);
    const myCard = targetableHandCards(p)[0];
    const opponentCard = targetableHandCards(target)[0];
    log(`➔ ${p.name} 與 ${target.name} 比手牌${isTroll ? '大' : '小'}。`, 'target');
    const myVal = myCard ? (myCard.v || 0) : null, oppVal = opponentCard ? (opponentCard.v || 0) : null;
    // 平手、或任一方手持小丑：一律同一句話，不洩漏誰拿小丑
    if (!myCard || !opponentCard || myVal === oppVal) { log(`➔ 沒有分出勝負，無事發生。`, 'target'); return; }
    const pLoses = isTroll ? myVal < oppVal : myVal > oppVal;
    const loser = pLoses ? p : target, winner = pLoses ? target : p;
    const lost = pLoses ? myCard : opponentCard;
    log(`➔ ${p.name} (手牌 ${myVal}) 與 ${target.name} (手牌 ${oppVal})：${loser.name} 較${isTroll ? '小' : '大'}，將手牌 ${lost.n} 放在 ${winner.name} 面前。`, 'target');
    loser.hand.splice(loser.hand.indexOf(lost), 1);
    winner.front.push(lost);
    const drawn = forceDraw(loser, false);
    if (drawn) loser.hand.push(drawn);
    log(`➔ ${loser.name} 失去手牌，補抽 1 張牌。`, 'sys');
}
function executeChimeraEffect(target, srcName) {
    srcName = srcName || '克蘇魯';
    if (target.immune) {
        log(`　- ${target.name} 獲得【石像鬼】免疫，不受影響。`, 'immune');
        return;
    }
    
    const handCards = targetableHandCards(target);
    if (handCards.length > 0) {
        target.hand = target.hand.filter(isJokerCard);
        target.front.push(...handCards);
        log(`➔ ${target.name} 將手牌 [${handCards.map(c=>c.n).join(', ')}] 放到了面前區。`, 'chimera');
    } else log(`➔ 【${srcName}】對 ${target.name} 沒有產生效果。`, 'chimera'); // 手牌是小丑時不點明

    if (target.hand.length === 0) {
        const drawn = forceDraw(target, false);
        if (drawn) {
            target.hand.push(drawn);
            log(`➔ ${target.name} 從牌庫重抽了 1 張牌。`, 'chimera');
        }
    }
}

// ===== 取自 index1.html：勝利條件 =====
function checkVictoryCondition(p, card) {
    const front = p.front; 
    const prevFront = front.filter(c => c.uid !== card.uid); 
    
    switch(card.id) {
        case 'DRAGON': return isNew('DRAGON') ? canWinWithFewestSuitCards(p, prevFront, 'heart') : prevFront.reduce((sum, c) => sum + (c.v || 0), 0) >= 30;
        case 'HELL_LORD': return false;
        case 'ALIEN':
            return areOtherPlayersTenpai(p, true);
        case 'WEREWOLF': return false;
        case 'TROLL': return isNew('TROLL') ? canWinWithMostSuitTie(p, prevFront, 'spade', 2) : prevFront.filter(c => c.v >= 10).length >= 2;
        case 'NECROMANCER': return isNew('NECROMANCER') ? canWinWithMostSuitTie(p, prevFront, 'heart', 2) : prevFront.filter(c => c.v <= 2).length >= 3;
        case 'RED_OGRE': return canWinWithMostSuitTie(p, prevFront, 'club', 2);
        case 'NIAN': return canWinWithMostSuitTie(p, prevFront, 'diamond', 2);
        case 'HEADLESS': return false;
        case 'YAKSHA': return canWinWithFewestColorCards(p, prevFront, isBlueCard);
        case 'QUEEN': return canWinWithFewestColorCards(p, prevFront, isRedCard);
        case 'CHIMERA': case 'SPIDER': case 'TREANT':
            return canWinWithFewestSuitCards(p, prevFront, SEVEN_SUIT[card.id]);
        case 'SANDWORM': return canWinWithMostColorCards(p, prevFront, isBlueCard);
        case 'RED_JOKER': return prevFront.some(c => c.id === 'BLUE_JOKER');
        case 'BLUE_JOKER': return prevFront.some(c => c.id === 'RED_JOKER');
        case 'NIGHTMARE': return canWinWithMostColorCards(p, prevFront, isRedCard);
        case 'MEDUSA':
            return canWinWithEqualFrontCounts(p, prevFront.length);
        case 'WITCH': {
            return canWinWithFewestFrontCards(p, prevFront.length);
        }
        case 'GARGOYLE': return canWinWithGargoyle(p, prevFront.length);
        case 'FRANKENSTEIN': return prevFront.filter(c => c.v >= 7 && c.v <= 9).length >= 3;
        case 'MINOTAUR': return prevFront.filter(c => c.v >= 10 && c.v <= 13).length >= 3;
        case 'HACHISHAKU': return prevFront.filter(c => c.v >= 4 && c.v <= 6).length >= 3;
        case 'ORC': return prevFront.filter(c => c.v >= 1 && c.v <= 3).length >= 3;
        case 'MUMMY':
            return hasAscendingTriple(prevFront);
        case 'GHOST': return hasDescendingTriple(prevFront);
        case 'KAPPA': return hasSameValueColorPair(prevFront, isBlueCard);
        case 'DRYAD': return hasSameValueColorPair(prevFront, isRedCard);
        case 'SLIP': case 'OXHORSE': case 'TENGU': case 'SEA_MONSTER': case 'HELLHOUND': return false;
        case 'MONKEY_KING': return false;
        case 'PHOENIX': return false;
        case 'DEATH': return false;
        case 'NINE_TAILS': {
            const ids = new Set(prevFront.filter(c => c && c.id && !['MOON','PUMPKIN','BLOOD','CLOUD','NEEDLE','RED_JOKER','BLUE_JOKER'].includes(c.id)).map(c => c.id));
            return ids.size >= 5;
        }
        case 'ZOMBIE': {
            const count1 = prevFront.filter(c => c.v === 1).length;
            const count2 = prevFront.filter(c => c.v === 2).length;
            return count1 >= 2 || count2 >= 2;
        }
        default: return false;
    }
}

// ===================== 群魔 Chaos 規則引擎（核心 v1）=====================
// 純規則、不碰 DOM。state 為可序列化的純資料（之後可直接寫進 Firebase）。
// 對外介面：newGame(specs) / act(state, playerId, action) / aiStep(state) / setSeed(n)
// 尚未移植的牌效果會記錄在 state.unported，方便逐批補上。
let state = null;
let rand = Math.random;
let uidSeq = 0;
function setSeed(seed) {
    let a = seed >>> 0;
    rand = function () {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function log(msg, type = '') { state.log.push({ msg, type }); if (state.log.length > 300) state.log.shift(); }
function logSys(msg) { log(msg, 'sys'); }
function putToDiscard(cards, sourceText) {
    if (!Array.isArray(cards)) cards = [cards];
    if (cards.length === 0) return;
    cards.forEach(c => { delete c.turns; delete c.holderId; state.discard.push(c); });
    log(`🗑️ ${sourceText} ➔ ${cards.map(c => `【${c.n}】`).join('、')} 進入棄牌堆 (目前共 ${state.discard.length} 張)`, 'discard');
    cards.forEach(checkWerewolfWin); // 月亮一進棄牌堆，手握狼人者立即勝利（不必等到他的回合）
}
const cur = () => state.players[state.currentTurn];
const ok = () => ({ ok: true });
const err = (e) => ({ ok: false, error: e });

// ---------- 開局 ----------
// opts.darkMode：新比賽的模式（true＝暗牌，false＝全明牌）；opts.match：沿用上一局的比賽（勝場、局數、模式）；opts.target：幾勝制（預設 2）
function newGame(specs, opts) {
    opts = opts || {};
    uidSeq = 0;
    const prev = opts.match;
    // 本場比賽的花式：沿用上一局 → 玩家指定（種數須符合人數）→ 隨機
    const need = suitNeed(specs.length);
    let suits = prev && prev.suits && prev.suits.length ? prev.suits.slice() : null;
    if (!suits && Array.isArray(opts.suits)) { const u = SUITS.filter(x => opts.suits.includes(x)); if (u.length === need) suits = u; }
    if (!suits) { const pick = shuffle(SUITS.slice()).slice(0, need); suits = SUITS.filter(x => pick.includes(x)); }
    const match = prev
        ? { wins: prev.wins.slice(), round: prev.round + 1, target: prev.target, darkMode: prev.darkMode, suits, finished: false, champions: [] }
        : { wins: specs.map(() => 0), round: 1, target: opts.target || 2, darkMode: opts.darkMode !== false, suits, finished: false, champions: [] };
    state = {
        match,
        players: [], deck: [], discard: [], centerCards: [], centerTouched: [[], [], []], reserves: [],
        currentTurn: 0, turnNo: 0, gameOver: false, winners: [], extraTurn: false, cthulhuUsed: false, reserveDrawOk: false,
        phase: 'DRAW', prompt: null, pendingSlot: null, skipFrankensteinOnce: false,
        initialDeckSize: 0, log: [], unported: []
    };
    let deck = [];
    CARD_DEFS.forEach(def => {
        const count = isMultiSuitId(def.id) ? 4 : 1;
        for (let i = 0; i < count; i++) {
            const suit = isMultiSuitId(def.id) ? SUITS[i] : def.suit;
            if (!suits.includes(suit)) continue; // 不在本場花式內的牌不入局
            deck.push({ ...def, suit: suit || null, uid: 'c' + (uidSeq++) });
        }
    });
    const vampire = deck.find(c => c.id === 'VAMPIRE'); deck = deck.filter(c => c.id !== 'VAMPIRE');
    const werewolf = deck.find(c => c.id === 'WEREWOLF'); deck = deck.filter(c => c.id !== 'WEREWOLF');
    const moon = { ...SPECIALS.MOON, uid: 'moon' };
    const pumpkin = { ...SPECIALS.PUMPKIN, uid: 'pumpkin' };
    const blood = { ...SPECIALS.BLOOD, uid: 'blood' };
    shuffle(deck);
    // 沒有吸血鬼（♥ 不在本場）→ 暗牌的那一格隨機用一張角色牌補回（南瓜王不能放暗牌，故排除）
    let centerChar = vampire;
    if (!centerChar) { const k = deck.findIndex(c => c.id !== 'PUMPKIN_KING'); if (k !== -1) centerChar = deck.splice(k, 1)[0]; }
    state.centerCards = [centerChar, { ...SPECIALS.RED_JOKER, uid: 'red-joker' }, { ...SPECIALS.BLUE_JOKER, uid: 'blue-joker' }];
    state.reserves = Array.from({ length: Math.max(0, specs.length - 1) }, () => deck.pop()); // 備用牌數 = 玩家數 - 1
    const n = deck.length, base = Math.floor(n / 3), rem = n % 3;
    // 除不盡時餘數優先加到最後 1/3（bot），其次中間 1/3（mid）：餘1 → base,base,base+1；餘2 → base,base+1,base+1
    const midLen = base + (rem === 2 ? 1 : 0);
    const top = deck.slice(0, base), mid = deck.slice(base, base + midLen), bot = deck.slice(base + midLen);
    // 沒有狼人 → 連月亮一併拿走；沒有吸血鬼 → 連鮮血一併拿走；沒有南瓜王 → 連南瓜一併拿走（骷髏／無頭騎士也就無法靠南瓜王勝利）
    if (werewolf) top.push(werewolf);
    shuffle(top);
    if (suits.includes('club')) mid.push(pumpkin);
    shuffle(mid);
    if (werewolf) bot.push(moon);
    if (vampire) bot.push(blood);
    shuffle(bot);
    state.deck = [...bot, ...mid, ...top];
    state.initialDeckSize = state.deck.length;
    specs.forEach((sp, i) => {
        const p = { id: i, name: sp.name, isAI: !!sp.isAI, uid: sp.uid || null, hand: [], front: [], immune: false,
                    knownCenter: [], knownReserves: [], knownCenterSnap: [], knownReservesSnap: [], bindTo: null, monkeyMark: false };
        const k = state.deck.findIndex(c => c.id !== 'PUMPKIN' && c.id !== 'MOON' && c.id !== 'BLOOD');
        if (k !== -1) p.hand.push(state.deck.splice(k, 1)[0]);
        state.players.push(p);
    });
    logSys('🎮 遊戲開始！');
    logSys(`🎴 本場花式：${suits.map(x => SUIT_SYMBOLS[x]).join(' ')}（只有這些花式的牌入局）`);
    if (!werewolf) logSys('🌙 本場沒有【狼人】，【月亮】一併移除。');
    if (!vampire) logSys('🧛 本場沒有【吸血鬼】，【鮮血】一併移除，暗牌改放一張角色牌。');
    if (!suits.includes('club')) logSys('🎃 本場沒有【南瓜王】，【南瓜】一併移除，【骷髏】無法靠南瓜王勝利。');
    beginTurn();
    return state;
}

// ---------- 回合流程 ----------
function beginTurn() {
    if (state.gameOver) return;
    state.turnNo++;
    if (state.deck.length === 0 && !(state.reserveDrawOk && state.reserves.length > 0)) { settleDeckEmpty(); return; }
    const p = cur();
    if (p.immune) { p.immune = false; log(`🛡️ ${p.name} 的【石像鬼】免疫效果結束。`, 'sys'); }
    state.phase = 'DRAW';
}
// 13 號四張（新機制）的回合結束處理：計輪／勝利 → 地獄領主棄牌 → 滑飄移牌 → 克蘇魯額外回合
// 只在「玩家整串回合（含所有額外回合）結束、輪到下個玩家前」觸發一次；真人需要選擇時會暫停，回應後由 endTurn() 從 endStage 接續
function endOfTurnEffects(p) {
    if (state.endStage == null) state.endStage = 0;
    for (;;) {
        const st = state.endStage;
        if (st === 0) {
            state.endStage = 1;
            state.players.forEach(o => o.front.forEach(c => { if (isHold3(c) && c.holderId !== o.id) { c.holderId = o.id; c.turns = 0; } }));
            const held = p.front.filter(isHold3);
            held.forEach(c => { c.turns = (c.turns || 0) + 1; log(`⏳ ${p.name} 面前的【${c.n}】持有第 ${c.turns}／4 輪。`, 'sys'); });
            const won = held.find(c => c.turns >= 4);
            if (won) { state.winCards = [won.id]; declareWinner(p, `${p.name} 面前持有【${won.n}】滿 4 輪，獲得勝利！`); return true; }
        } else if (st === 1) {
            state.endStage = 2;
            if (isNew('HELL_LORD') && p.front.some(c => c.id === 'HELL_LORD') && hellLordEnd(p)) return true;
        } else if (st === 2) {
            state.endStage = 3;
            if (isNew('SLIP') && p.front.some(c => c.id === 'SLIP') && slipEnd(p)) return true;
        } else if (st === 3) {
            state.endStage = 4;
            // （克蘇魯的額外回合已改在 finishTurn() 處理：排在其他額外回合之後、13 號牌效果之前）
        } else { state.endStage = null; return false; }
        if (state.gameOver) return true;
    }
}
// AI：面前有 13 號牌（新機制）、快要滿 4 輪的對手（不含已綁定魅魔的對象、不含受閻王保護的牌）
function aiHold3Threats(p) {
    const res = [];
    state.players.forEach(o => {
        if (o.id === p.id || p.bindTo === o.id) return;
        o.front.forEach((c, index) => { if (isHold3(c) && !yamaProtects(o, c)) res.push({ holder: o, index, card: c, turns: c.turns || 0 }); });
    });
    return res.sort((a, b) => b.turns - a.turns);
}
const aiHold3P = t => t.turns >= 3 ? 0.95 : t.turns === 2 ? 0.75 : t.turns === 1 ? 0.55 : 0.4;
function hellLordEnd(p) {
    const opts = [];
    state.players.forEach(pl => { if (pl.immune) return; pl.front.forEach((c, index) => { if (!yamaProtects(pl, c) && !isUndiscardable(c)) opts.push({ playerId: pl.id, index }); }); });
    if (opts.length === 0) { log(`😈 ${p.name} 的【地獄領主】沒有可棄的目標。`, 'sys'); return false; }
    if (!p.isAI) return openPrompt({ type: 'hellLordEnd', playerId: p.id, options: opts });
    const oppOpts = opts.filter(o => o.playerId !== p.id);
    let pick = null;
    const optsOf = t => opts.filter(o => o.playerId === t.id).map(o => ({ index: o.index, card: t.front[o.index] }));
    const win = aiPhoenixWinPick(p, [...new Set(opts.map(o => state.players[o.playerId]))], optsOf); // 棄不死鳥讓自己人獲勝
    const th = aiHold3Threats(p).filter(t => oppOpts.some(o => o.playerId === t.holder.id && o.index === t.index));
    if (win) pick = { playerId: win.target.id, index: win.o.index };
    else if (th.length && rand() < aiHold3P(th[0])) pick = { playerId: th[0].holder.id, index: th[0].index };
    else if (oppOpts.length) {
        const ordered = aiTargetOrder(p, [...new Set(oppOpts.map(o => state.players[o.playerId]))]);
        const best = aiBestFrontDiscard(p, ordered, optsOf);
        if (best && best.score > 0) pick = { playerId: best.target.id, index: best.o.index }; // 沒有「有利」的牌（例如只剩不死鳥）就不棄
    }
    if (!pick) { log(`😈 ${p.name} 的【地獄領主】決定不棄牌。`, 'sys'); return false; }
    const t = state.players[pick.playerId];
    log(`😈 ${p.name} 的【地獄領主】選擇棄掉【${t.name}】面前的【${t.front[pick.index].n}】。`, 'effect');
    return discardFront(t, pick.index, `${t.name} 因【地獄領主】效果被棄掉面前的牌`);
}
function slipDestinations(p, srcOwnerId) { return state.players.filter(x => x.id !== p.id && x.id !== srcOwnerId); }
function slipEnd(p) {
    const opts = [];
    state.players.forEach(pl => { if (pl.immune) return; if (slipDestinations(p, pl.id).length === 0) return; pl.front.forEach((c, index) => { if (!yamaProtects(pl, c) && !isImmovable(c)) opts.push({ playerId: pl.id, index }); }); });
    if (opts.length === 0) { log(`💨 ${p.name} 的【滑飄】沒有可移動的牌。`, 'sys'); return false; }
    if (!p.isAI) return openPrompt({ type: 'slipEnd', playerId: p.id, options: opts });
    const th = aiHold3Threats(p).filter(t => opts.some(o => o.playerId === t.holder.id && o.index === t.index) && t.turns >= 1);
    if (th.length && rand() < aiHold3P(th[0])) {
        const t = th[0], dests = slipDestinations(p, t.holder.id);
        const dest = dests[Math.floor(rand() * dests.length)];
        const moved = t.holder.front.splice(t.index, 1)[0]; dest.front.push(moved); resetHold(moved, dest.id);
        log(`💨 ${p.name} 的【滑飄】將【${t.holder.name}】面前的【${moved.n}】移到【${dest.name}】面前。`, 'effect');
    } else log(`💨 ${p.name} 的【滑飄】決定不移動。`, 'sys');
    return false;
}
// 回合結束順序（每個玩家回合只算一次，額外回合不會讓下面 2、3 重複觸發）：
//  1. 其他有額外回合的牌（科學怪人等；打出時的額外回合已在 extraTurn 旗標中）→ 先進入額外回合
//  2. 沒有其他額外回合時，面前有克蘇魯 → 最後才觸發克蘇魯的額外回合（每個玩家回合只一次）
//  3. 沒有任何額外回合時（即輪到下個玩家前）→ 觸發 13 號牌：計輪／勝利 → 地獄領主 → 滑飄
function endTurn() {
    if (state.gameOver) return;
    if (state.endStage != null) { finishTurn(); return; } // 13 號牌效果的選擇回應後接續
    const p = cur();
    const hasF = !state.skipFrankensteinOnce && p.front.some(c => c.id === 'FRANKENSTEIN');
    state.skipFrankensteinOnce = false;
    if (hasF) { state.prompt = { type: 'frankenstein', playerId: p.id }; state.phase = 'PROMPT'; return; }
    finishTurn();
}
function finishTurn() {
    if (state.gameOver) return;
    const p = cur();
    if (!state.extraTurn && state.endStage == null && !state.cthulhuUsed && isNew('CTHULHU') && p.front.some(c => c.id === 'CTHULHU')) {
        state.cthulhuUsed = true; state.extraTurn = true;
        log(`🐙 ${p.name} 面前的【克蘇魯】令其獲得額外回合！`, 'target');
    }
    if (!state.extraTurn && endOfTurnEffects(p)) return;
    advanceTurn();
}
function advanceTurn() {
    state.endStage = null;
    if (!state.extraTurn) { state.currentTurn = (state.currentTurn + 1) % state.players.length; state.reserveDrawOk = false; state.turnIsExtra = false; state.cthulhuUsed = false; }
    else { log(`✨ ${cur().name} 獲得額外回合！`, 'win'); state.extraTurn = false; state.reserveDrawOk = true; state.turnIsExtra = true; } // 額外回合：牌庫為 0 時可抽 1 張備用牌補回
    beginTurn();
}
// 小局結束：累計勝場，先達 target 勝者贏得整場比賽
function finishSmallRound() {
    const m = state.match;
    state.winners.forEach(id => { m.wins[id] = (m.wins[id] || 0) + 1; });
    const champs = state.players.filter(p => (m.wins[p.id] || 0) >= m.target);
    if (champs.length > 0) {
        m.finished = true; m.champions = champs.map(p => p.id);
        log(`🏆 比賽結束！${champs.map(p => p.name).join('、')} 最先取得 ${m.target} 小局勝利！`, 'win');
    }
}
// [獲勝角色, 共同勝利牌, 共同勝利牌名, 獲勝角色名]
const CO_WIN = [['DEATH', 'OXHORSE', '牛頭馬面', '閻王'], ['SLIP', 'TENGU', '大天狗', '滑飄'], ['CTHULHU', 'SEA_MONSTER', '海怪', '克蘇魯'], ['HELL_LORD', 'HELLHOUND', '地獄犬', '地獄領主']];
function declareWinner(winner, reasonText) {
    if (state.gameOver) return;
    const winIds = state.winCards || []; state.winCards = [];
    state.gameOver = true; state.phase = 'OVER'; state.prompt = null;
    state.players.forEach(pl => { if (pl.bindTo != null) log(`💖 ${pl.name} 的【魅魔】綁定的是【${state.players[pl.bindTo].name}】。`, 'succubus'); });
    if (winner.bindTo != null) {
        log(`💔 ${winner.name} 持有【魅魔】並已綁定其他玩家，自己觸發勝利條件無效 → 判定無人勝利！`, 'succubus');
        log(`🏆 遊戲結束：無人勝利（${winner.name} 已綁定【魅魔】，原本觸發的勝利無效：${reasonText.replace(/，?獲得勝利！?$/, '')}）`, 'win');
        state.winners = []; finishSmallRound(); return;
    }
    log(`🏆 ${reasonText}`, 'win');
    state.winners = [winner.id];
    state.players.forEach(p => {
        if (p.id !== winner.id && p.bindTo === winner.id) {
            log(`💖 ${p.name} 的【魅魔】綁定了【${winner.name}】，觸發共同勝利！`, 'succubus');
            state.winners.push(p.id);
        }
    });
    // 11 號四張共同勝利牌：該角色獲勝時，「手牌」中持有對應牌的玩家共同勝利（放在面前不算）
    CO_WIN.forEach(([main, co, coN, mainN]) => {
        if (!winIds.includes(main)) return;
        state.players.forEach(p => {
            if (state.winners.includes(p.id)) return;
            if (p.hand.some(c => c.id === co)) {
                log(`🤝 ${p.name} 手持【${coN}】：【${mainN}】獲勝，共同勝利！`, 'win');
                state.winners.push(p.id);
            }
        });
    });
    finishSmallRound();
}
function runSlipThenSettle() {
    const slip = isNew('SLIP') ? null : state.players.find(p => p.hand.some(c => c.id === 'SLIP'));
    if (!slip) { finishSettlement(); return; }
    log(`💨 牌庫抽完！${slip.name} 持有【滑飄】：最終比點改為最低分獲勝；可先移動自己面前一張牌到其他玩家面前。`, 'sys');
    if (slip.front.length === 0) { finishSettlement(); return; }
    if (!slip.isAI) { openPrompt({ type: 'slipSettle', playerId: slip.id }); return; }
    // AI：把自己面前最高點移給目前總分最高的對手（拉高對手、利於自己搶最低）
    const totals = aiSettleTotals(slip);
    let hi = -1, hiVal = -Infinity;
    state.players.forEach(pl => {
        if (pl.id === slip.id) return;
        if (totals[pl.id] > hiVal) { hiVal = totals[pl.id]; hi = pl.id; }
    });
    if (hi >= 0) {
        let bestI = -1;
        for (let i = 0; i < slip.front.length; i++) {
            if (isImmovable(slip.front[i])) continue;
            if (bestI < 0 || (slip.front[i].v || 0) > (slip.front[bestI].v || 0)) bestI = i;
        }
        if (bestI >= 0) {
            const moved = slip.front.splice(bestI, 1)[0];
            state.players[hi].front.push(moved);
            log(`💨 ${slip.name} 的【滑飄】將【${moved.n}】移到【${state.players[hi].name}】面前。`, 'sys');
        }
    }
    finishSettlement();
}
function settleDeckEmpty() {
    const dw = state.players.find(p => p.hand.some(deckEndWinCard));
    if (dw) { const wc = dw.hand.find(deckEndWinCard); state.winCards = [wc.id]; declareWinner(dw, `牌庫抽完！${dw.name} 持有【${wc.n}】，獲得勝利！`); return; }
    runSlipThenSettle();
}
// 他人手牌：全明牌模式看得到；暗牌模式只能用「尚未出現的牌」的平均點數估計
function aiSettleTotals(viewer) {
    const unseen = isDark() ? aiUnseenValues(viewer) : [];
    const wsum = unseen.reduce((a, o) => a + o.weight, 0);
    const mean = wsum ? unseen.reduce((a, o) => a + o.value * o.weight, 0) / wsum : 0;
    return state.players.map(pl => {
        const front = pl.front.reduce((a, c) => a + (c.v || 0), 0);
        const known = pl.id === viewer.id || !isDark();
        const death = !isNew('DEATH') && known && pl.hand.some(c => c.id === 'DEATH') ? state.discard.length : 0;
        const hand = known ? pl.hand.reduce((a, c) => a + (c.v || 0), 0) : pl.hand.length * mean;
        return front + death + hand;
    });
}
// AI：在某玩家面前挑一張未受閻王保護、最值得動的牌
function aiUnprotectedFront(t) {
    const opts = t.front.map((card, index) => ({ card, index })).filter(({ card }) => !yamaProtects(t, card) && !isUndiscardable(card));
    return opts.map(o => ({ ...o, tr: getAIThreatReduction(t, o.index) })).sort((x, y) => y.tr - x.tr || (y.card.v || 0) - (x.card.v || 0))[0];
}
function finishSettlement() {
    // 稻草人：面前區有稻草人的玩家共同獲勝（優先於一般比點）
    const scareHolders = state.players.filter(p => p.front.some(c => c.id === 'SCARECROW'));
    if (scareHolders.length > 0) {
        const names = scareHolders.map(p => p.name).join('、');
        log(`🌾 【稻草人】生效：面前區有稻草人的玩家共同獲勝！（${names}）`, 'win');
        state.gameOver = true; state.phase = 'OVER'; state.prompt = null;
        state.players.forEach(pl => { if (pl.bindTo != null) log(`💖 ${pl.name} 的【魅魔】綁定的是【${state.players[pl.bindTo].name}】。`, 'succubus'); });
        // 過濾已綁定魅魔且會讓自己勝利無效的人
        const valid = scareHolders.filter(p => p.bindTo == null);
        if (valid.length === 0) {
            log(`💔 所有稻草人持有者都已綁定【魅魔】，判定無人勝利！`, 'succubus');
            state.winners = []; finishSmallRound();
        } else {
            state.winners = valid.map(p => p.id);
            // 魅魔綁定到這些勝者的也加入
            state.players.forEach(p => {
                if (state.winners.includes(p.id)) return;
                if (p.bindTo != null && state.winners.includes(p.bindTo)) {
                    log(`💖 ${p.name} 的【魅魔】綁定了勝者，觸發共同勝利！`, 'succubus');
                    state.winners.push(p.id);
                }
            });
            log(`🏆 ${valid.map(p => p.name).join('、')} 因【稻草人】共同獲得勝利！`, 'win');
            finishSmallRound();
        }
        const slim = c => ({ id: c.id, n: c.n, v: c.v || 0, suit: c.suit, uid: c.uid });
        const rows = state.players.map(p => {
            const baseFront = p.front.reduce((s, c) => s + (c.v || 0), 0);
            const hand = p.hand.reduce((s, c) => s + (c.v || 0), 0);
            const death = !isNew('DEATH') && p.hand.some(c => c.id === 'DEATH') ? state.discard.length : 0;
            return { id: p.id, name: p.name, fronts: p.front.map(slim), alien: 0, death, hand: p.hand.map(slim), total: baseFront + hand + death };
        });
        state.settlement = { rows, winnerIds: (state.winners || []).slice(), lowWins: false, scarecrow: true };
        return;
    }

    const lowWins = (!isNew('SLIP') && state.players.some(p => p.hand.some(c => c.id === 'SLIP')))
        || state.players.some(p => p.hand.some(c => c.id === 'GHOST_DOLL'));
    let best = lowWins ? Infinity : -1, winner = null; const texts = [];
    const rows = []; // 給介面「最終比點動畫」用的結構化資料
    const slim = c => ({ id: c.id, n: c.n, v: c.v || 0, suit: c.suit, uid: c.uid });
    const discN = state.discard.length;
    state.players.forEach(p => {
        const baseFront = p.front.reduce((s, c) => s + (c.v || 0), 0);
        const hand = p.hand.reduce((s, c) => s + (c.v || 0), 0);
        const death = !isNew('DEATH') && p.hand.some(c => c.id === 'DEATH') ? discN : 0;
        const total = baseFront + hand + death;
        rows.push({ id: p.id, name: p.name, fronts: p.front.map(slim), alien: 0, death, hand: p.hand.map(slim), total });
        texts.push(`${p.name}：面前 ${baseFront}${death ? ` + 閻王棄牌堆 ${death}` : ''} + 手牌 ${hand} = ${total} 點`);
        if (lowWins ? total < best : total > best) { best = total; winner = p; }
    });
    if (lowWins) {
        const byDoll = state.players.some(p => p.hand.some(c => c.id === 'GHOST_DOLL'));
        const bySlip = !isNew('SLIP') && state.players.some(p => p.hand.some(c => c.id === 'SLIP'));
        if (byDoll && bySlip) log('🧸💨 【鬼娃娃】與【滑飄】生效：最終比點改為點數最低者獲勝！', 'win');
        else if (byDoll) log('🧸 【鬼娃娃】生效：最終比點改為點數最低者獲勝！', 'win');
        else log('💨 【滑飄】生效：最終比點改為點數最低者獲勝！', 'win');
    }
    log('🏆 結算全場總點數 (面前+手牌)：', 'win'); log(`📊 ${texts.join(' | ')}`, 'sys');
    if (winner) {
        state.winCards = [];
        if (!isNew('DEATH') && winner.hand.some(c => c.id === 'DEATH')) state.winCards.push('DEATH');
        if (lowWins && winner.hand.some(c => c.id === 'SLIP')) state.winCards.push('SLIP');
        if (lowWins && winner.hand.some(c => c.id === 'GHOST_DOLL')) state.winCards.push('GHOST_DOLL');
    }
    if (winner) declareWinner(winner, lowWins
        ? `${winner.name} 總點數最低（${best}），獲得勝利！`
        : `${winner.name} 總點數是 ${best}，獲得勝利！`);
    state.settlement = { rows, winnerIds: (state.winners || []).slice(), lowWins };
}

// ---------- 玩家動作 ----------
function act(s, pid, a) {
    state = s;
    if (s.gameOver) return err('遊戲已結束');
    if (s.prompt) {
        if (a.type !== 'answer' || s.prompt.playerId !== pid) return err('等待其他玩家回應');
        return answerPrompt(a);
    }
    if (s.currentTurn !== pid) return err('未輪到你');
    switch (a.type) {
        case 'draw': return doDraw();
        case 'take': return doTake(a.slot);
        case 'return': return doReturn(a.handIndex);
        case 'play': return doPlay(a.handIndex, a.companionIndex);
    }
    return err('未知動作');
}
// 額外回合＋牌庫為 0：抽 1 張備用牌補回（之後打出一張牌，才進入最終結算）
function drawReserveForExtraTurn(p) {
    while (state.reserves.length > 0) {
        const card = state.reserves.pop();
        if (card.id === 'PUMPKIN' || card.id === 'MOON' || card.id === 'BLOOD') { putToDiscard(card, `${p.name} 從備用牌抽到道具牌【${card.n}】，直接棄掉`); if (state.gameOver) return ok(); continue; }
        if (card.id === 'CLOUD' || card.id === 'NEEDLE') {
            p.front.push(card);
            log(`☁️ ${p.name} 從備用牌抽到【${card.n}】，放到面前區。`, 'effect');
            checkMonkeyWin(p);
            if (state.gameOver) return ok();
            continue;
        }
        state.reserveDrawOk = false;
        p.hand.push(card);
        log(`📦 ${p.name} 獲得額外回合且牌庫已空，從備用牌抽了 1 張牌補回（備用牌剩 ${state.reserves.length} 張）。`, 'sys');
        state.phase = 'PLAY';
        return ok();
    }
    settleDeckEmpty(); return ok();
}
function doDraw() {
    if (state.phase !== 'DRAW') return err('現在不能抽牌');
    const p = cur();
    if (state.deck.length === 0 && state.reserveDrawOk && state.reserves.length > 0) { logSys(`${p.name} 進行抽牌。`); return drawReserveForExtraTurn(p); }
    logSys(`${p.name} 進行抽牌。`);
    const res = drawCardLogic(p, true);
    if (state.gameOver) return ok();
    if (!res) { if (state.deck.length === 0) settleDeckEmpty(); return ok(); }
    if (res.isItem) {
        state.extraTurn = false; // 道具牌：同一玩家重新抽牌（沿用原版行為）
        if (state.deck.length === 0) {
            if (state.reserves.length > 0) { state.reserveDrawOk = true; state.phase = 'DRAW'; return ok(); } // 額外抽牌：牌庫空時改抽備用牌
            settleDeckEmpty(); return ok();
        }
        state.phase = 'DRAW'; return ok();
    }
    p.hand.push(res.card);
    log(`${p.name} 抽了一張牌。`, 'sys');
    state.phase = 'PLAY';
    return ok();
}
function doTake(slot) {
    if (state.phase !== 'DRAW') return err('現在不能拿暗牌');
    const p = cur();
    if (p.hand.some(c => c.id === 'PUMPKIN_KING')) return err('手上有南瓜王，不能拿暗牌');
    const taken = state.centerCards[slot];
    if (!taken) return err('該暗牌位置是空的');
    state.centerTouched[slot].push(p.id); // 記錄誰動過這張暗牌（牌面不公開）
    const canSummon = state.discard.some(c => c.id === 'BLOOD') && p.front.reduce((s, c) => s + (c.v || 0), 0) === 0;
    if (taken.id === 'VAMPIRE') {
        if (canSummon) {
            state.centerCards[slot] = null; p.front.push(taken);
            declareWinner(p, `${p.name} 在【鮮血】出現後，且面前無牌，成功從暗牌召喚出【吸血鬼】，獲得勝利！`); return ok();
        }
        // 召喚失敗：吸血鬼留在原位（不進手牌），回合直接結束；AI 的失敗不公開牌名
        logSys(`${p.name} 將一張牌放回暗牌區第 ${slot + 1} 張，回合結束。`);
        endTurn(); return ok();
    }
    state.pendingSlot = slot; p.hand.push(taken); state.centerCards[slot] = null;
    logSys(`${p.name} 從暗牌區第 ${slot + 1} 張拿了一張牌，請選擇一張手牌放回。`);
    state.phase = 'RETURN';
    return ok();
}
function doReturn(handIndex) {
    if (state.phase !== 'RETURN') return err('現在不能放回暗牌');
    const p = cur(), card = p.hand[handIndex];
    if (!card) return err('沒有這張手牌');
    if (card.id === 'PUMPKIN_KING') return err('南瓜王不能放回暗牌');
    p.hand.splice(handIndex, 1);
    state.centerCards[state.pendingSlot] = card;
    p.knownCenter[state.pendingSlot] = card.uid;
    if (!p.knownCenterSnap) p.knownCenterSnap = [];
    p.knownCenterSnap[state.pendingSlot] = { id: card.id, n: card.n, v: card.v, suit: card.suit, uid: card.uid };
    logSys(`${p.name} 將一張牌放回暗牌區第 ${state.pendingSlot + 1} 張，回合結束。`);
    state.pendingSlot = null;
    endTurn(); return ok();
}
function doPlay(index, companionIndex) {
    const p = cur();
    // 一般在 PLAY 階段出牌；手牌已有 2 張以上時（AI 沿用原版行為）也可在 DRAW 階段直接出牌
    if (!(state.phase === 'PLAY' || (state.phase === 'DRAW' && p.hand.length >= 2))) return err('現在不能出牌');
    const card = p.hand[index];
    if (!card) return err('沒有這張手牌');
    const pk = p.hand.find(c => c.id === 'PUMPKIN_KING');
    const pair = companionIndex !== undefined && companionIndex >= 0;
    if (pk && !pair && card.id !== 'PUMPKIN_KING' && card.id !== 'SKELETON' && card.id !== 'HEADLESS') return err('手上有南瓜王，必須優先打出南瓜王相關牌');
    if (pair) {
        const companion = p.hand[companionIndex];
        if (!pk || !companion || (companion.id !== 'SKELETON' && companion.id !== 'HEADLESS')) return err('南瓜王只能與骷髏／無頭騎士一起打出');
        p.hand = p.hand.filter(c => c.uid !== pk.uid && c.uid !== companion.uid);
        p.front.push(pk, companion);
        if (state.discard.some(c => c.id === 'PUMPKIN')) {
            declareWinner(p, `${p.name} 在【南瓜】出現後，同時打出【南瓜王】與【${companion.n}】，觸發勝利！`); return ok();
        }
        log(`🎃 ${p.name} 同時打出【南瓜王】與【${companion.n}】（尚未出現南瓜，不觸發勝利），執行【${companion.n}】效果並補抽 1 張。`, 'sys');
        const drawn = forceDraw(p, false);
        if (drawn) { p.hand.push(drawn); logSys(`➔ ${p.name} 因同時打出南瓜王組合，從牌庫補抽了一張牌。`); }
        if (!resolveEffect(p, companion)) endTurn();
        return ok();
    }
    const wins = checkVictoryCondition(p, card);
    p.hand.splice(index, 1);
    p.front.push(card);
    log(`▶️ ${p.name} 打出了 ${card.n} (${card.v})，置於面前區。`);
    if (wins) { const gd = CARD_GUIDE.find(g => g.id === card.id); declareWinner(p, `${p.name} 觸發【${card.n}】的勝利條件${gd && gd.victory ? '（' + gd.victory.replace(/。$/, '') + '）' : ''}，獲得勝利！`); return ok(); }
    if (!resolveEffect(p, card)) endTurn();
    return ok();
}

// ---------- 效果（逐批移植中）----------
// 效果函式回傳 true = 已開啟 prompt（等待某位玩家回應），呼叫端不可自行 endTurn；
// 玩家回應後由 PROMPTS 內對應的處理函式接手，完成才結束回合。
// 非 AI 座位（真人）有選擇時開 prompt；AI 座位直接沿用原版的自動決策。
const NO_EFFECT = ['PUMPKIN_KING', 'FRANKENSTEIN', 'SLIP', 'NINE_TAILS', 'PHOENIX', 'SCARECROW', 'GHOST_DOLL'];
function openPrompt(pr) { state.prompt = pr; state.phase = 'PROMPT'; return true; }
// 不死鳥重生用：只算面前區點數（與畫面顯示一致，不含手牌）
function playerTotalPoints(pl) {
    return pl.front.reduce((a, c) => a + (c.v || 0), 0);
}
// 不死鳥從面前被棄：重生到總點最低者面前；第 3 次重生後該玩家勝利
function doRebirthPhoenix(phoenix) {
    phoenix.rebirths = (phoenix.rebirths || 0) + 1;
    let bestPts = Infinity;
    state.players.forEach(pl => {
        const pts = playerTotalPoints(pl);
        if (pts < bestPts) bestPts = pts;
    });
    const cands = state.players.filter(pl => playerTotalPoints(pl) === bestPts);
    const best = cands.length ? cands[Math.floor(rand() * cands.length)] : null;
    if (!best) {
        putToDiscard(phoenix, `【不死鳥】無處可重生`);
        return;
    }
    phoenix._justReborn = true;
    best.front.push(phoenix);
    log(`🔥 【不死鳥】在【${best.name}】面前重生（第 ${phoenix.rebirths} 次，面前區 ${bestPts} 點最低${cands.length > 1 ? '・同分隨機' : ''}）。`, 'effect');
    if (phoenix.rebirths >= 3) {
        declareWinner(best, `${best.name} 的【不死鳥】已重生三次，獲得勝利！`);
    }
}
function rebirthPhoenix(phoenix, fromPlayer) {
    // 全員棄牌波次中：先暫存，等全員棄完再重生（同波不會再被棄）
    if (state._phoenixWave) {
        if (!state._pendingPhoenix) state._pendingPhoenix = phoenix;
        else putToDiscard(phoenix, `多餘的【不死鳥】進入棄牌堆`);
        log(`🔥 【不死鳥】等待全員棄牌結束後重生…`, 'sys');
        return;
    }
    doRebirthPhoenix(phoenix);
}
function finishPhoenixWave() {
    state._phoenixWave = false;
    const ph = state._pendingPhoenix;
    state._pendingPhoenix = null;
    if (ph && !state.gameOver) doRebirthPhoenix(ph);
}
function applyNineTailsProtect(pl, victim) {

    const foxI = pl.front.findIndex(c => c.id === 'NINE_TAILS');
    if (foxI === -1) return false;
    const fox = pl.front.splice(foxI, 1)[0];
    putToDiscard(fox, `${pl.name} 棄掉【九尾狐】抵消棄牌`);
    log(`🦊 ${pl.name} 用【九尾狐】抵消棄掉【${victim.n}】，該牌留在面前。`, 'effect');
    const drawn = forceDraw(pl, false);
    if (drawn) {
        pl.hand.push(drawn);
        log(`🦊 ${pl.name} 因【九尾狐】補抽了 1 張手牌。`, 'effect');
    }
    return true;
}
// 回傳 true＝已開九尾狐選擇 prompt（呼叫端需暫停）
function discardFront(pl, idx, text, resume) {
    if (idx < 0 || idx >= pl.front.length) return false;
    const victim = pl.front[idx];
    if (yamaProtects(pl, victim)) { log(`🛡️ ${pl.name} 面前的【${victim.n}】受【閻王】保護，效果無效。`, 'immune'); return false; }
    if (isUndiscardable(victim)) { log(`🧸 ${pl.name} 面前的【${victim.n}】不會被棄牌，效果無效。`, 'immune'); return false; }
    const foxI = pl.front.findIndex(c => c.id === 'NINE_TAILS');
    if (foxI !== -1 && victim.id !== 'NINE_TAILS') {
        if (!pl.isAI) {
            openPrompt({
                type: 'nineTailsProtect',
                playerId: pl.id,
                index: idx,
                cardUid: victim.uid,
                cardName: victim.n,
                text: text || '',
                resume: resume || null
            });
            return true;
        }
        // AI：自動用九尾狐抵消
        applyNineTailsProtect(pl, victim);
        return false;
    }
    const gone = pl.front.splice(idx, 1)[0];
    if (gone && gone.id === 'PHOENIX') {
        rebirthPhoenix(gone, pl);
        return false;
    }
    putToDiscard(gone, text);
    return false;
}

// 克蘇魯／無頭騎士：每位玩家棄掉面前極端值的牌（同值只棄 1 張，真人可選）。從第 from 位玩家開始，遇到真人需選擇就暫停。
const COLOR_MODES = { blue: isBlueCard, red: isRedCard };
function extremeDiscard(src, mode, from, only) { // only：限定受影響的玩家 id（河童／樹精）；省略＝全員
    if (from === 0) { state._phoenixWave = true; state._phoenixRebornThisWave = false; }
    for (let i = from; i < state.players.length; i++) {
        const pl = state.players[i];
        if (only && !only.includes(pl.id)) continue;
        if (pl.immune) { log(`　- ${pl.name} 獲得【石像鬼】免疫，不受影響。`, 'immune'); continue; }
        const colorFn = COLOR_MODES[mode]; // 'blue' / 'red'：棄一張該顏色的牌；'max' / 'min'：棄極端值
        let cands = pl.front.map((c, index) => ({ card: c, index })).filter(({ card }) => card.uid !== src.uid && !isUndiscardable(card));
        let ext;
        if (colorFn) {
            cands = cands.filter(({ card }) => colorFn(card) && !yamaProtects(pl, card));
            if (cands.length === 0) { log(`　- ${pl.name} 面前沒有可棄的${mode === 'blue' ? '藍色' : '紅色'}牌。`, 'sys'); continue; }
            ext = cands;
        } else {
            if (cands.length === 0) { log(`　- ${pl.name} 面前沒有可棄的牌。`, 'sys'); continue; }
            const vals = cands.map(x => x.card.v || 0);
            const ev = mode === 'max' ? Math.max(...vals) : Math.min(...vals);
            ext = cands.filter(x => (x.card.v || 0) === ev).filter(x => !yamaProtects(pl, x.card));
            if (ext.length === 0) { log(`　- ${pl.name} 面前的牌受【閻王】保護或不可棄，效果無效。`, 'immune'); continue; }
        }
        const resume = { kind: 'extreme', src: { uid: src.uid, n: src.n }, mode, from: i + 1, only };
        if (ext.length === 1) {
            if (discardFront(pl, ext[0].index, `${pl.name} 因【${src.n}】效果棄掉`, resume)) return true;
            continue;
        }
        if (pl.isAI) {
            const sel = ext.map(o => ({ ...o, cost: aiOwnLossCost(pl, o.index) })).sort((x, y) => x.cost - y.cost)[0];
            if (discardFront(pl, sel.index, `${pl.name} 因【${src.n}】效果棄掉`, resume)) return true;
            continue;
        }
        return openPrompt({ type: 'extremeDiscard', playerId: pl.id, mode, sourceUid: src.uid, sourceName: src.n, nextIndex: i + 1, only, options: ext.map(x => x.index) });
    }
    finishPhoenixWave();
    return false;
}
function handToFront(card) { // 美杜莎／女巫
    const threshold = card.id === 'MEDUSA' ? 6 : 5, sign = card.id === 'MEDUSA' ? '≥' : '≤';
    log(`➔ 所有玩家將手牌中 ${sign}${threshold} 的牌放到自己面前：`, 'target');
    state.players.forEach(pl => {
        if (pl.immune) { log(`　- ${pl.name} 獲得【石像鬼】免疫，不受影響。`, 'immune'); return; }
        const mv = targetableHandCards(pl).filter(c => card.id === 'MEDUSA' ? c.v >= threshold : c.v <= threshold);
        if (mv.length > 0) {
            pl.front.push(...mv); pl.hand = pl.hand.filter(c => !mv.includes(c));
            log(`　- ${pl.name} 將手牌 [${mv.map(c => c.n).join(', ')}] 放到了面前區。`, 'sys');
        }
    });
    state.players.forEach(pl => {
        if (pl.hand.length === 0 && state.deck.length > 0) {
            const drawn = forceDraw(pl, false);
            if (drawn) { pl.hand.push(drawn); log(`　- ${pl.name} 抽了 1 張牌補回手牌。`, 'sys'); }
        }
    });
    return false;
}
// 巨魔（新）：從別人面前區選一張放到自己面前（排除免疫、閻王保護、稻草人）
function trollStealOptions(p) {
    const opts = [];
    state.players.forEach(pl => {
        if (pl.id === p.id || pl.immune) return;
        pl.front.forEach((c, index) => { if (!yamaProtects(pl, c) && !isImmovable(c)) opts.push({ playerId: pl.id, index }); });
    });
    return opts;
}
function trollSteal(p) {
    const opts = trollStealOptions(p);
    if (opts.length === 0) { log(`👹 ${p.name} 的【巨魔】找不到可奪取的牌（他人面前沒有牌或皆受保護／免疫）。`, 'sys'); return false; }
    if (!p.isAI) return openPrompt({ type: 'trollPick', playerId: p.id, options: opts });
    // AI：先看拿來後自己叫糊增加最多，再看拿走後對手威脅減少最多，最後看點數
    const base = getTenpaiInfo(p).length;
    const best = opts.map(o => {
        const t = state.players[o.playerId], c = t.front[o.index];
        p.front.push(c);
        let gain; try { gain = getTenpaiInfo(p).length - base; } finally { p.front.pop(); }
        const h3 = isHold3(c) && p.bindTo !== t.id ? 25 + (c.turns || 0) * 15 : 0; // 搶走對手累積中的 13 號牌
        return { o, sc: gain * 30 + getAIThreatReduction(t, o.index) * 10 + h3 + (c.v || 0) * 0.3 + rand() * 0.1 };
    }).sort((x, y) => y.sc - x.sc)[0].o;
    const t = state.players[best.playerId], moved = t.front.splice(best.index, 1)[0];
    p.front.push(moved); resetHold(moved, p.id);
    log(`👹 ${p.name} 的【巨魔】從【${t.name}】面前奪走【${moved.n} (${moved.v})】放到自己面前。`, 'effect');
    checkMonkeyWin(p);
    return false;
}
// 赤鬼／年獸：翻牌堆頂的牌；符合點數條件加到面前區，否則進棄牌區（不死鳥、鬼娃娃一律放面前，不會進棄牌區）
// 翻到道具牌：月亮／南瓜／鮮血直接棄掉、筋斗雲／定海神針放面前，然後繼續翻；牌庫空則無效果
function flipEffect(p, card, mode) {
    const pass = c => mode === 'ge7' ? (c.v || 0) >= 7 : (c.v || 0) <= 7;
    const cond = mode === 'ge7' ? '≥７' : '≤７';
    while (state.deck.length > 0) {
        const c = state.deck.pop();
        if (c.id === 'PUMPKIN' || c.id === 'MOON' || c.id === 'BLOOD') {
            putToDiscard(c, `${p.name} 的【${card.n}】翻到道具牌【${c.n}】，直接棄掉`);
            if (state.gameOver) return false;
            continue;
        }
        if (c.id === 'CLOUD' || c.id === 'NEEDLE') {
            p.front.push(c);
            log(`☁️ ${p.name} 的【${card.n}】翻到【${c.n}】，放到面前區。`, 'effect');
            if (checkMonkeyWin(p) || state.gameOver) return false;
            continue;
        }
        const safe = c.id === 'PHOENIX' || c.id === 'GHOST_DOLL';
        if (pass(c) || safe) {
            p.front.push(c); resetHold(c, p.id);
            log(`🔥 ${p.name} 的【${card.n}】翻開【${c.n} (${c.v})】${pass(c) ? `（${cond}）` : '（不會進棄牌區）'}，加到自己面前區。`, 'effect');
            checkMonkeyWin(p);
        } else {
            log(`🔥 ${p.name} 的【${card.n}】翻開【${c.n} (${c.v})】，不符合${cond}。`, 'effect');
            putToDiscard(c, `${p.name} 的【${card.n}】翻開的牌`);
        }
        return false;
    }
    log(`🔥 ${p.name} 的【${card.n}】想翻牌，但牌庫已空。`, 'sys');
    return false;
}
// 河童／樹精：選兩位玩家（可含自己、不含免疫者），每位玩家棄一張該色牌
function twoDiscardEffect(p, card, mode) {
    const cn = mode === 'blue' ? '藍色' : '紅色';
    const pool = state.players.filter(x => !x.immune);
    if (pool.length === 0) { log(`➔ 【${card.n}】找不到可選的玩家（全員免疫）。`, 'sys'); return false; }
    if (pool.length <= 2) { // 不足兩位：全部受影響，不需選擇
        log(`➔ 【${card.n}】：${pool.map(x => x.name).join('、')} 各棄掉面前一張${cn}牌：`, 'target');
        return extremeDiscard(card, mode, 0, pool.map(x => x.id));
    }
    if (!p.isAI) return openPrompt({ type: 'discardPair', playerId: p.id, sourceUid: card.uid, sourceName: card.n, mode, targets: pool.map(x => x.id) });
    const chosen = aiPickDiscardPair(p, card, mode, pool);
    log(`➔ ${p.name} 的【${card.n}】選擇了【${chosen.map(x => x.name).join('】、【')}】，各棄掉面前一張${cn}牌：`, 'target');
    return extremeDiscard(card, mode, 0, chosen.map(x => x.id));
}
// AI：優先打對手（叫糊中、面前該色牌多者），盡量避開自己；沒有該色牌的玩家不浪費名額
function aiPickDiscardPair(p, card, mode, pool) {
    const colorFn = mode === 'blue' ? isBlueCard : isRedCard;
    const score = t => {
        const cnt = t.front.filter(c => c.uid !== card.uid && colorFn(c) && !yamaProtects(t, c) && !isUndiscardable(c)).length;
        if (cnt === 0) return t.id === p.id ? 0 : -1;
        if (t.id === p.id || p.bindTo === t.id) return -10;
        const cands = t.front.filter(c => c.uid !== card.uid && colorFn(c) && !yamaProtects(t, c) && !isUndiscardable(c));
        const forced = cands.length > 0 && cands.every(isHold3) ? 30 + Math.max(...cands.map(c => c.turns || 0)) * 10 : 0; // 只剩 13 號牌可棄＝被迫棄掉
        return 10 + forced + (isDark() ? 0 : getTenpaiInfo(t).length * 8) + getPlayerTotalScore(t) * 0.1 + cnt + rand();
    };
    return pool.map(t => ({ t, s: score(t) })).sort((a, b) => b.s - a.s).slice(0, 2).map(x => x.t);
}
// ---- 外星人：查看牌堆頂 1 張牌，再決定是否與手牌交換（手牌放到牌堆頂）----
const ALIEN_NOSWAP = ['MOON', 'PUMPKIN', 'BLOOD', 'CLOUD', 'NEEDLE']; // 事件／道具牌不能換進手牌（只能看）
// AI：這張牌「留在手上」的價值（與拿一還一放回暗牌時的評估一致，不含對手風險）
function aiHandKeepValue(p, c) {
    const want = aiWantedJoker(p);
    let keep = (getTenpaiAfterPlaying(p, c).length - getTenpaiInfo(p).length) * (p.bindTo != null ? -5 : 20) + (c.v || 0) * 0.3;
    if (p.bindTo != null && ((c.id === 'WEREWOLF' && aiMoonPending()) || deckEndWinCard(c))) keep -= 300;
    if (p.bindTo == null && c.id === 'HANAKO') keep += 40;
    if (p.bindTo == null && checkVictoryCondition(p, c)) keep += 1000;
    if (p.bindTo == null && aiMoonPending() && c.id === 'WEREWOLF') keep += 300;
    if (p.bindTo == null && aiPumpkinComboPending() && (c.id === 'SKELETON' || c.id === 'HEADLESS')) keep += 150;
    if (want && c.id === want) keep += 500;
    return keep;
}
// AI：下一位玩家拿到這張牌的風險（讓對手勝出／叫糊）
function aiCardRiskFor(o, c) {
    return (checkVictoryCondition(o, c) ? 200 : 0) + Math.max(0, getTenpaiAfterPlaying(o, c).length - getTenpaiInfo(o).length) * 10;
}
// 回傳要換出的手牌 index；-1＝不交換
function aiAlienSwapIndex(p, top) {
    if (ALIEN_NOSWAP.includes(top.id) || p.hand.length === 0) return -1;
    const next = state.players[(p.id + 1) % state.players.length];
    const topVal = aiHandKeepValue(p, top), topRisk = next.id === p.id ? 0 : aiCardRiskFor(next, top) * 0.5;
    let best = -1, bs = 1.5; // 要明顯更好才換
    p.hand.forEach((h, i) => {
        const sc = topVal - aiHandKeepValue(p, h) + topRisk - (next.id === p.id ? 0 : aiCardRiskFor(next, h) * 0.5) + rand() * 0.1;
        if (sc > bs) { bs = sc; best = i; }
    });
    return best;
}
function alienSwap(p, handIndex) {
    const h = p.hand.splice(handIndex, 1)[0], t = state.deck.pop();
    p.hand.push(t); state.deck.push(h);
    log(`👽 ${p.name} 用手牌與牌堆頂的牌交換了（手牌放到牌堆頂）。`, 'effect');
}
function compareEffect(p, card) { // 巨魔（舊）／木乃伊／幽靈
    const targets = state.players.filter(x => x.id !== p.id && x.hand.length > 0 && !x.immune); // 手牌是小丑也可被選，才不會洩漏
    if (targets.length === 0 || p.hand.length === 0) { log('➔ 沒有可比較的目標（可能免疫）。', 'sys'); return false; }
    if (p.isAI) { executeCompare(p, aiPickCompareTarget(p, targets, card), card); return false; }
    return openPrompt({ type: 'compareTarget', playerId: p.id, cardId: card.id, targets: targets.map(t => t.id) });
}
// 牌庫頂 = state.deck 陣列尾端。topCards 回傳「頂端在前」的 n 張；putBackTop 依「頂端在前」放回。
function topCards(n) { return state.deck.slice(-n).reverse(); }
function putBackTop(cardsTopFirst) { state.deck.push(...cardsTopFirst.slice().reverse()); }
// 牛頭馬面／大天狗：從牌堆找出指定牌，代替目前手牌；原手牌進入棄牌堆（多張手牌時換點數最低的非小丑牌）
function fetchFromDeckToHand(p, targetId, srcName) {
    const td = CARD_DEFS.find(d => d.id === targetId), tn = td ? td.n : targetId; // 該牌不在本局牌組時也不會出錯
    const idx = state.deck.findIndex(c => c.id === targetId);
    if (idx < 0) { log(`🔎 ${p.name} 的【${srcName}】在牌堆找不到【${tn}】，效果不發動。`, 'sys'); return false; }
    const found = state.deck.splice(idx, 1)[0];
    if (p.hand.length === 0) { p.hand.push(found); log(`🔎 ${p.name} 的【${srcName}】從牌堆找出【${tn}】加入手牌。`, 'effect'); return false; }
    let ri = 0, rv = Infinity;
    p.hand.forEach((c, i) => { const v = isJokerCard(c) ? 99 : (c.v || 0); if (v < rv) { rv = v; ri = i; } });
    const old = p.hand.splice(ri, 1, found)[0];
    log(`🔎 ${p.name} 的【${srcName}】從牌堆找出【${tn}】代替手牌【${old.n}】。`, 'effect');
    putToDiscard(old, `${p.name} 的手牌【${old.n}】進入棄牌堆`);
    return false;
}
function playerFrontSum(pl) { return pl.front.reduce((a, c) => a + (c.v || 0), 0); }
function hachiView(p, idx) { // 查看第 idx 張備用牌（只有該玩家知道）；記入夢魘式的「已知」資訊
    const c = state.reserves[idx];
    p.knownReserves[idx] = c.uid;
    if (!p.knownReservesSnap) p.knownReservesSnap = [];
    p.knownReservesSnap[idx] = { id: c.id, n: c.n, v: c.v, suit: c.suit, uid: c.uid };
    log(`👘 ${p.name} 的【八尺大人】查看了 1 張備用牌。`, 'effect');
    p._hachiIdx = idx;
}
function hachiSwap(p, idx, handIndex) {
    const res = state.reserves[idx], mine = p.hand[handIndex];
    state.reserves[idx] = mine; p.hand[handIndex] = res;
    p.knownReserves[idx] = mine.uid;
    p.knownReservesSnap[idx] = { id: mine.id, n: mine.n, v: mine.v, suit: mine.suit, uid: mine.uid };
    log(`🔄 ${p.name} 將一張手牌與備用牌交換。`, 'effect');
}
function swapHandCards(p, mine, t, theirs) {
    p.hand[p.hand.indexOf(mine)] = theirs; t.hand[t.hand.indexOf(theirs)] = mine;
    log(`🔄 ${p.name} 與【${t.name}】交換手牌！交換了 ${mine.n} 與 ${theirs.n}。`, 'effect');
}
function queenResolve(p, n, dropUids) {
    const top = state.deck.splice(state.deck.length - n, n).reverse(); // 頂端在前
    const keep = top.filter(c => !dropUids.includes(c.uid)), drop = top.filter(c => dropUids.includes(c.uid));
    putBackTop(keep);
    if (drop.length) putToDiscard(drop, `${p.name} 的【將臣】選擇棄掉`);
    else log(`🐛 ${p.name} 的【將臣】選擇全部放回牌堆。`, 'sys');
}
// AI：把「讓某位下家勝利」的牌排到會被自己抽到的位置（或更深）；窮舉排列（人數≤6）
function aiYakshaOrder(p, cards) {
    const N = state.players.length, n = cards.length;
    const score = cards.map(c => Array.from({ length: n }, (_, i) => {
        const d = state.players[(p.id + 1 + i) % N];
        if (d.id === p.id) return (p.bindTo == null && checkVictoryCondition(p, c)) ? 100 : 0;
        return checkVictoryCondition(d, c) ? -100 : 0;
    }));
    let best = null, bs = -Infinity;
    const perm = (arr, used) => {
        if (arr.length === n) { const sc = arr.reduce((a, ci, i) => a + score[ci][i], 0) + rand() * 0.1; if (sc > bs) { bs = sc; best = arr.slice(); } return; }
        for (let k = 0; k < n; k++) if (!used[k]) { used[k] = true; arr.push(k); perm(arr, used); arr.pop(); used[k] = false; }
    };
    perm([], []);
    return best.map(k => cards[k]);
}
const EFFECTS = {
    DEATH(p) {
        if (state.discard.length === 0 || p.hand.length === 0) {
            log(`☠️ ${p.name} 的【閻王】想交換，但棄牌堆或手牌為空。`, 'sys');
            return false;
        }
        if (!p.isAI) return openPrompt({ type: 'deathSwap', playerId: p.id });
        // AI：用棄牌堆最高點換手中最低點（非閻王本身若可能）
        let di = 0;
        for (let i = 1; i < state.discard.length; i++) if ((state.discard[i].v || 0) > (state.discard[di].v || 0)) di = i;
        let hi = 0;
        for (let i = 1; i < p.hand.length; i++) if ((p.hand[i].v || 0) < (p.hand[hi].v || 0)) hi = i;
        const fromD = state.discard.splice(di, 1)[0];
        const fromH = p.hand.splice(hi, 1)[0];
        p.hand.push(fromD);
        state.discard.push(fromH);
        log(`☠️ ${p.name} 的【閻王】用棄牌【${fromD.n}】換走手牌【${fromH.n}】。`, 'effect');
        return false;
    },
    MONKEY_KING(p) {
        p.monkeyMark = true;
        const cloud = { ...SPECIALS.CLOUD, uid: 'cloud-' + (uidSeq++) };
        const needle = { ...SPECIALS.NEEDLE, uid: 'needle-' + (uidSeq++) };
        // 各隨機插入一個位置，不整副重洗，不打亂原有道具牌相對位置
        [cloud, needle].forEach(card => {
            const i = Math.floor(rand() * (state.deck.length + 1));
            state.deck.splice(i, 0, card);
        });
        log(`🐒 ${p.name} 打出【美猴王】，獲得猴子標記；【筋斗雲】與【定海神針】已隨機插入牌堆！`, 'effect');
        checkMonkeyWin(p);
        return false;
    },
    NIGHTMARE(p) {
        p.knownCenter = state.centerCards.map(c => c ? c.uid : null);
        p.knownReserves = state.reserves.map(c => c ? c.uid : null);
        p.knownCenterSnap = state.centerCards.map(c => c ? { id: c.id, n: c.n, v: c.v, suit: c.suit, uid: c.uid } : null);
        p.knownReservesSnap = state.reserves.map(c => c ? { id: c.id, n: c.n, v: c.v, suit: c.suit, uid: c.uid } : null);
        log(`🌑 ${p.name} 打出了【夢魘】，查看了當下的暗牌區與備用牌；之後若被換走，舊資訊會變暗。`, 'nightmare');
        return false;
    },
    CTHULHU(p) {
        const targets = state.players.filter(x => !x.immune);
        if (targets.length === 0) { log(`🐙 ${p.name} 的【克蘇魯】找不到目標（全員免疫）。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'chimeraTarget', playerId: p.id, targets: targets.map(t => t.id) });
        const opps = targets.filter(t => t.id !== p.id);
        const t = getAIStrategicTarget(p, opps.length > 0 ? opps : targets);
        log(`🐙 ${p.name} 的【克蘇魯】選擇了【${t.name}】。`, 'chimera'); executeChimeraEffect(t); return false;
    },
    CHIMERA(p, card) { log('➔ 每位玩家必須棄掉面前一張藍色牌（有多張可自選）：', 'target'); return extremeDiscard(card, 'blue', 0); },
    OXHORSE(p) { return fetchFromDeckToHand(p, 'DEATH', '牛頭馬面'); },
    TENGU(p) { return fetchFromDeckToHand(p, 'SLIP', '大天狗'); },
    HELLHOUND(p) { return fetchFromDeckToHand(p, 'HELL_LORD', '地獄犬'); },
    SPIDER(p, card) { log('➔ 所有玩家必須棄掉面前數值最大的牌（不含雪女自己；同值只棄 1 張，可選擇）：', 'target'); return extremeDiscard(card, 'max', 0); },
    TREANT(p, card) { log('➔ 所有玩家必須棄掉面前數值最小的牌（不含蜘蛛精自己；同值只棄 1 張，可選擇）：', 'target'); return extremeDiscard(card, 'min', 0); },
    HEADLESS(p, card) {
        const options = [];
        state.discard.forEach((c, index) => {
            if (c.id === 'PUMPKIN_KING') options.push({ where: 'discard', index });
        });
        state.players.forEach(pl => {
            if (pl.id === p.id || pl.immune) return;
            pl.front.forEach((c, index) => {
                if (c.id === 'PUMPKIN_KING' && !yamaProtects(pl, c)) options.push({ where: 'front', playerId: pl.id, index });
            });
        });
        if (options.length === 0) {
            log(`💀 ${p.name} 的【無頭騎士】想取【南瓜王】，但棄牌區與他人面前都沒有。`, 'sys');
            return false;
        }
        if (!p.isAI) return openPrompt({ type: 'headlessSteal', playerId: p.id, options });
        // AI：優先搶別人面前，否則從棄牌拿
        const pick = options.find(o => o.where === 'front') || options[0];
        let taken;
        if (pick.where === 'discard') {
            taken = state.discard.splice(pick.index, 1)[0];
            log(`💀 ${p.name} 的【無頭騎士】從棄牌區取回【南瓜王】放到自己面前。`, 'effect');
        } else {
            const t = state.players[pick.playerId];
            taken = t.front.splice(pick.index, 1)[0];
            log(`💀 ${p.name} 的【無頭騎士】從【${t.name}】面前奪走【南瓜王】放到自己面前。`, 'effect');
        }
        p.front.push(taken);
        return false;
    },
    DRAGON(p, card) {
        if (isNew('DRAGON')) { log('➔ 每位玩家必須棄掉面前一張紅色牌（有多張可自選）：', 'target'); return extremeDiscard(card, 'red', 0); }
        const by = state.players.map(pl => targetableHandCards(pl));
        const shuffled = shuffle(by.flat()); let k = 0;
        state.players.forEach((pl, i) => {
            const n = by[i].length; const nc = shuffled.slice(k, k + n); k += n;
            pl.hand = pl.hand.filter(isJokerCard).concat(nc);
        });
        log('➔ 所有非小丑手牌已重新洗牌派發，小丑不受影響。', 'target'); return false;
    },
    WEREWOLF(p) {
        let di = 0;
        p.front.forEach((fc, i) => { if ((fc.v || 0) >= (p.front[di].v || 0)) di = i; });
        discardFront(p, di, `${p.name} 因【狼人】效果棄掉面前數值最大的牌`); return false;
    },
    MEDUSA(p, card) { // 令目標（可選自己）把手牌放到面前並重抽 1 張
        const targets = state.players.filter(x => !x.immune);
        if (targets.length === 0) { log(`🐍 ${p.name} 的【美杜莎】找不到目標（全員免疫）。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'chimeraTarget', playerId: p.id, cardName: card.n, targets: targets.map(t => t.id) });
        const opps = targets.filter(t => t.id !== p.id);
        const t = getAIStrategicTarget(p, opps.length > 0 ? opps : targets);
        log(`🐍 ${p.name} 的【美杜莎】選擇了【${t.name}】。`, 'chimera'); executeChimeraEffect(t, card.n); return false;
    },
    WITCH(p, card) { return handToFront(card); },
    GARGOYLE(p) { p.immune = true; log(`➔ ${p.name} 獲得免疫效果，持續到下個自己的回合開始前。`, 'immune'); return false; },
    TROLL(p, card) { return isNew('TROLL') ? trollSteal(p, card) : compareEffect(p, card); },
    RED_OGRE(p, card) { return flipEffect(p, card, 'ge7'); },
    NIAN(p, card) { return flipEffect(p, card, 'le7'); },
    MUMMY: compareEffect,
    GHOST: compareEffect,
    KAPPA(p, card) { return twoDiscardEffect(p, card, 'blue'); },
    DRYAD(p, card) { return twoDiscardEffect(p, card, 'red'); },
    ZOMBIE(p, card) {
        const valid = state.players.filter(x => getZombieDiscardOptions(x, p.id, card.uid).length > 0 && !x.immune);
        if (valid.length === 0) { log(`🧟 ${p.name} 的【喪屍】找不到可棄牌的目標。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'zombieTarget', playerId: p.id, sourceUid: card.uid, targets: valid.map(t => t.id) });
        const opps = valid.filter(t => t.id !== p.id);
        // 有人面前放了小丑、另一種小丑還沒出現：一定機率優先棄掉那張小丑
        const jth = aiJokerThreats(p).filter(t => opps.some(o => o.id === t.holder.id));
        let target, sel;
        const zOpts = t => getZombieDiscardOptions(t, p.id, card.uid);
        const win = aiPhoenixWinPick(p, valid, zOpts); // 棄不死鳥讓自己人獲勝
        const h3 = aiHold3Threats(p).filter(t => getZombieDiscardOptions(t.holder, p.id, card.uid).some(o => o.index === t.index) && !t.holder.immune);
        if (win) {
            target = win.target; sel = { index: win.o.index };
        } else if (h3.length > 0 && rand() < aiHold3P(h3[0])) {
            target = h3[0].holder; sel = { index: h3[0].index };
        } else if (jth.length > 0 && rand() < AI_BLOCK_P) {
            const t = jth[Math.floor(rand() * jth.length)];
            target = t.holder; sel = { index: t.index };
        } else {
            const best = aiBestFrontDiscard(p, aiTargetOrder(p, opps.length > 0 ? opps : valid), zOpts);
            target = best.target; sel = best.o; // 避開不利的不死鳥；真的只能棄它時才棄
        }
        discardFront(target, sel.index, `${target.name} 因【喪屍】效果被迫棄掉面前的牌`); return false;
    },
    SANDWORM(p) {
        const own = targetableHandCards(p);
        const targets = state.players.filter(x => x.id !== p.id && !x.immune && targetableHandCards(x).length > 0);
        log(`🃏 ${p.name} 的【沙蟲】查看了所有玩家的手牌。`, 'joker');
        if (own.length === 0 || targets.length === 0) { log(`🃏 ${p.name} 的【沙蟲】沒有可交換的手牌。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'sandwormSwap', playerId: p.id, targets: targets.map(t => t.id) });
        const nightmare = state.players.some(pl => pl.hand.some(c => c.id === 'NIGHTMARE') || pl.front.some(c => c.id === 'NIGHTMARE'));
        const sc = c => nightmare ? -(c.v || 0) : (c.v || 0);
        const mine = own.slice().sort((a, b) => sc(a) - sc(b))[0];
        let best = null;
        targets.forEach(t => targetableHandCards(t).forEach(c => { if (!best || sc(c) > sc(best.c)) best = { t, c }; }));
        if (best && sc(best.c) > sc(mine)) swapHandCards(p, mine, best.t, best.c);
        else log(`🚫 ${p.name} 決定不交換手牌。`, 'sys');
        return false;
    },
    YAKSHA(p) {
        const n = Math.min(state.players.length, state.deck.length);
        if (n === 0) { log(`👹 ${p.name} 的【夜叉】想查看牌庫頂，但牌庫已空。`, 'sys'); return false; }
        log(`👹 ${p.name} 的【夜叉】查看牌庫頂 ${n} 張牌，並重排次序。`, 'effect');
        if (!p.isAI) return openPrompt({ type: 'yakshaOrder', playerId: p.id, uids: topCards(n).map(c => c.uid) });
        const ordered = aiYakshaOrder(p, topCards(n));
        state.deck.splice(state.deck.length - n, n); // 先把原本的 n 張從牌庫頂拿走，再依新次序放回（否則會複製出重複的牌）
        putBackTop(ordered); return false;
    },
    QUEEN(p) {
        const n = Math.min(state.players.length - 1, state.deck.length);
        if (n <= 0) { log(`🐛 ${p.name} 的【將臣】想查看牌庫頂，但牌庫已空。`, 'sys'); return false; }
        log(`🐛 ${p.name} 的【將臣】查看牌庫頂 ${n} 張牌。`, 'effect');
        if (!p.isAI) return openPrompt({ type: 'queenPick', playerId: p.id, uids: topCards(n).map(c => c.uid) });
        const opps = state.players.filter(o => o.id !== p.id);
        const drop = topCards(n).filter(c => !['MOON', 'PUMPKIN', 'BLOOD', 'CLOUD', 'NEEDLE'].includes(c.id) &&
            !(p.bindTo == null && checkVictoryCondition(p, c)) && opps.some(o => checkVictoryCondition(o, c))).map(c => c.uid);
        queenResolve(p, n, drop); return false;
    },
    NECROMANCER(p) {
        if (state.discard.length === 0) { log(`🧙 ${p.name} 的【死靈法師】想從棄牌堆拿牌，但棄牌堆是空的。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'necroPick', playerId: p.id });
        let best = 0;
        for (let i = 1; i < state.discard.length; i++) if ((state.discard[i].v || 0) > (state.discard[best].v || 0)) best = i;
        const picked = state.discard.splice(best, 1)[0]; p.front.push(picked);
        log(`🧙 ${p.name} 的【死靈法師】從棄牌堆復活了【${picked.n} (${picked.v})】放入自己面前。`, 'effect'); return false;
    },
    SKELETON(p) {
        const targets = getGuessTargets(p);
        if (targets.length === 0) { log(`💀 ${p.name} 的【骷髏】沒有可猜測的目標（無手牌或已免疫）。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'skeletonGuess', playerId: p.id, targets: targets.map(t => t.id) });
        const g1 = aiPickGuess(p), g2 = aiPickGuess(p, [g1]);
        skeletonGuess(p, getAIStrategicTarget(p, targets), [g1, g2]); return false;
    },
    HELL_LORD(p, card, ctx) {
        const canWin = !(ctx && ctx.copy);
        const targets = getHellLordTargets(p);
        if (targets.length < 2) { log(`😈 ${p.name} 的【地獄領主】沒有兩位可猜測的玩家，效果無法完成。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'hellLord', playerId: p.id, canWin, targets: targets.map(t => t.id) });
        const vals = targets.slice(0, 2).map(t => aiPickGuess(p));
        if (p.bindTo != null && canWin) vals[1] = 0; // 已綁定魅魔：兩次都猜中會變成無人勝利 → 故意讓第二次落空（0 不可能猜中）
        finishHellLordGuesses(p, targets.slice(0, 2).map((t, i) => ({ targetId: t.id, value: vals[i] })), canWin); return false;
    },
    ALIEN(p) {
        if (state.deck.length === 0) { log(`👽 ${p.name} 的【外星人】想查看牌堆頂，但牌堆已空。`, 'sys'); return false; }
        const top = state.deck[state.deck.length - 1];
        log(`👽 ${p.name} 的【外星人】查看了牌堆頂的 1 張牌。`, 'effect');
        const canSwap = !ALIEN_NOSWAP.includes(top.id) && p.hand.length > 0;
        if (!p.isAI) return openPrompt({ type: 'alienSwap', playerId: p.id, topUid: top.uid, topCard: { id: top.id, n: top.n, v: top.v, suit: top.suit, uid: top.uid }, canSwap });
        const idx = aiAlienSwapIndex(p, top);
        if (idx >= 0) alienSwap(p, idx); else log(`👽 ${p.name} 決定不交換。`, 'sys');
        return false;
    },
    HANAKO(p) {
        if (state.discard.length === 0 || p.hand.length === 0) {
            log(`🚽 ${p.name} 的【花子】想交換，但棄牌堆或手牌為空。`, 'sys');
            return false;
        }
        if (!p.isAI) return openPrompt({ type: 'deathSwap', playerId: p.id, srcName: '花子' });
        let di = 0;
        for (let i = 1; i < state.discard.length; i++) if ((state.discard[i].v || 0) > (state.discard[di].v || 0)) di = i;
        let hi = 0;
        for (let i = 1; i < p.hand.length; i++) if ((p.hand[i].v || 0) < (p.hand[hi].v || 0)) hi = i;
        const fromD = state.discard.splice(di, 1)[0];
        const fromH = p.hand.splice(hi, 1)[0];
        p.hand.push(fromD);
        state.discard.push(fromH);
        log(`🚽 ${p.name} 的【花子】用棄牌【${fromD.n}】換走手牌【${fromH.n}】。`, 'effect');
        return false;
    },
    KUCHISAKE(p, card, ctx) {
        const canWin = !(ctx && ctx.copy);
        const targets = getHellLordTargets(p);
        if (targets.length < 2) { log(`👄 ${p.name} 的【裂口女】沒有兩位可猜測的玩家，效果無法完成。`, 'sys'); return false; }
        if (!p.isAI) return openPrompt({ type: 'hellLord', cardId: 'KUCHISAKE', playerId: p.id, canWin, targets: targets.map(t => t.id) });
        const vals = targets.slice(0, 2).map(t => aiPickGuess(p));
        if (p.bindTo != null && canWin) vals[1] = 0; // 已綁定魅魔：兩次都猜中會變成無人勝利 → 故意讓第二次落空
        return finishKuchisakeGuesses(p, targets.slice(0, 2).map((t, i) => ({ targetId: t.id, value: vals[i] })), canWin);
    },
    SEA_MONSTER(p) { return fetchFromDeckToHand(p, 'CTHULHU', '海怪'); },
    SUCCUBUS(p) {
        // 可選自己（＝不綁定，自己可正常獲勝）；其他人需未免疫
        const targets = state.players.filter(x => x.id === p.id || !x.immune);
        if (!p.isAI) return openPrompt({ type: 'succubusTarget', playerId: p.id, targets: targets.map(t => t.id) });
        const t = aiSuccubusTarget(p, targets); p.bindTo = t.id === p.id ? null : t.id;
        log(`💖 ${p.name} 的【魅魔】秘密選擇了一位玩家（只有魅魔使用者知道）。`, 'succubus'); return false;
    },
    HACHISHAKU(p) {
        if (state.reserves.length === 0) { log(`👘 ${p.name} 的【八尺大人】想查看備用牌，但備用牌已空。`, 'sys'); log(`➔ ${p.name} 獲得額外回合！`, 'target'); state.extraTurn = true; return false; }
        if (!p.isAI) return openPrompt({ type: 'hachiPick', playerId: p.id, count: state.reserves.length });
        hachiView(p, Math.floor(rand() * state.reserves.length));
        const idx = p._hachiIdx, res = state.reserves[idx];
        const nightmare = state.players.some(pl => pl.hand.some(c => c.id === 'NIGHTMARE') || pl.front.some(c => c.id === 'NIGHTMARE'));
        const sc = c => nightmare ? -(c.v || 0) : (c.v || 0);
        const mine = targetableHandCards(p).sort((a, b) => sc(a) - sc(b))[0];
        if (mine && !isJokerCard(res) && sc(res) > sc(mine)) hachiSwap(p, idx, p.hand.indexOf(mine));
        else log(`👘 ${p.name} 決定不交換。`, 'sys');
        delete p._hachiIdx;
        log(`➔ ${p.name} 獲得額外回合！`, 'target'); state.extraTurn = true; return false;
    },
    ORC(p, card) {
        const own = p.front.find(c => c.uid === card.uid);
        const mine = playerFrontSum(p) - (own ? (own.v || 0) : 0); // 打出前的點數
        const fewest = state.players.every(o => o.id === p.id || playerFrontSum(o) >= mine);
        if (fewest) { log(`🐗 ${p.name} 打出【半獸人】前點數最少（${mine}），獲得額外回合！`, 'target'); state.extraTurn = true; }
        else log(`🐗 ${p.name} 不是點數最少的玩家，沒有額外回合。`, 'sys');
        return false;
    },
    MINOTAUR(p) {
        const targets = state.players.filter(x => x.id !== p.id && x.hand.length > 0 && !x.immune); // 手牌是小丑也可被選（只是無法交換）
        if (!p.isAI) {
            if (targets.length === 0) { log(`🐂 ${p.name} 打出【牛頭人】，但沒有其他玩家可選（無手牌或已免疫）。`, 'sys'); log(`➔ ${p.name} 獲得額外回合！`, 'target'); state.extraTurn = true; return false; }
            return openPrompt({ type: 'minotaurTarget', playerId: p.id, targets: targets.map(t => t.id) });
        }
        if (targets.length > 0 && targetableHandCards(p).length > 0) {
            const t = getAIStrategicTarget(p, targets);
            log(`🐂 ${p.name} 的【牛頭人】查看了【${t.name}】的手牌。`, 'target');
            if (shouldAISwapHandCards(p, t)) minotaurSwap(p, t); else log(`🚫 ${p.name} 決定不與【${t.name}】交換手牌。`, 'sys');
        }
        log(`➔ ${p.name} 獲得額外回合！`, 'target'); state.extraTurn = true; return false;
    },
    RED_JOKER: jokerEffect,
    BLUE_JOKER: jokerEffect
};
// 新機制下，克蘇魯／地獄領主／閻王打出時沒有立即效果（效果改為「在面前區時」生效）；舊機制照舊
['CTHULHU', 'HELL_LORD', 'DEATH'].forEach(id => { const f = EFFECTS[id]; if (f) EFFECTS[id] = function (...args) { return isNew(id) ? false : f.apply(this, args); }; });
// 骷髏：猜兩個數值，任一猜中其非小丑手牌即成功；對方只有小丑則不觸發
// AI 猜牌：只猜「尚未出現」的牌點數（不猜 0：手牌不可能是小丑以外的 0）
function aiPickGuess(p, exclude) {
    const pool = [];
    unplayedCards(state, p).forEach(o => { if (o.value >= 1 && !(exclude || []).includes(o.value)) for (let i = 0; i < o.count; i++) pool.push(o.value); });
    return pool.length ? pool[Math.floor(rand() * pool.length)] : 0;
}
function skeletonGuess(p, target, guesses) {
    const tcs = targetableHandCards(target);
    log(`💀 ${p.name} 的【骷髏】猜測【${target.name}】的手牌數值是 ${guesses.join('、')}。`, 'skeleton');
    const hit = tcs.find(c => guesses.includes(c.v));
    if (hit) {
        log(`✅ 猜測成功！${p.name} 將【${target.name}】的【${hit.n}】搶到了自己面前。`, 'skeleton');
        p.front.push(target.hand.splice(target.hand.indexOf(hit), 1)[0]);
        const drawn = forceDraw(target, false);
        if (drawn) { target.hand.push(drawn); log(`➔ ${target.name} 被猜中手牌，從牌庫抽了 1 張牌補回手牌。`, 'skeleton'); }
    } else log(`❌ 猜測失敗！【${target.name}】的手牌沒有 ${guesses.join(' 或 ')}。`, 'skeleton');
}
function hellLordGuess(p, target, guessVal) {
    const tc = targetableHandCards(target)[0];
    log(`😈 ${p.name} 的【地獄領主】猜測【${target.name}】的手牌是 ${guessVal}。`, 'skeleton');
    if (!tc || tc.v !== guessVal) { log(`❌ 猜測失敗！【${target.name}】的手牌不是 ${guessVal}。`, 'skeleton'); return false; }
    log(`✅ 猜測成功！${p.name} 將【${target.name}】的【${tc.n}】放到自己面前。`, 'skeleton');
    target.hand.splice(target.hand.indexOf(tc), 1); p.front.push(tc);
    const drawn = forceDraw(target, false);
    if (drawn) { target.hand.push(drawn); log(`➔ ${target.name} 被猜中手牌，從牌庫抽了 1 張牌補回手牌。`, 'skeleton'); }
    return true;
}
function finishHellLordGuesses(p, guesses, canWin) {
    const targets = getHellLordTargets(p);
    if (targets.length < 2) { log(`😈 ${p.name} 的【地獄領主】沒有兩位可猜測的玩家，效果無法完成。`, 'sys'); return; }
    const correct = guesses.reduce((n, g) => { const t = targets.find(x => x.id === g.targetId); return n + (t && hellLordGuess(p, t, g.value) ? 1 : 0); }, 0);
    if (canWin && correct === 2) { state.winCards = ['HELL_LORD']; } if (canWin && correct === 2) declareWinner(p, `${p.name} 打出【地獄領主】並成功猜中兩位玩家的手牌，獲得勝利！`);
    else if (!canWin && correct === 2) log('😈 兩次猜牌均成功；小丑複製的【地獄領主】效果不會觸發其勝利條件。', 'sys');
}
// 裂口女：猜兩位玩家手牌；兩次都猜中即勝（小丑複製不算）。猜中的牌可選擇放到自己面前（被猜中者抽牌補回）。回傳 true＝已開 prompt
function placeGuessedCard(p, target, uid) {
    const tc = target.hand.find(c => c.uid === uid);
    if (!tc) return;
    target.hand.splice(target.hand.indexOf(tc), 1); p.front.push(tc);
    log(`✅ ${p.name} 將【${target.name}】的【${tc.n}】放到自己面前。`, 'skeleton');
    const drawn = forceDraw(target, false);
    if (drawn) { target.hand.push(drawn); log(`➔ ${target.name} 被猜中手牌，從牌庫抽了 1 張牌補回手牌。`, 'skeleton'); }
}
function finishKuchisakeGuesses(p, guesses, canWin) {
    const targets = getHellLordTargets(p);
    if (targets.length < 2) { log(`👄 ${p.name} 的【裂口女】沒有兩位可猜測的玩家，效果無法完成。`, 'sys'); return false; }
    const hits = [];
    guesses.forEach(g => {
        const t = targets.find(x => x.id === g.targetId); if (!t) return;
        const tc = targetableHandCards(t)[0];
        log(`👄 ${p.name} 的【裂口女】猜測【${t.name}】的手牌是 ${g.value}。`, 'skeleton');
        if (!tc || tc.v !== g.value) { log(`❌ 猜測失敗！【${t.name}】的手牌不是 ${g.value}。`, 'skeleton'); return; }
        log(`✅ 猜測成功！【${t.name}】的手牌是【${tc.n}】。`, 'skeleton');
        hits.push({ targetId: t.id, card: tc });
    });
    if (hits.length === 2 && canWin) { state.winCards = ['KUCHISAKE']; declareWinner(p, `${p.name} 打出【裂口女】並成功猜中兩位玩家的手牌，獲得勝利！`); return false; }
    if (hits.length === 2) log('👄 兩次猜牌均成功；小丑複製的【裂口女】效果不會觸發其勝利條件。', 'sys');
    if (hits.length === 0) return false;
    if (p.isAI) { hits.forEach(h => placeGuessedCard(p, state.players[h.targetId], h.card.uid)); return false; }
    return openPrompt({ type: 'kuchisakePlace', playerId: p.id, hits: hits.map(h => ({ targetId: h.targetId, card: { ...h.card } })) });
}
function minotaurSwap(p, target) {
    const mine = targetableHandCards(p)[0], theirs = targetableHandCards(target)[0];
    p.hand[p.hand.indexOf(mine)] = theirs; target.hand[target.hand.indexOf(theirs)] = mine;
    log(`🔄 ${p.name} 與【${target.name}】交換手牌！交換了 ${mine.n} 與 ${theirs.n}。`, 'effect');
}
// 小丑：選一張同色牌，複製其效果（uid 沿用小丑，使「排除自己」之類規則與原版一致）
function jokerEffect(p, joker) {
    const targets = getJokerEffectTargets(joker);
    if (targets.length === 0) { log(`🃏 ${p.name} 的【${joker.n}】沒有可發動的同色牌效果。`, 'sys'); return false; }
    if (!p.isAI) return openPrompt({ type: 'jokerPick', playerId: p.id, jokerUid: joker.uid, options: targets.map(t => ({ playerId: t.player.id, index: t.index })) });
    const attack = targets.filter(({ card }) => ['ZOMBIE', 'CTHULHU'].includes(card.id));
    return activateCopy(p, (attack[0] || targets[0]).card, joker);
}
function activateCopy(p, selectedCard, joker) {
    const card = { ...selectedCard, uid: joker.uid };
    log(`🃏【${joker.n}】發動了【${selectedCard.n}】的效果。`, 'effect');
    switch (card.id) {
        case 'PUMPKIN_KING': log('🎃【南瓜王】的勝利需要與【骷髏】或【無頭騎士】同時打出；小丑複製效果不能代替配對打出。', 'sys'); return false;
        case 'VAMPIRE': log('🧛【吸血鬼】沒有可在面前區發動的效果。', 'sys'); return false;
        case 'FRANKENSTEIN':
            if (!p.isAI) return openPrompt({ type: 'frankensteinCopy', playerId: p.id });
            state.extraTurn = true; state.skipFrankensteinOnce = true;
            log(`⚡ ${p.name} 複製【科學怪人】效果，獲得額外回合。`, 'target'); return false;
        default: { const fn = EFFECTS[card.id]; return fn ? !!fn(p, card, { copy: true, joker }) : false; }
    }
}
function resolveEffect(p, card) {
    if (state.gameOver) return false;
    log(`✨ 觸發【${card.n}】效果：`, 'effect');
    const fn = EFFECTS[card.id];
    if (fn) return !!fn(p, card);
    if (!NO_EFFECT.includes(card.id)) state.unported.push(card.id);
    return false;
}

// 玩家對 prompt 的回應。處理函式回傳 {error}＝答案不合法（prompt 保留）；{next:true}＝開了下一個 prompt；其餘＝效果完成。
const PROMPTS = {
    extremeDiscard(a, pr) {
        if (!pr.options.includes(a.index)) return { error: '選擇無效' };
        const pl = state.players[pr.playerId];
        const resume = { kind: 'extreme', src: { uid: pr.sourceUid, n: pr.sourceName }, mode: pr.mode, from: pr.nextIndex, only: pr.only };
        if (discardFront(pl, a.index, `${pl.name} 因【${pr.sourceName}】效果棄掉`, resume)) return { next: true };
        return extremeDiscard({ uid: pr.sourceUid, n: pr.sourceName }, pr.mode, pr.nextIndex, pr.only) ? { next: true } : {};
    },
    nineTailsProtect(a, pr, p) {
        const idx = p.front.findIndex(c => c.uid === pr.cardUid);
        if (a.use === true) {
            if (idx === -1) return { error: '目標牌已不在面前' };
            applyNineTailsProtect(p, p.front[idx]);
        } else {
            if (idx !== -1) {
                const gone = p.front.splice(idx, 1)[0];
                if (gone.id === 'PHOENIX') rebirthPhoenix(gone, p);
                else putToDiscard(gone, pr.text);
            } else log(`🦊 ${p.name} 選擇不抵消，但目標牌已不在面前。`, 'sys');
        }
        if (pr.resume && pr.resume.kind === 'extreme') {
            return extremeDiscard(pr.resume.src, pr.resume.mode, pr.resume.from, pr.resume.only) ? { next: true } : {};
        }
        return {};
    },
    alienSwap(a, pr, p) {
        const top = state.deck[state.deck.length - 1];
        if (!top || top.uid !== pr.topUid) return { error: '牌庫已變動' };
        if (a.skip || !pr.canSwap) { log(`👽 ${p.name} 決定不交換。`, 'sys'); return {}; }
        const idx = a.handIndex;
        if (!Number.isInteger(idx) || idx < 0 || idx >= p.hand.length) return { error: '請選擇要交換的手牌' };
        alienSwap(p, idx);
        return {};
    },
    discardPair(a, pr, p) {
        const ids = Array.isArray(a.targetIds) ? a.targetIds : [];
        if (ids.length !== 2 || new Set(ids).size !== 2 || !ids.every(id => pr.targets.includes(id))) return { error: '請選兩位不同的玩家' };
        const cn = pr.mode === 'blue' ? '藍色' : '紅色';
        const names = ids.map(id => state.players[id].name);
        log(`➔ ${p.name} 的【${pr.sourceName}】選擇了【${names.join('】、【')}】，各棄掉面前一張${cn}牌：`, 'target');
        return extremeDiscard({ uid: pr.sourceUid, n: pr.sourceName }, pr.mode, 0, ids.slice().sort((x, y) => x - y)) ? { next: true } : {};
    },
    compareTarget(a, pr, p) {
        if (!pr.targets.includes(a.targetId)) return { error: '目標無效' };
        const t = state.players[a.targetId];
        log(`🎯 ${p.name} 選擇了【${t.name}】進行比大小。`, 'target');
        executeCompare(p, t, { id: pr.cardId }); return {};
    },
    zombieTarget(a, pr, p) {
        if (!pr.targets.includes(a.targetId)) return { error: '目標無效' };
        const t = state.players[a.targetId], opts = getZombieDiscardOptions(t, p.id, pr.sourceUid);
        if (opts.length === 1) { return discardFront(t, opts[0].index, `${t.name} 因【喪屍】效果被迫棄掉面前的牌`) ? { next: true } : {}; }
        openPrompt({ type: 'zombieCard', playerId: p.id, targetId: t.id, sourceUid: pr.sourceUid, options: opts.map(o => o.index) });
        return { next: true };
    },
    zombieCard(a, pr, p) {
        const t = state.players[pr.targetId];
        if (!pr.options.includes(a.index) || t.immune || !getZombieDiscardOptions(t, p.id, pr.sourceUid).some(o => o.index === a.index)) return { error: '選擇無效' };
        return discardFront(t, a.index, `${t.name} 因【喪屍】效果被迫棄掉面前的牌`) ? { next: true } : {};
    },
    sandwormPick(a, pr, p) {
        const t = state.players[a.targetId];
        if (!t || !pr.targets.includes(t.id) || !t.front[a.index]) return { error: '選擇無效' };
        const stolen = t.front.splice(a.index, 1)[0]; p.front.push(stolen);
        log(`🃏 ${p.name} 的【沙蟲】從【${t.name}】面前奪取了【${stolen.n} (${stolen.v})】放入自己面前。`, 'joker');
        if (stolen.id === 'MINOTAUR') { openPrompt({ type: 'stolenMinotaur', playerId: p.id, cardUid: stolen.uid }); return { next: true }; }
        return {};
    },
    stolenMinotaur(a, pr, p) {
        if (typeof a.discard !== 'boolean') return { error: '請選擇是否棄掉牛頭人' };
        if (a.discard) {
            const i = p.front.findIndex(c => c.uid === pr.cardUid && c.id === 'MINOTAUR');
            if (i !== -1) { discardFront(p, i, `${p.name} 因【沙蟲】奪得【牛頭人】後選擇棄掉`); state.extraTurn = true; log(`🐂 ${p.name} 棄掉奪得的【牛頭人】，獲得額外回合。`, 'target'); }
        } else log(`🐂 ${p.name} 選擇保留奪得的【牛頭人】。`, 'sys');
        return {};
    },
    trollPick(a, pr, p) {
        const t = state.players[a.targetId];
        if (!t || t.id === p.id || !Number.isInteger(a.index) || !pr.options.some(o => o.playerId === t.id && o.index === a.index) || t.immune || !t.front[a.index]) return { error: '選擇無效' };
        const c = t.front[a.index];
        if (yamaProtects(t, c)) return { error: '該牌受閻王保護' };
        if (isImmovable(c)) return { error: '稻草人不能被移動' };
        const moved = t.front.splice(a.index, 1)[0]; p.front.push(moved); resetHold(moved, p.id);
        log(`👹 ${p.name} 的【巨魔】從【${t.name}】面前奪走【${moved.n} (${moved.v})】放到自己面前。`, 'effect');
        checkMonkeyWin(p); return {};
    },
    necroPick(a, pr, p) {
        const picked = state.discard[a.index];
        if (!picked) return { error: '選擇無效' };
        state.discard.splice(a.index, 1); p.front.push(picked);
        log(`🧙 ${p.name} 的【死靈法師】從棄牌堆復活了【${picked.n} (${picked.v})】放入自己面前。`, 'effect'); return {};
    },
    skeletonGuess(a, pr, p) {
        const gs = a.guesses;
        if (!pr.targets.includes(a.targetId) || !Array.isArray(gs) || gs.length !== 2 || !gs.every(v => Number.isInteger(v) && v >= 0 && v <= 13)) return { error: '請選擇目標並猜兩個 0 至 13 的整數' };
        skeletonGuess(p, state.players[a.targetId], gs); return {};
    },
    hellLord(a, pr, p) {
        const g = a.guesses;
        if (!Array.isArray(g) || g.length !== 2 || g[0].targetId === g[1].targetId ||
            !g.every(x => pr.targets.includes(x.targetId) && Number.isInteger(x.value) && x.value >= 0 && x.value <= 13)) return { error: '請選兩位不同玩家並猜 0 至 13 的整數' };
        if (pr.cardId === 'KUCHISAKE') return finishKuchisakeGuesses(p, g, pr.canWin) ? { next: true } : {};
        finishHellLordGuesses(p, g, pr.canWin); return {};
    },
    kuchisakePlace(a, pr, p) {
        const take = Array.isArray(a.take) ? a.take : [];
        const uids = pr.hits.map(h => h.card.uid);
        if (new Set(take).size !== take.length || !take.every(u => uids.includes(u))) return { error: '選擇無效' };
        pr.hits.forEach(h => { if (take.includes(h.card.uid)) placeGuessedCard(p, state.players[h.targetId], h.card.uid); });
        if (take.length === 0) log(`👄 ${p.name} 的【裂口女】決定不放置猜中的牌。`, 'sys');
        return {};
    },
    seaMonster(a, pr, p) {
        const top = state.deck[state.deck.length - 1];
        if (!Number.isInteger(a.handIndex) || a.handIndex < -1 || a.handIndex >= p.hand.length || !top || top.uid !== pr.topUid) return { error: '選擇無效' };
        if (a.handIndex >= 0) {
            const returned = p.hand[a.handIndex]; p.hand[a.handIndex] = state.deck.pop(); state.deck.push(returned);
        }
        log(`🌊 ${p.name} 發動【海怪】效果，查看了牌堆頂。`, 'effect');
        return {};
    },
    hachiPick(a, pr, p) {
        if (!Number.isInteger(a.index) || a.index < 0 || a.index >= state.reserves.length) return { error: '選擇無效' };
        hachiView(p, a.index); delete p._hachiIdx;
        openPrompt({ type: 'hachiSwap', playerId: p.id, index: a.index, uid: state.reserves[a.index].uid });
        return { next: true };
    },
    hachiSwap(a, pr, p) {
        const res = state.reserves[pr.index];
        if (!res || res.uid !== pr.uid || !Number.isInteger(a.handIndex) || a.handIndex < -1 || a.handIndex >= p.hand.length) return { error: '選擇無效' };
        if (a.handIndex >= 0) hachiSwap(p, pr.index, a.handIndex); else log(`👘 ${p.name} 決定不交換。`, 'sys');
        log(`➔ ${p.name} 獲得額外回合！`, 'target'); state.extraTurn = true; return {};
    },
    hellLordEnd(a, pr, p) {
        if (a.skip === true) { log(`😈 ${p.name} 的【地獄領主】決定不棄牌。`, 'sys'); return {}; }
        const t = state.players[a.targetId];
        if (!t || !pr.options.some(o => o.playerId === t.id && o.index === a.index) || t.immune || !t.front[a.index] || yamaProtects(t, t.front[a.index]) || isUndiscardable(t.front[a.index])) return { error: '選擇無效' };
        log(`😈 ${p.name} 的【地獄領主】選擇棄掉【${t.name}】面前的【${t.front[a.index].n}】。`, 'effect');
        return discardFront(t, a.index, `${t.name} 因【地獄領主】效果被棄掉面前的牌`) ? { next: true } : {};
    },
    slipEnd(a, pr, p) {
        if (a.skip === true) { log(`💨 ${p.name} 的【滑飄】決定不移動。`, 'sys'); return {}; }
        const t = state.players[a.targetId], d = state.players[a.destId];
        if (!t || !d || d.id === p.id || d.id === t.id || t.immune || !pr.options.some(o => o.playerId === t.id && o.index === a.index) || !t.front[a.index] || yamaProtects(t, t.front[a.index]) || isImmovable(t.front[a.index])) return { error: '選擇無效' };
        const moved = t.front.splice(a.index, 1)[0]; d.front.push(moved); resetHold(moved, d.id);
        log(`💨 ${p.name} 的【滑飄】將【${t.name}】面前的【${moved.n}】移到【${d.name}】面前。`, 'effect'); return {};
    },
    sandwormSwap(a, pr, p) {
        if (a.skip === true) { log(`🚫 ${p.name} 決定不交換手牌。`, 'sys'); return {}; }
        const t = state.players[a.targetId];
        if (!t || !pr.targets.includes(t.id) || t.immune) return { error: '目標無效' };
        const theirs = targetableHandCards(t).find(c => c.uid === a.cardUid);
        const own = targetableHandCards(p);
        const mine = own.length === 1 ? own[0] : own.find(c => c.uid === a.ownUid);
        if (!theirs || !mine) return { error: '選擇無效' };
        swapHandCards(p, mine, t, theirs); return {};
    },
    yakshaOrder(a, pr, p) {
        const order = a.order;
        if (!Array.isArray(order) || order.length !== pr.uids.length || new Set(order).size !== order.length || !order.every(u => pr.uids.includes(u))) return { error: '排序無效' };
        const n = pr.uids.length;
        if (!topCards(n).every(c => pr.uids.includes(c.uid))) return { error: '牌庫已變動' };
        const byUid = {}; topCards(n).forEach(c => { byUid[c.uid] = c; });
        state.deck.splice(state.deck.length - n, n);
        putBackTop(order.map(u => byUid[u]));
        log(`👹 ${p.name} 重新排列了牌庫頂的 ${n} 張牌。`, 'sys'); return {};
    },
    queenPick(a, pr, p) {
        const d = a.discard;
        if (!Array.isArray(d) || !d.every(u => pr.uids.includes(u)) || new Set(d).size !== d.length) return { error: '選擇無效' };
        if (!topCards(pr.uids.length).every(c => pr.uids.includes(c.uid))) return { error: '牌庫已變動' };
        queenResolve(p, pr.uids.length, d); return {};
    },
    chimeraTarget(a, pr, p) {
        if (!pr.targets.includes(a.targetId)) return { error: '目標無效' };
        const t = state.players[a.targetId];
        const nm = pr.cardName || '克蘇魯';
        log(`${nm === '克蘇魯' ? '🐙' : '🐍'} ${p.name} 的【${nm}】選擇了【${t.name}】。`, 'chimera'); executeChimeraEffect(t, nm); return {};
    },
    succubusTarget(a, pr, p) {
        if (!pr.targets.includes(a.targetId)) return { error: '目標無效' };
        p.bindTo = a.targetId === p.id ? null : a.targetId; // 選自己＝不綁定
        log(`💖 ${p.name} 的【魅魔】秘密選擇了一位玩家（只有魅魔使用者知道）。`, 'succubus'); return {};
    },
    minotaurTarget(a, pr, p) {
        const t = state.players[a.targetId];
        if (!pr.targets.includes(a.targetId) || t.hand.length === 0) return { error: '目標無效' };
        log(`🐂 ${p.name} 查看了【${t.name}】的手牌。`, 'target'); // 不點明是否為小丑
        openPrompt({ type: 'minotaurSwap', playerId: p.id, targetId: t.id, canSwap: targetableHandCards(p).length > 0 && targetableHandCards(t).length > 0 });
        return { next: true };
    },
    minotaurSwap(a, pr, p) {
        if (typeof a.swap !== 'boolean') return { error: '請選擇是否交換' };
        const t = state.players[pr.targetId];
        if (a.swap && pr.canSwap && targetableHandCards(p)[0] && targetableHandCards(t)[0]) minotaurSwap(p, t);
        else log(`🚫 ${p.name} 決定不與【${t.name}】交換手牌。`, 'sys');
        log(`➔ ${p.name} 獲得額外回合！`, 'target'); state.extraTurn = true; return {};
    },
    jokerPick(a, pr, p) {
        if (!pr.options.some(o => o.playerId === a.targetId && o.index === a.index)) return { error: '選擇無效' };
        const joker = p.front.find(c => c.uid === pr.jokerUid), copied = state.players[a.targetId].front[a.index];
        if (!joker || !copied || isJokerCard(copied) || !getJokerEffectTargets(joker).some(o => o.player.id === a.targetId && o.card.uid === copied.uid)) return { error: '選擇無效' };
        return activateCopy(p, copied, joker) ? { next: true } : {};
    },
    frankensteinCopy(a, pr, p) {
        if (typeof a.take !== 'boolean') return { error: '請選擇是否發動' };
        state.extraTurn = a.take; state.skipFrankensteinOnce = a.take; return {};
    },
    headlessSteal(a, pr, p) {
        const opt = (pr.options || [])[a.optionIndex];
        if (!opt) return { error: '選擇無效' };
        let taken;
        if (opt.where === 'discard') {
            if (!state.discard[opt.index] || state.discard[opt.index].id !== 'PUMPKIN_KING') return { error: '棄牌區已無南瓜王' };
            taken = state.discard.splice(opt.index, 1)[0];
            log(`💀 ${p.name} 的【無頭騎士】從棄牌區取回【南瓜王】放到自己面前。`, 'effect');
        } else {
            const t = state.players[opt.playerId];
            if (!t || !t.front[opt.index] || t.front[opt.index].id !== 'PUMPKIN_KING') return { error: '目標面前已無南瓜王' };
            if (yamaProtects(t, t.front[opt.index])) return { error: '該牌受閻王保護' };
            taken = t.front.splice(opt.index, 1)[0];
            log(`💀 ${p.name} 的【無頭騎士】從【${t.name}】面前奪走【南瓜王】放到自己面前。`, 'effect');
        }
        p.front.push(taken);
        return {};
    },
    deathSwap(a, pr, p) {
        if (!Number.isInteger(a.discardIndex) || !Number.isInteger(a.handIndex)) return { error: '請選擇棄牌與手牌' };
        if (!state.discard[a.discardIndex] || !p.hand[a.handIndex]) return { error: '選擇無效' };
        const fromD = state.discard.splice(a.discardIndex, 1)[0];
        const fromH = p.hand.splice(a.handIndex, 1)[0];
        p.hand.push(fromD);
        state.discard.push(fromH);
        log(`${pr.srcName === '花子' ? '🚽' : '☠️'} ${p.name} 的【${pr.srcName || '閻王'}】用棄牌【${fromD.n}】換走手牌【${fromH.n}】。`, 'effect');
        return {};
    },
    slipSettle(a, pr, p) {
        if (a.skip === true) { log(`💨 ${p.name} 的【滑飄】放棄了移牌。`, 'sys'); runSlipThenSettle(); return {}; }
        const t = state.players[a.targetId];
        if (!t || t.id === p.id || !Number.isInteger(a.index) || !p.front[a.index]) return { error: '選擇無效' };
        if (isImmovable(p.front[a.index])) return { error: '稻草人不能被移動' };
        const moved = p.front.splice(a.index, 1)[0];
        t.front.push(moved);
        log(`💨 ${p.name} 的【滑飄】將【${moved.n}】移到【${t.name}】面前。`, 'sys');
        runSlipThenSettle(); return {};
    }
};
function answerPrompt(a) {
    const pr = state.prompt, p = state.players[pr.playerId];
    if (pr.type === 'frankenstein') {
        if (typeof a.discard !== 'boolean') return err('請選擇是否棄掉科學怪人');
        state.prompt = null;
        if (a.discard) {
            const i = p.front.findIndex(c => c.id === 'FRANKENSTEIN');
            if (i !== -1) { putToDiscard(p.front.splice(i, 1)[0], `${p.name} 棄掉面前的【科學怪人】`); state.extraTurn = true; }
        }
        finishTurn(); return ok();
    }
    const h = PROMPTS[pr.type];
    if (!h) return err('未知的 prompt');
    state.prompt = null;
    const r = h(a, pr, p) || {};
    if (r.error) { state.prompt = pr; return err(r.error); }
    if (!r.next) endTurn();
    return ok();
}

// ---------- 叫糊提示（邏輯取自 index_1.html 的 updateUI，改為純資料輸出）----------
// 回傳：tenpai＝正在等的牌名；contrib＝面前區對叫糊有貢獻的牌 uid；cards＝每張手牌的 {canWin, enables, after}
function tenpaiView(s, p) {
    state = s;
    const tenpai = getTenpaiInfo(p);
    return { tenpai, contrib: Array.from(getContributingFrontUids(p.front, tenpai)) };
}
function handHints(s, p) {
    state = s;
    const view = tenpaiView(s, p), tenpai = view.tenpai, cur = new Set(tenpai);
    const holdsPK = p.hand.some(c => c.id === 'PUMPKIN_KING');
    const hasPair = holdsPK && p.hand.some(c => c.id === 'SKELETON' || c.id === 'HEADLESS');
    const pairIds = ['PUMPKIN_KING', 'SKELETON', 'HEADLESS'];
    view.cards = p.hand.map(card => {
        const canPlayPK = !holdsPK || pairIds.includes(card.id);
        const pairedWin = hasPair && pairIds.includes(card.id) && state.discard.some(d => d.id === 'PUMPKIN');
        const canWin = canPlayPK && (checkVictoryCondition(p, card) || pairedWin);
        let after = [], enables = false;
        if (!canWin && canPlayPK) {
            const full = getTenpaiAfterPlaying(p, card);
            // 只列「額外」叫糊：原本已在叫的牌不重複顯示（例：已叫喪屍 → 不列喪屍）
            after = full.filter(n => !cur.has(n));
            enables = after.length > 0;
        }
        return { uid: card.uid, canWin, enables, after: enables ? after : [] };
    });
    return view;
}
// 模擬把 card 放到玩家面前後，是否會出現「原本沒有的」叫糊（供效果選牌綠框）
function tenpaiIfAddFront(s, p, card) {
    state = s;
    const before = new Set(getTenpaiInfo(p));
    p.front.push(card);
    try {
        return getTenpaiInfo(p).filter(n => !before.has(n));
    } finally {
        p.front.pop();
    }
}

// ---------- 簡易 AI（沿用原版 aiTurn 的決策骨架；進階策略待移植）----------

// ===== AI 強化：比大小勝率評估、小丑優先、手牌去向對對手的增益／減益 =====
// 對 p 而言尚未公開的怪物牌點數分佈（排除小丑）
function aiUnseenValues(p) {
    return unplayedCards(state, p).filter(o => o.value > 0).map(o => ({ value: o.value, weight: o.count }));
}
// 對手手牌點數分佈：全明牌模式直接看牌；暗牌模式用未公開牌估計
function aiOppDist(p, opp) {
    if (!isDark()) { const c = targetableHandCards(opp)[0]; return c ? [{ value: c.v || 0, weight: 1 }] : []; }
    return aiUnseenValues(p);
}
function aiCompareOutlook(myVal, p, opp, cardId) {
    let win = 0, lose = 0, tot = 0;
    aiOppDist(p, opp).forEach(({ value, weight }) => {
        tot += weight;
        const big = COMPARE_LARGE(cardId);
        const iWin = big ? myVal > value : myVal < value;
        const iLose = big ? myVal < value : myVal > value;
        if (iWin) win += weight; else if (iLose) lose += weight;
    });
    return tot ? { win: win / tot, lose: lose / tot } : { win: 0, lose: 0 };
}
// 比大小效果觸發時（打出的牌已離手）：選勝率減敗率最高的目標，同分再看戰略
function aiPickCompareTarget(p, targets, card) {
    const mine = targetableHandCards(p)[0];
    if (!mine) return getAIStrategicTarget(p, targets);
    const scored = targets.map(t => { const o = aiCompareOutlook(mine.v || 0, p, t, card.id); return { t, s: o.win - o.lose }; });
    const best = Math.max(...scored.map(x => x.s));
    return getAIStrategicTarget(p, scored.filter(x => x.s === best).map(x => x.t));
}
// 打出巨魔／木乃伊／幽靈「之前」評估：剩餘手牌對最佳目標的勝率減敗率（-1～1）；無法比則 null
function aiCompareScore(p, played) {
    const mine = p.hand.filter(c => !isJokerCard(c) && c.uid !== played.uid)[0];
    const targets = state.players.filter(x => x.id !== p.id && targetableHandCards(x).length > 0 && !x.immune);
    if (!mine || targets.length === 0) return null;
    return Math.max(...targets.map(t => { const o = aiCompareOutlook(mine.v || 0, p, t, played.id); return o.win - o.lose; }));
}
// 正值＝打出此牌對對手較有利；負值＝對對手不利
function aiOppBenefit(p, card) {
    const opps = state.players.filter(o => o.id !== p.id && !o.immune);
    const edge = (pl, mode) => { const vs = pl.front.map(c => c.v || 0); return vs.length ? (mode === 'max' ? Math.max(...vs) : Math.min(...vs)) : 0; };
    switch (card.id) {
        case 'SPIDER': case 'TREANT': {
            const mode = card.id === 'TREANT' ? 'min' : 'max';
            return edge(p, mode) - opps.reduce((sum, o) => sum + edge(o, mode), 0); // 自己的損失＝對手的利益
        }
        case 'WITCH': // 全員補牌：已叫糊的對手可能更接近勝利
            return opps.filter(o => getTenpaiInfo(o).length > 0).length * 6;
        default: return 0;
    }
}
// 魅魔綁定：選「最可能勝利」的對手（叫糊多、面前區強、手握狼人且月亮未出）
function aiSuccubusTarget(p, targets) {
    let best = targets[0], bs = -Infinity;
    targets.forEach(t => {
        let sc = getTenpaiInfo(t).length * 30 + t.front.length * 3 + t.front.reduce((a, c) => a + (c.v || 0), 0) * 0.15 + rand();
        if (t.id === p.id) sc += 12; // 選自己＝不綁定、自己照常爭勝：自己叫糊或面前強時比押別人更划算
        if (t.hand.some(c => c.id === 'WEREWOLF') && aiMoonPending()) sc += 25;
        if (t.hand.some(deckEndWinCard)) sc += 8;
        if (sc > bs) { bs = sc; best = t; }
    });
    return best;
}
function aiPlayScore(p, c) {
    if (checkVictoryCondition(p, c)) return p.bindTo != null ? -500 : 1000; // 已綁定魅魔：自己勝利無效，避免打出

    const tw = p.bindTo != null ? -5 : 20; // 已綁定魅魔：自己叫糊沒有好處，反而增加誤勝風險
    let s = (getTenpaiAfterPlaying(p, c).length - getTenpaiInfo(p).length) * tw + (c.v || 0) * 0.3;
    if (p.bindTo != null && ((c.id === 'WEREWOLF' && aiMoonPending()) || deckEndWinCard(c))) s += 40;
    if (p.bindTo == null && c.id === 'HANAKO') s -= 12; // 手持花子有機會牌庫抽完獲勝，盡量不要為了換牌而打出
    if (isHold3(c)) s += p.bindTo != null ? -60 : 35; // 新機制：13 號牌放到面前才會累積輪數／生效；已綁定魅魔則自己勝利無效，避免 // 已綁定：盡快脫手會讓自己「手握即勝」的牌
    if (c.id === 'MUMMY' || c.id === 'GHOST' || (c.id === 'TROLL' && !isNew('TROLL'))) { const cs = aiCompareScore(p, c); s += cs === null ? -4 : cs * 15; }
    return s - aiOppBenefit(p, c);
}
// ---- AI：防範小丑組合 ----
// 其他玩家面前有一種小丑，而另一種小丑還沒出現（不在棄牌堆、不在任何人面前）＝對方可能湊成小丑勝利
const AI_BLOCK_P = 0.6;   // 發現威脅時，AI 出手阻止的機率
function aiJokerThreats(p) {
    const inFront = id => state.players.some(pl => pl.front.some(c => c.id === id));
    const inDisc = id => state.discard.some(c => c.id === id);
    const res = [];
    state.players.forEach(o => {
        if (o.id === p.id || p.bindTo === o.id) return; // 已綁定魅魔：不阻止被綁定者
        o.front.forEach((c, index) => {
            if (!isJokerCard(c)) return;
            const need = c.id === 'RED_JOKER' ? 'BLUE_JOKER' : 'RED_JOKER';
            if (inFront(need) || inDisc(need)) return;
            res.push({ holder: o, index, card: c, need });
        });
    });
    return res;
}
// 月亮牌還沒出現（不在棄牌堆、仍在牌庫）
function aiMoonPending() { return !state.discard.some(c => c.id === 'MOON') && state.deck.some(c => c.id === 'MOON'); }
// 南瓜已出現，但南瓜王還沒打出（不在棄牌堆、不在任何人面前）
function aiPumpkinComboPending() {
    return state.discard.some(c => c.id === 'PUMPKIN') && !state.discard.some(c => c.id === 'PUMPKIN_KING') &&
        !state.players.some(pl => pl.front.some(c => c.id === 'PUMPKIN_KING'));
}
// AI 這回合傾向保留的牌（「一定程度」：有機率仍照常打出）
function aiHoldIds(p) {
    const hold = new Set();
    const has = id => p.hand.some(c => c.id === id);
    if (p.bindTo == null && has('WEREWOLF') && aiMoonPending()) {   // 狼人：手握到月亮出現即勝利；越接近最後 1/3 越傾向保留
        const deep = state.deck.length <= Math.ceil(state.initialDeckSize / 3);
        if (rand() < (deep ? 0.9 : 0.65)) hold.add('WEREWOLF');
    }
    if (p.bindTo == null && !has('PUMPKIN_KING') && aiPumpkinComboPending() && rand() < 0.85) { hold.add('SKELETON'); hold.add('HEADLESS'); }
    // 對手面前有小丑：手上若握有他需要的另一種小丑，傾向留著不打（阻止他湊齊）
    aiJokerThreats(p).forEach(t => { if (has(t.need) && rand() < 0.8) hold.add(t.need); });
    return hold;
}
function aiBestPlayIndex(p, hold) {
    let best = 0, bs = -Infinity;
    p.hand.forEach((c, i) => {
        let sc = aiPlayScore(p, c) + rand() * 0.5;
        if (hold && hold.has(c.id)) sc -= (c.id === 'WEREWOLF' ? 60 : 45);
        if (sc > bs) { bs = sc; best = i; }
    });
    return best;
}
// 面前區有一種小丑時，需要的是另一種小丑（尚未出現在任何人面前）
function aiWantedJoker(p) {
    const inFront = id => state.players.some(pl => pl.front.some(c => c.id === id));
    if (p.front.some(c => c.id === 'BLUE_JOKER') && !inFront('RED_JOKER')) return 'RED_JOKER';
    if (p.front.some(c => c.id === 'RED_JOKER') && !inFront('BLUE_JOKER')) return 'BLUE_JOKER';
    return null;
}
// 拿一還一要放回暗牌區的牌：留住對自己有用的，並避免把能讓對手勝出／叫糊的牌放進暗牌區
function aiReturnIndex(p) {
    const want = aiWantedJoker(p), opps = state.players.filter(o => o.id !== p.id);
    const blockNeeds = new Set(rand() < 0.85 ? aiJokerThreats(p).map(t => t.need) : []); // 握著對手需要的小丑就不放回暗牌
    let best = -1, bs = Infinity;
    p.hand.forEach((c, i) => {
        if (c.id === 'PUMPKIN_KING') return;
        let keep = (getTenpaiAfterPlaying(p, c).length - getTenpaiInfo(p).length) * (p.bindTo != null ? -5 : 20) + (c.v || 0) * 0.3;
        if (p.bindTo != null && ((c.id === 'WEREWOLF' && aiMoonPending()) || deckEndWinCard(c))) keep -= 300;
        if (p.bindTo == null && c.id === 'HANAKO') keep += 40; // 已綁定：不留會讓自己誤勝的牌
        if (p.bindTo == null && checkVictoryCondition(p, c)) keep += 1000;
        if (p.bindTo == null && aiMoonPending() && c.id === 'WEREWOLF') keep += 300;      // 月亮還沒出現：不把狼人放回暗牌
        if (p.bindTo == null && aiPumpkinComboPending() && (c.id === 'SKELETON' || c.id === 'HEADLESS')) keep += 150;
        if (want && c.id === want) keep += 500;
        if (blockNeeds.has(c.id)) keep += 400;
        let risk = 0;
        opps.forEach(o => {
            if (checkVictoryCondition(o, c)) risk += 200;
            risk += Math.max(0, getTenpaiAfterPlaying(o, c).length - getTenpaiInfo(o).length) * 10;
        });
        const sc = keep + risk + rand() * 0.5;
        if (sc < bs) { bs = sc; best = i; }
    });
    return best === -1 ? 0 : best;
}
function aiStep(s) {
    state = s;
    if (s.gameOver) return err('遊戲已結束');
    if (s.prompt) {
        const pr = s.prompt;
        if (pr.type === 'frankenstein') return act(s, pr.playerId, { type: 'answer', discard: rand() > 0.5 });
        return err('AI 不會回應此 prompt');
    }
    const p = cur(), pid = p.id;
    const hasPK = p.hand.some(c => c.id === 'PUMPKIN_KING');
    if (s.phase === 'RETURN') {
        return act(s, pid, { type: 'return', handIndex: aiReturnIndex(p) });
    }
    if (s.phase === 'DRAW') {
        const slots = s.centerCards.map((c, i) => c ? i : -1).filter(i => i !== -1);
        if (p.hand.length === 1 && !hasPK && slots.length > 0) {
            let slot = -1;
            if (p.bindTo == null && getTenpaiInfo(p).includes('吸血鬼')) { // 叫糊吸血鬼：一定優先拿暗牌，試圖抽出吸血鬼（已知的就直接拿，否則在沒被排除的位置中試）
                const known = i => p.knownCenter[i] === s.centerCards[i].uid;
                const hit = slots.find(i => known(i) && s.centerCards[i].id === 'VAMPIRE');
                const cand = slots.filter(i => !(known(i) && s.centerCards[i].id !== 'VAMPIRE'));
                slot = hit !== undefined ? hit : (cand.length ? cand[Math.floor(rand() * cand.length)] : -1);
                if (slot !== -1) return act(s, pid, { type: 'take', slot });
            }
            const want = aiWantedJoker(p);
            if (want && !p.hand.some(c => c.id === want)) { // 面前有小丑：優先拿暗牌的另一種小丑
                const known = slots.filter(i => p.knownCenter[i] === s.centerCards[i].uid);
                const hit = known.find(i => s.centerCards[i].id === want);
                if (hit !== undefined) slot = hit;
                else { const unk = slots.filter(i => !known.includes(i)); if (unk.length && rand() < 0.7) slot = unk[Math.floor(rand() * unk.length)]; }
            }
            if (slot === -1) { // 對手面前有小丑：一定機率搶先拿暗牌，阻止他拿到另一種小丑
                const th = aiJokerThreats(p).filter(t => !p.hand.some(c => c.id === t.need));
                if (th.length > 0 && rand() < AI_BLOCK_P) {
                    const needs = new Set(th.map(t => t.need));
                    const known = i => p.knownCenter[i] === s.centerCards[i].uid;
                    const hit = slots.find(i => known(i) && needs.has(s.centerCards[i].id));
                    if (hit !== undefined) slot = hit;
                    else { const unk = slots.filter(i => !known(i)); if (unk.length) slot = unk[Math.floor(rand() * unk.length)]; }
                }
            }
            if (slot === -1 && rand() < 0.25) slot = slots[Math.floor(rand() * slots.length)];
            if (slot !== -1) return act(s, pid, { type: 'take', slot });
        }
        if (p.hand.length < 2 && (s.deck.length > 0 || (s.reserveDrawOk && s.reserves.length > 0))) return act(s, pid, { type: 'draw' });
    }
    if (p.hand.length === 0) { endTurn(); return ok(); }
    if (hasPK) {
        const pkIdx = p.hand.findIndex(c => c.id === 'PUMPKIN_KING');
        const sk = p.hand.findIndex(c => c.id === 'SKELETON'), hl = p.hand.findIndex(c => c.id === 'HEADLESS');
        const comp = sk >= 0 ? sk : hl;
        const boundNoWin = p.bindTo != null && s.discard.some(c => c.id === 'PUMPKIN'); // 已綁定魅魔：配對打出會變成無人勝利
        if (comp >= 0 && !boundNoWin && (s.discard.some(c => c.id === 'PUMPKIN') || rand() < 0.7))
            return act(s, pid, { type: 'play', handIndex: pkIdx, companionIndex: comp });
        return act(s, pid, { type: 'play', handIndex: pkIdx });
    }
    const win = p.bindTo != null ? -1 : p.hand.findIndex(c => checkVictoryCondition(p, c));
    const hold = aiHoldIds(p);
    const attack = getAIAttackCardIndex(p, hold);
    return act(s, pid, { type: 'play', handIndex: win !== -1 ? win : (attack !== -1 ? attack : aiBestPlayIndex(p, hold)) });
}

// 開始下一小局：沿用上一局的玩家、勝場與模式（比賽已結束則不可）
function nextRound(s) {
    if (s.match.finished) return null;
    return newGame(s.players.map(p => ({ name: p.name, isAI: p.isAI, uid: p.uid })), { match: s.match });
}
const holdProgress = c => (isHold3(c) ? (c.turns || 0) + '/4' : null);
const api = { suitNeed, holdProgress, CARD_DEFS, CARD_GUIDE, SUITS, SUIT_SYMBOLS, SPECIALS, newGame, nextRound, act, aiStep, setSeed, tenpaiView, handHints,
  unplayedCards, tenpaiIfAddFront,
  getGuessTargets: (s, p) => { state = s; return getGuessTargets(p); },
  getTenpaiInfo: (s, p) => { state = s; return getTenpaiInfo(p); },
  checkVictoryCondition: (s, p, c) => { state = s; return checkVictoryCondition(p, c); } };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ChaosEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
