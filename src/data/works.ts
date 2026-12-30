// 加一个新点子 = 往这个数组里加一项。id 用英文小写，会作为 GA 事件的 concept_id。
export type Link = { label: string; href: string };
export type Concept = {
  id: string;
  title: string;
  hook: string;
  image?: string;
  type: string;
  by?: string;
  note?: string;
  desc?: string;
  tags?: string[];
  links?: Link[];
};

const play = (path: string): Link[] => [{ label: '去玩', href: path }];
const watch = (href: string): Link[] => [{ label: '去看', href }];

// 已经上线的
export const LIVE: Concept[] = [
  {
    id: 'xiushiguan', type: '古风短片 · 连载', image: '/images/concepts/xiushiguan.jpg',
    title: '修史馆系列',
    hook: '同一个执笔人，穿进一个又一个朝代：纸上秦、胤禛、南唐、三国，还有太子之争。',
    links: [
      { label: '看连载', href: 'https://www.lofter.com/front/blog/collection/share?collectionId=29822983' },
      { label: '看短片', href: 'https://www.youtube.com/@katharineruoxi/shorts' },
    ],
  },
  { id: 'hello_emily', type: '短剧', image: '/images/concepts/hello_emily.jpg', title: 'Hello Emily', hook: 'H1B 续签前夜，她把公司救了回来。', links: watch('https://www.youtube.com/shorts/bhOpL2qs_ng') },
  { id: 'dahunye', type: '乙游', image: '/games/dahunye/cg1-jiejian.jpg', title: '大婚之夜', hook: '他问你怕不怕。你的每个选择，他都记得。', links: play('/games/dahunye/') },
  { id: 'eighteen', type: '故事', image: '/images/concepts/eighteen.jpg', title: '十八岁那年，我生命的一束光', hook: '八年后在纽约，她好像又看见了他。' },
  { id: 'coffee_city', by: 'Sheng', note: '英文界面，需登录', type: '经营', image: '/images/concepts/coffee_city.jpg', title: 'Coffee City', hook: '和柴犬店员一起把咖啡馆开大。', links: play('https://family-claude.taile17815.ts.net/coffee-city/') },
  { id: 'tilematch', type: '消消乐', image: '/images/concepts/tilematch.jpg', title: '叠叠牌', hook: '三张一样就消掉，别让槽满了。', links: play('/games/tilematch/') },
  { id: 'anqiu', by: '冬涤昔誓', type: '料理 · 守城', image: '/images/concepts/anqiu.jpg', title: '风起安丘', hook: '端起铁锅，守住安丘城。', links: play('/games/anqiu/') },
  { id: 'guapai', type: '占卜', image: '/images/concepts/guapai.jpg', title: '六十四卦牌', hook: '心里想一件事，抽一张。', links: play('/games/guapai/') },
  { id: 'chuxin', type: '互动剧情', image: '/images/concepts/chuxin.jpg', title: '初心', hook: '12 个回合，找到你真正想走的路。', links: play('/games/chuxin/') },
  { id: 'mihoyo', type: '策略 · 模拟', image: '/images/concepts/mihoyo.jpg', title: '收购米哈游', hook: '你是基金掌舵人，目标：拿下它。', links: play('/games/mihoyo/') },
  { id: 'immortality', type: '策略 · 模拟', image: '/images/concepts/immortality.jpg', title: '永生之战', hook: '活到 100 岁，就能等到永生。', links: play('/games/immortality/') },
  { id: 'watermelon', type: '休闲动作', image: '/images/concepts/watermelon.jpg', title: '切西瓜大师', hook: '切得爽，也得看着你的血糖。', links: play('/games/watermelon/') },
];

