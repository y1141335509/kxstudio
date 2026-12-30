import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
    id: 'xiushiguan', image: '/images/concepts/xiushiguan.jpg',
    title: '修史馆系列',
    hook: '同一个执笔人，穿进一个又一个朝代：纸上秦、胤禛、南唐、三国，还有太子之争。',
    links: [
      { label: '看连载', href: 'https://www.lofter.com/front/blog/collection/share?collectionId=29822983' },
      { label: '看短片', href: 'https://www.youtube.com/@katharineruoxi/shorts' },
    ],
  },
  { id: 'hello_emily', image: '/images/concepts/hello_emily.jpg', title: 'Hello Emily', hook: 'H1B 续签前夜，她把公司救了回来。', links: watch('https://www.youtube.com/shorts/bhOpL2qs_ng') },
  { id: 'dahunye', image: '/games/dahunye/cg1-jiejian.jpg', title: '大婚之夜', hook: '他问你怕不怕。你的每个选择，他都记得。', links: play('/games/dahunye/') },
  { id: 'eighteen', image: '/images/concepts/eighteen.jpg', title: '十八岁那年，我生命的一束光', hook: '八年后在纽约，她好像又看见了他。' },
  { id: 'coffee_city', image: '/images/concepts/coffee_city.jpg', title: 'Coffee City', hook: '和柴犬店员一起把咖啡馆开大。', links: play('https://family-claude.taile17815.ts.net/coffee-city/') },
  { id: 'tilematch', image: '/images/concepts/tilematch.jpg', title: '叠叠牌', hook: '三张一样就消掉，别让槽满了。', links: play('/games/tilematch/') },
  { id: 'anqiu', image: '/images/concepts/anqiu.jpg', title: '风起安丘', hook: '端起铁锅，守住安丘城。', links: play('/games/anqiu/') },
  { id: 'guapai', image: '/images/concepts/guapai.jpg', title: '六十四卦牌', hook: '心里想一件事，抽一张。', links: play('/games/guapai/') },
  { id: 'chuxin', image: '/images/concepts/chuxin.jpg', title: '初心', hook: '12 个回合，找到你真正想走的路。', links: play('/games/chuxin/') },
  { id: 'mihoyo', image: '/images/concepts/mihoyo.jpg', title: '收购米哈游', hook: '你是基金掌舵人，目标：拿下它。', links: play('/games/mihoyo/') },
  { id: 'immortality', image: '/images/concepts/immortality.jpg', title: '永生之战', hook: '活到 100 岁，就能等到永生。', links: play('/games/immortality/') },
  { id: 'watermelon', image: '/images/concepts/watermelon.jpg', title: '切西瓜大师', hook: '切得爽，也得看着你的血糖。', links: play('/games/watermelon/') },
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
  { id: 'first_cup', image: '/images/concepts/first_cup.jpg', title: '第一杯', hook: '你随口点的那杯，他记了很多年。' },
  { id: 'startup', image: '/images/concepts/startup.jpg', title: '初创公司', hook: '四个人，四种喜欢你。想留下新的人，就得放下一个旧的。' },
  { id: 'wangbujian', image: '/images/concepts/wangbujian.jpg', title: '王不见王', hook: '两位敌国君主，三十年不相见，只靠国书。' },
  { id: 'fusheng', image: '/images/concepts/fusheng.jpg', title: '浮生六记', hook: '两百年前，沈复和芸的寻常日子。' },
  { id: 'wuzitianshu', image: '/images/concepts/wuzitianshu_duo.jpg', title: '无字天书', hook: '她的第一次出发，他的第 1995 次。', links: watch('https://www.youtube.com/shorts/Gq66lkC5dpw') },
  { id: 'qianzai', image: '/images/concepts/qianzai.jpg', title: '千载不忘', hook: '身为女国君，这桩案子你得自己查。' },
  { id: 'immigration', image: '/images/concepts/immigration.jpg', title: '留学生大战移民局', hook: '抽签、补件、等通知，你能撑到第几关？' },
  { id: 'luanshi', image: '/images/concepts/luanshi.jpg', title: '最后的乱世', hook: '战国末年，你是史书不会记的那个人。' },
  { id: 'isabella', image: '/images/concepts/isabella.jpg', title: '伊莎贝拉一世', hook: '下令的是你，审判的也是你。' },
  { id: 'dark_throne', image: '/images/concepts/dark_throne.jpg', title: '暗黑王座', hook: '要让帝国活下去，你愿意做到哪一步？' },
  { id: 'assassin', image: '/images/concepts/assassin.jpg', title: '刺杀今上', hook: '你杀了皇帝。然后呢？' },
  { id: 'lan_intel', image: '/images/concepts/lan_intel.jpg', title: '兰小姐的情报网', hook: '消息价高者得。怎么赚钱，你得自己想明白。' },
  { id: 'godless', image: '/images/concepts/godless.jpg', title: '不属于神的地方', hook: '神管得到的地方，没有自由。' },
  { id: 'curse', image: '/images/concepts/curse.jpg', title: '神的诅咒', hook: '全能，不死，所以很无聊。' },
  { id: 'sun_saint', image: '/images/concepts/sun_saint.jpg', title: '太阳古国的圣女', hook: '他们拜的是她的神，却不知道她是谁。' },
  { id: 'washed_hands', image: '/images/concepts/washed_hands.jpg', title: '三次金盆洗手', hook: '一个人，三次金盆洗手，一次比一次难。' },
  { id: 'encounters', image: '/images/concepts/encounters.jpg', title: '与你的1001次初遇', hook: '游戏里认识很久的人，要见面了。' },
  { id: 'peace', image: '/images/concepts/peace.jpg', title: '平安喜乐', hook: '你的平安喜乐，有人在替你付代价。' },
  { id: 'obsidian', image: '/images/concepts/obsidian.jpg', title: '黑曜之心', hook: '新来的那个花花公子，开着全世界只有一辆的车。' },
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

