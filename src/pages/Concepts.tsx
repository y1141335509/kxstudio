import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

// 加一个新点子 = 往这个数组里加一项。id 用英文小写，会作为 GA 事件的 concept_id。
type Link = { label: string; href: string };
type Concept = {
  id: string;
  title: string;
  hook: string;
  image?: string;
  badge?: string;
  desc?: string;
  tags?: string[];
  links?: Link[];
};

const play = (path: string): Link[] => [{ label: '去玩', href: path }];
const watch = (href: string): Link[] => [{ label: '去看', href }];

// 已经上线的：只放链接，不投票
const LIVE: Concept[] = [
  {
    id: 'xiushiguan',
    title: '修史馆系列',
    hook: '同一个执笔人，穿进一个又一个朝代：纸上秦、胤禛、南唐、三国，还有太子之争。',
    links: [
      { label: '看连载', href: 'https://www.lofter.com/front/blog/collection/share?collectionId=29822983' },
      { label: '看短片', href: 'https://www.youtube.com/@katharineruoxi/shorts' },
    ],
  },
  { id: 'hello_emily', title: 'Hello Emily', hook: 'H1B 续签前夜，她把公司救了回来。', links: watch('https://www.youtube.com/shorts/bhOpL2qs_ng') },
  { id: 'dahunye', image: '/games/dahunye/cg1-jiejian.jpg', title: '大婚之夜', hook: '他问你怕不怕。你的每个选择，他都记得。', links: play('/games/dahunye/') },
  { id: 'eighteen', title: '十八岁那年，我生命的一束光', hook: '八年后在纽约，她好像又看见了他。' },
  { id: 'coffee_city', title: 'Coffee City', hook: '和柴犬店员一起把咖啡馆开大。', links: play('https://family-claude.taile17815.ts.net/coffee-city/') },
  { id: 'tilematch', title: '叠叠牌', hook: '三张一样就消掉，别让槽满了。', links: play('/games/tilematch/') },
  { id: 'anqiu', title: '风起安丘', hook: '端起铁锅，守住安丘城。', links: play('/games/anqiu/') },
  { id: 'guapai', title: '六十四卦牌', hook: '心里想一件事，抽一张。', links: play('/games/guapai/') },
  { id: 'chuxin', title: '初心', hook: '12 个回合，找到你真正想走的路。', links: play('/games/chuxin/') },
  { id: 'mihoyo', title: '收购米哈游', hook: '你是基金掌舵人，目标：拿下它。', links: play('/games/mihoyo/') },
  { id: 'immortality', title: '永生之战', hook: '活到 100 岁，就能等到永生。', links: play('/games/immortality/') },
  { id: 'watermelon', title: '切西瓜大师', hook: '切得爽，也得看着你的血糖。', links: play('/games/watermelon/') },
];

