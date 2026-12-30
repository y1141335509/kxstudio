import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { CONCEPTS, Concept, LIVE, track } from '../data/works';
import { Cover, LinkButtons, TypeLabel, cardSx } from '../data/WorkParts';

const SUBSCRIBE_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLScgHdyV5TfxXRqYUURTgg8ynIXPsHvvVwGKkXi-onM_e32y5Q/formResponse';
const STORAGE_PREFIX = 'kx_concept_vote_';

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
      <TypeLabel c={c} />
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

const Concepts: React.FC = () => {
  const [picks, setPicks] = useState<Option[]>([]);

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, px: 1 }}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', fontWeight: 600, mb: 4 }}>
        你会掉进哪个故事？
      </Typography>
      <Quiz picks={picks} setPicks={setPicks} />
    </Box>
  );
};

export default Concepts;