const EmailBox: React.FC<{ conceptId: string }> = ({ conceptId }) => {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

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
      track('subscribe', { source: 'concepts', concept_id: conceptId });
      setSent(true);
      setEmail('');
      setMsg('');
    } catch (e) {
      setMsg('提交失败，请稍后重试');
    }
  };

  if (sent) {
    return (
      <Typography variant="caption" sx={{ display: 'block', mt: 1.5 }}>
        记下了，有消息第一个告诉你。
      </Typography>
    );
  }
  return (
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
  );
};

const LinkButtons: React.FC<{ c: Concept }> = ({ c }) => (
  <>
    {(c.links || []).map((l) => (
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
  </>
);

const Cover: React.FC<{ c: Concept }> = ({ c }) =>
  c.image ? (
    <Box
      component="img"
      src={c.image}
      alt={c.title}
      sx={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: 'center top', borderRadius: 2, mb: 1.5 }}
    />
  ) : null;

const cardSx = { p: { xs: 1.5, md: 2 }, borderRadius: 3, display: 'flex', flexDirection: 'column', textAlign: 'center', minWidth: 0 } as const;

const ConceptCard: React.FC<{ c: Concept }> = ({ c }) => {
  const [voted, setVoted] = useState<boolean>(() => hasVoted(c.id));

  const vote = () => {
    if (voted) return;
    markVoted(c.id);
    setVoted(true);
    track('concept_vote', { concept_id: c.id });
  };

  return (
    <Paper elevation={2} sx={cardSx}>
      <Cover c={c} />
      <Typography component="h2" sx={{ fontWeight: 600 }}>
        {c.title}
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.75, color: 'text.secondary' }}>
        {c.hook}
      </Typography>
      <Box sx={{ mt: 'auto', pt: 1.5, display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
        <LinkButtons c={c} />
        <Button variant="outlined" color="inherit" size="small" onClick={vote} disabled={voted} sx={{ textTransform: 'none' }}>
          {voted ? '已收到你的一票' : '感兴趣'}
        </Button>
      </Box>
      {voted && <EmailBox conceptId={c.id} />}
    </Paper>
  );
};

// 测试游戏：每个选项对应一个作品和一种玩家类型
type Kind = 'otome' | 'history' | 'strategy' | 'angst' | 'casual';
type Option = [text: string, conceptId: string, kind: Kind];

const QUESTIONS: { q: string; options: Option[] }[] = [
  {
    q: '深夜手机亮了，你最想看到哪一条？',
    options: [
      ['一条朋友圈，只有你看得见。', 'siannian', 'angst'],
      ['“我在楼下。全世界只有一辆的车，副驾空着。”', 'obsidian', 'otome'],
      ['“认识三年了，要不要见一面？”', 'encounters', 'otome'],
      ['“您的 H1B 需要补件。”', 'immigration', 'strategy'],
    ],
  },
  {
    q: '一睁眼你穿越了，听到的第一句话是？',
    options: [
      ['“王后，大王来了。”', 'dahunye', 'otome'],
      ['“女君，昨夜宫里死了人。”', 'qianzai', 'strategy'],
      ['“圣女，他们又在拜太阳神了。”', 'sun_saint', 'history'],
      ['“施主，您再祈福一日，金陵就多守一日。”', 'xiushiguan', 'angst'],
    ],
  },
  {
    q: '他做了哪件事，你会当场投降？',
    options: [
      ['你随口点过的那杯，他记了很多年。', 'first_cup', 'otome'],
      ['隔着两个国家，给你写了三十年的信。', 'wangbujian', 'history'],
      ['为了等到你，重来了 1995 次。', 'wuzitianshu', 'angst'],
      ['什么都吃不下，却说：“你做的，我尝一口。”', 'chef', 'angst'],
    ],
  },
  {
    q: '天下在你手里，你先做什么？',
    options: [
      ['不惜代价，让帝国活下去。', 'dark_throne', 'strategy'],
      ['杀掉最高处的那个人。', 'assassin', 'strategy'],
      ['亲手下令，再亲自审判。', 'isabella', 'history'],
      ['先把米哈游买了。', 'mihoyo', 'casual'],
    ],
  },
  {
    q: '哪个秘密让你睡不着？',
    options: [
      ['消息明明很值钱，为什么总在亏？', 'lan_intel', 'strategy'],
      ['全能的神，为什么要造一个世界？', 'curse', 'angst'],
      ['你这些年的平安，是谁在替你付代价？', 'peace', 'angst'],
      ['一个人，为什么要金盆洗手三次？', 'washed_hands', 'history'],
    ],
  },
  {
    q: '突然有十分钟空闲，你会？',
    options: [
      ['消消乐，消到没路为止。', 'tilematch', 'casual'],
      ['开一家有柴犬的咖啡馆。', 'coffee_city', 'casual'],
      ['抡起铁锅打怪。', 'anqiu', 'casual'],
      ['抽一张卦牌。', 'guapai', 'history'],
    ],
  },
  {
    q: '哪句话让你走不动道？',
    options: [
      ['“想要我，就先忘掉他。”', 'startup', 'otome'],
      ['“你去自由，地狱我去。”', 'godless', 'angst'],
      ['“八年不见，你一点没变。”', 'eighteen', 'otome'],
      ['“布衣菜饭，可乐终身。”', 'fusheng', 'history'],
    ],
  },
];

const RESULTS: Record<Kind, { name: string; line: string }> = {
  otome: { name: '乙女本命玩家', line: '剧情可以慢，他看你的眼神不能少。' },
  history: { name: '古风执笔人', line: '史书没写的那几页，你想亲手补上。' },
  strategy: { name: '权谋操盘手', line: '别人在谈恋爱，你在算下一步棋。' },
  angst: { name: '虐恋收藏家', line: '嘴上说不要虐，手已经点开了。' },
  casual: { name: '快乐摸鱼派', line: '人生够累了，游戏要当场爽到。' },
};

// 票数最多的类型；打平时算最后选到的那个
function topKind(picks: Option[]): Kind {
  const count = (k: Kind) => picks.filter((p) => p[2] === k).length;
  return picks.map((p) => p[2]).reduce((best, k) => (count(k) >= count(best) ? k : best));
}

const ResultCard: React.FC<{ c: Concept }> = ({ c }) => {
  const [wanted, setWanted] = useState(false);
  return (
    <Paper elevation={2} sx={cardSx}>
      <Cover c={c} />
      <Typography component="h3" sx={{ fontWeight: 600 }}>
        {c.title}
      </Typography>
      <Typography variant="body2" sx={{ mt: 0.75, color: 'text.secondary' }}>
        {c.hook}
      </Typography>
      <Box sx={{ mt: 'auto', pt: 1.5, display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
        {c.links ? (
          <LinkButtons c={c} />
        ) : (
          <Button
            variant="contained"
            size="small"
            disabled={wanted}
            onClick={() => {
              setWanted(true);
              track('concept_want', { concept_id: c.id });
            }}
            sx={{ textTransform: 'none' }}
          >
            {wanted ? '已收到' : '想看它做出来'}
          </Button>
        )}
      </Box>
    </Paper>
  );
};

const Quiz: React.FC<{ picks: Option[]; setPicks: (p: Option[]) => void }> = ({ picks, setPicks }) => {
  const byId = (id: string) => [...LIVE, ...CONCEPTS].find((c) => c.id === id);

  if (picks.length < QUESTIONS.length) {
    const { q, options } = QUESTIONS[picks.length];
    const choose = (o: Option) => {
      if (!hasVoted(o[1])) {
        markVoted(o[1]);
        track('concept_vote', { concept_id: o[1], source: 'quiz' });
      }
      const next = [...picks, o];
      if (next.length === QUESTIONS.length) track('quiz_result', { result: topKind(next) });
      setPicks(next);
    };
    return (
      <Box sx={{ maxWidth: 520, mx: 'auto', textAlign: 'center' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {picks.length + 1} / {QUESTIONS.length}
        </Typography>
        <Typography variant="h6" component="h2" sx={{ mt: 1, mb: 3, fontWeight: 600 }}>
          {q}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {options.map((o) => (
            <Button
              key={`${picks.length}-${o[1]}`}
              variant="outlined"
              color="inherit"
              onClick={() => choose(o)}
              sx={{ py: 1.75, borderRadius: 3, textTransform: 'none', fontSize: '1rem' }}
            >
              {o[0]}
            </Button>
          ))}
        </Box>
      </Box>
    );
  }

  const kind = topKind(picks);
  // 推荐刚才选中的 3 个：和结果同类型的排前面
  const recommended = [...picks.filter((p) => p[2] === kind), ...picks.filter((p) => p[2] !== kind)]
    .slice(0, 3)
    .map((p) => byId(p[1]))
    .filter((c): c is Concept => !!c);

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        你是
      </Typography>
      <Typography variant="h4" component="h2" sx={{ mt: 0.5, fontWeight: 600 }}>
        {RESULTS[kind].name}
      </Typography>
      <Typography sx={{ mt: 1.5, mb: 3 }}>{RESULTS[kind].line}</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2, maxWidth: { xs: 360, md: 900 }, mx: 'auto' }}>
        {recommended.map((c) => (
          <ResultCard key={c.id} c={c} />
        ))}
      </Box>
      <Box sx={{ maxWidth: 420, mx: 'auto', mt: 2 }}>
        <EmailBox conceptId={`quiz_${kind}`} />
      </Box>
      <Button color="inherit" onClick={() => setPicks([])} sx={{ mt: 3, textTransform: 'none' }}>
        再测一次
      </Button>
    </Box>
  );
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
  // 放在页面这一层，切 tab 回来进度还在
  const [picks, setPicks] = useState<Option[]>([]);
  const playable = [...LIVE, ...CONCEPTS]
    .filter((c) => c.links)
    .sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, px: 1 }}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', fontWeight: 600 }}>
        你会掉进哪个故事？
      </Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} centered textColor="inherit" sx={{ mt: 2, mb: 3 }}>
        <Tab label="测一测" />
        <Tab label="现在能玩能看" />
      </Tabs>
      {tab === 0 ? (
        <Quiz picks={picks} setPicks={setPicks} />
      ) : (
        <Box sx={gridSx}>
          {playable.map((c) => (
            <ConceptCard key={c.id} c={c} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default Concepts;