const CONCEPTS: Concept[] = [
  {
    id: 'yeyin',
    image: '/images/concepts/yeyin.jpg',
    badge: '概念 · 竞速',
    title: '《车神》（暂名）',
    hook: '他赢过所有人，却不肯说那一场是怎么赢的。',
    desc: '一辆官方从没发售过的枪灰银跑车，一个开车不压线的人。过弯靠你的手，直道上，你可以把方向盘交给自动驾驶，它会学你开的那一圈。',
    tags: ['手动漂移', '自动驾驶会学你开的那一圈', '轻剧情'],
  },
  {
    id: 'chef',
    image: '/images/concepts/chef.jpg',
    badge: '概念 · 料理 × 养成',
    title: '《厨神》',
    hook: '菜系可以学，他的口味要一口一口试。',
    desc: '你想成为最好的厨师。学菜系，记住他的口味，把每一道菜都做给他。可以在游戏里做，也可以打开摄像头，真刀真火做一次。',
    tags: ['菜系与口味', '摄像头真做菜', '双人口味联机'],
  },
  {
    id: 'siannian',
    image: '/images/concepts/luze.jpg',
    badge: '概念 · 现代言情',
    title: '《思念，仅你可见》',
    hook: '朋友圈里，有一条他只给你看。',
    desc: '你是刚拿到融资的创始人，他是坐在桌子对面的投资人陆泽。钱、时间、见面的机会，样样都有价码；而他的朋友圈里，有一条只有你看得见。',
    tags: ['创业题材', '筹码博弈', '多角关系'],
  },
  { id: 'first_cup', title: '第一杯', hook: '你随口点的那杯，他记了很多年。' },
  { id: 'startup', title: '初创公司', hook: '四个人，四种喜欢你。想留下新的人，就得放下一个旧的。' },
  { id: 'wangbujian', title: '王不见王', hook: '两位敌国君主，三十年不相见，只靠国书。' },
  { id: 'fusheng', title: '浮生六记', hook: '两百年前，沈复和芸的寻常日子。' },
  { id: 'wuzitianshu', title: '无字天书', hook: '她的第一次出发，他的第 1995 次。', links: watch('https://www.youtube.com/shorts/Gq66lkC5dpw') },
  { id: 'qianzai', title: '千载不忘', hook: '身为女国君，这桩案子你得自己查。' },
  { id: 'immigration', title: '留学生大战移民局', hook: '抽签、补件、等通知，你能撑到第几关？' },
  { id: 'luanshi', title: '最后的乱世', hook: '战国末年，你是史书不会记的那个人。' },
  { id: 'isabella', title: '伊莎贝拉一世', hook: '下令的是你，审判的也是你。' },
  { id: 'dark_throne', title: '暗黑王座', hook: '要让帝国活下去，你愿意做到哪一步？' },
  { id: 'assassin', title: '刺杀今上', hook: '你杀了皇帝。然后呢？' },
  { id: 'lan_intel', title: '兰小姐的情报网', hook: '消息价高者得。怎么赚钱，你得自己想明白。' },
  { id: 'godless', title: '不属于神的地方', hook: '神管得到的地方，没有自由。' },
  { id: 'curse', title: '神的诅咒', hook: '全能，不死，所以很无聊。' },
  { id: 'sun_saint', title: '太阳古国的圣女', hook: '他们拜的是她的神，却不知道她是谁。' },
  { id: 'washed_hands', title: '三次金盆洗手', hook: '一个人，三次金盆洗手，一次比一次难。' },
  { id: 'encounters', title: '与你的1001次初遇', hook: '游戏里认识很久的人，要见面了。' },
  { id: 'peace', title: '平安喜乐', hook: '你的平安喜乐，有人在替你付代价。' },
  { id: 'obsidian', title: '黑曜之心', hook: '新来的那个花花公子，开着全世界只有一辆的车。' },
];

const SUBSCRIBE_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScgHdyV5TfxXRqYUURTgg8ynIXPsHvvVwGKkXi-onM_e32y5Q/formResponse';
const STORAGE_PREFIX = 'kx_concept_vote_';

function track(name: string, params: Record<string, string>) {
  try {
    const g = (window as any).gtag;
    if (typeof g === 'function') g('event', name, params);
  } catch (e) {
    /* GA 不可用时不影响投票 */
  }
}

function hasVoted(id: string): boolean {
  try {
    return window.localStorage.getItem(STORAGE_PREFIX + id) === '1';
  } catch (e) {
    return false;
  }
}

function markVoted(id: string) {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + id, '1');
  } catch (e) {
    /* 无痕模式等：只是刷新后还能再点一次 */
  }
}