export const CONCEPTS: Concept[] = [
  {
    id: 'yeyin', type: '竞速',
    image: '/images/concepts/yeyin.jpg',
    title: '《车神》（暂名）',
    hook: '他赢过所有人，却不肯说那一场是怎么赢的。',
    desc: '一辆官方从没发售过的枪灰银跑车，一个开车不压线的人。过弯靠你的手，直道上，你可以把方向盘交给自动驾驶，它会学你开的那一圈。',
    tags: ['手动漂移', '自动驾驶会学你开的那一圈', '轻剧情'],
  },
  {
    id: 'chef', type: '料理 · 养成',
    image: '/images/concepts/chef.jpg',
    title: '《厨神》',
    hook: '菜系可以学，他的口味要一口一口试。',
    desc: '你想成为最好的厨师。学菜系，记住他的口味，把每一道菜都做给他。可以在游戏里做，也可以打开摄像头，真刀真火做一次。',
    tags: ['菜系与口味', '摄像头真做菜', '双人口味联机'],
  },
  {
    id: 'siannian', type: '乙游',
    image: '/images/concepts/luze.jpg',
    title: '《思念，仅你可见》',
    hook: '朋友圈里，有一条他只给你看。',
    desc: '你是刚拿到融资的创始人，他是坐在桌子对面的投资人陆泽。钱、时间、见面的机会，样样都有价码；而他的朋友圈里，有一条只有你看得见。',
    tags: ['创业题材', '筹码博弈', '多角关系'],
  },
  { id: 'first_cup', type: '乙游', image: '/images/concepts/first_cup.jpg', title: '第一杯', hook: '你随口点的那杯，他记了很多年。' },
  { id: 'startup', type: '乙游', image: '/images/concepts/startup.jpg', title: '初创公司', hook: '四个人，四种喜欢你。想留下新的人，就得放下一个旧的。' },
  { id: 'wangbujian', type: '互动剧情', image: '/images/concepts/wangbujian.jpg', title: '王不见王', hook: '两位敌国君主，三十年不相见，只靠国书。' },
  { id: 'fusheng', type: '故事', image: '/images/concepts/fusheng.jpg', title: '浮生六记', hook: '两百年前，沈复和芸的寻常日子。' },
  { id: 'wuzitianshu', type: '乙游', image: '/images/concepts/wuzitianshu_duo.jpg', title: '无字天书', hook: '她的第一次出发，他的第 1995 次。', links: watch('https://www.youtube.com/shorts/Gq66lkC5dpw') },
  { id: 'qianzai', type: '乙女推理', image: '/images/concepts/qianzai.jpg', title: '千载不忘', hook: '身为女国君，这桩案子你得自己查。' },
  { id: 'immigration', type: '策略 · 模拟', image: '/images/concepts/immigration.jpg', title: '留学生大战移民局', hook: '抽签、补件、等通知，你能撑到第几关？' },
  { id: 'luanshi', type: '互动剧情', image: '/images/concepts/luanshi.jpg', title: '最后的乱世', hook: '战国末年，你是史书不会记的那个人。' },
  { id: 'isabella', type: '策略 · 模拟', image: '/images/concepts/isabella.jpg', title: '伊莎贝拉一世', hook: '下令的是你，审判的也是你。' },
  { id: 'dark_throne', type: '策略 · 模拟', image: '/images/concepts/dark_throne.jpg', title: '暗黑王座', hook: '要让帝国活下去，你愿意做到哪一步？' },
  { id: 'assassin', type: '互动剧情', image: '/images/concepts/assassin.jpg', title: '刺杀今上', hook: '你杀了皇帝。然后呢？' },
  { id: 'lan_intel', type: '经营', image: '/images/concepts/lan_intel.jpg', title: '兰小姐的情报网', hook: '消息价高者得。怎么赚钱，你得自己想明白。' },
  { id: 'godless', type: '故事', image: '/images/concepts/godless.jpg', title: '不属于神的地方', hook: '神管得到的地方，没有自由。' },
  { id: 'curse', type: '故事', image: '/images/concepts/curse.jpg', title: '神的诅咒', hook: '全能，不死，所以很无聊。' },
  { id: 'sun_saint', type: '故事', image: '/images/concepts/sun_saint.jpg', title: '太阳古国的圣女', hook: '他们拜的是她的神，却不知道她是谁。' },
  { id: 'washed_hands', type: '故事', image: '/images/concepts/washed_hands.jpg', title: '三次金盆洗手', hook: '一个人，三次金盆洗手，一次比一次难。' },
  { id: 'encounters', type: '乙游', image: '/images/concepts/encounters.jpg', title: '与你的1001次初遇', hook: '游戏里认识很久的人，要见面了。' },
  { id: 'peace', type: '故事', image: '/images/concepts/peace.jpg', title: '平安喜乐', hook: '你的平安喜乐，有人在替你付代价。' },
  { id: 'obsidian', type: '故事', image: '/images/concepts/obsidian.jpg', title: '黑曜之心', hook: '新来的那个花花公子，开着全世界只有一辆的车。' },
];

export function track(name: string, params: Record<string, string>) {
  try {
    const g = (window as any).gtag;
    if (typeof g === 'function') g('event', name, params);
  } catch (e) {
    /* GA 不可用时不影响页面 */
  }
}