const ConceptCard: React.FC<{ c: Concept; showLinks: boolean }> = ({ c, showLinks }) => {
  const [voted, setVoted] = useState<boolean>(() => hasVoted(c.id));
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const vote = () => {
    if (voted) return;
    markVoted(c.id);
    setVoted(true);
    track('concept_vote', { concept_id: c.id });
  };

  const notify = async () => {
    const contact = email.trim();
    if (!/@/.test(contact) && !/^\+?[\d\s-]{7,}$/.test(contact)) {
      setMsg('请输入有效的邮箱或手机号');
      return;
    }
    try {
      const body = new URLSearchParams({ 'entry.579516729': contact });
      // Google 表单不允许跨域读结果，no-cors 下请求发出去就算成功
      await fetch(SUBSCRIBE_URL, { method: 'POST', mode: 'no-cors', body });
      track('subscribe', { source: 'concepts', concept_id: c.id });
      setSent(true);
      setEmail('');
      setMsg('');
    } catch (e) {
      setMsg('提交失败，请稍后重试');
    }
  };

  return (
    <Paper elevation={2} sx={{ p: { xs: 1.5, md: 2 }, borderRadius: 3, display: 'flex', flexDirection: 'column', textAlign: 'center', minWidth: 0 }}>
      {c.image && (
        <Box
          component="img"
          src={c.image}
          alt={c.title}
          sx={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: 'center top', borderRadius: 2, mb: 1.5 }}
        />
      )}
      <Typography component="h2" sx={{ fontWeight: 600 }}>
        {c.title}
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.75, color: 'text.secondary' }}>
        {c.hook}
      </Typography>

      <Box sx={{ mt: 'auto', pt: 1.5, display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
        {showLinks &&
          (c.links || []).map((l) => (
            <Button
              key={l.href}
              variant="contained"
              size="small"
              href={l.href}
              target={l.href.startsWith('/') ? undefined : '_blank'}
              rel="noopener"
              onClick={() => track('concept_open', { concept_id: c.id })}
              sx={{ textTransform: 'none' }}
            >
              {l.label}
            </Button>
          ))}
        <Button variant="outlined" color="inherit" size="small" onClick={vote} disabled={voted} sx={{ textTransform: 'none' }}>
          {voted ? '已收到你的一票' : '感兴趣'}
        </Button>
      </Box>

      {voted && !sent && (
        <Box sx={{ mt: 1.5 }}>
          <Typography variant="caption" sx={{ display: 'block', mb: 1 }}>
            有新进展告诉你？留个邮箱（不留也行）
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
            <TextField
              size="small"
              placeholder="邮箱或手机号"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ flex: '1 1 120px' }}
            />
            <Button variant="outlined" color="inherit" size="small" onClick={notify} sx={{ textTransform: 'none' }}>
              通知我
            </Button>
          </Box>
          {msg && (
            <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'error.main' }}>
              {msg}
            </Typography>
          )}
        </Box>
      )}
      {sent && (
        <Typography variant="caption" sx={{ display: 'block', mt: 1.5 }}>
          记下了，有消息第一个告诉你。
        </Typography>
      )}
    </Paper>
  );
};

// 每次打开随机排序，免得排在前面的一直占便宜
function shuffled<T>(list: T[]): T[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 筛选分类：没列在这里的都算「现代」
const FILTERS = ['全部', '古风历史', '现代', '奇幻', '小游戏'];
const CATEGORY: Record<string, string> = {
  xiushiguan: '古风历史', dahunye: '古风历史', wangbujian: '古风历史', fusheng: '古风历史', qianzai: '古风历史',
  luanshi: '古风历史', isabella: '古风历史', assassin: '古风历史', washed_hands: '古风历史',
  wuzitianshu: '奇幻', dark_throne: '奇幻', godless: '奇幻', curse: '奇幻', sun_saint: '奇幻',
  coffee_city: '小游戏', tilematch: '小游戏', anqiu: '小游戏', guapai: '小游戏', chuxin: '小游戏',
  mihoyo: '小游戏', immortality: '小游戏', watermelon: '小游戏',
};

const gridSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' },
  gap: { xs: 1.5, md: 2 },
  maxWidth: 1100,
  mx: 'auto',
};

const Concepts: React.FC = () => {
  const [tab, setTab] = useState(0);
  const [filter, setFilter] = useState('全部');
  // 第一个 tab 放全部：有图的排前面，有图和没图的各自随机
  const [all] = useState(() => {
    const list = [...LIVE, ...CONCEPTS];
    return [...shuffled(list.filter((c) => c.image)), ...shuffled(list.filter((c) => !c.image))];
  });
  const shown =
    tab === 0
      ? all.filter((c) => filter === '全部' || (CATEGORY[c.id] || '现代') === filter)
      : [...LIVE, ...CONCEPTS].filter((c) => c.links).sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, px: 1 }}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', fontWeight: 600 }}>
        你想先玩哪个？
      </Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered textColor="inherit" sx={{ mt: 2, mb: 2 }}>
        <Tab label="选你感兴趣的" />
        <Tab label="现在能玩能看" />
      </Tabs>
      {tab === 0 && (
        <>
          <Typography variant="body2" sx={{ textAlign: 'center', mb: 2, color: 'text.secondary' }}>
            做了的、没做的都在这里。点「感兴趣」，我就知道先做哪个。
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mb: 3 }}>
            {FILTERS.map((f) => (
              <Chip key={f} label={f} variant={filter === f ? 'filled' : 'outlined'} onClick={() => setFilter(f)} />
            ))}
          </Box>
        </>
      )}
      <Box sx={gridSx}>
        {shown.map((c) => (
          <ConceptCard key={`${tab}-${c.id}`} c={c} showLinks={tab === 1} />
        ))}
      </Box>
    </Box>
  );
};

export default Concepts;
