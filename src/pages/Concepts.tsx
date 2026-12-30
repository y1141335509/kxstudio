import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

// 加一个新点子 = 往这个数组里加一项。id 用英文小写，会作为 GA 事件的 concept_id。
type Concept = {
  id: string;
  image: string;
  badge: string;
  title: string;
  hook: string;
  desc: string;
  tags: string[];
};

const CONCEPTS: Concept[] = [
  {
    id: 'yeyin',
    image: '/images/concepts/yeyin.jpg',
    badge: '概念 · 竞速',
    title: '《夜银》（暂名）',
    hook: '他赢过所有人，却不肯说那一场是怎么赢的。',
    desc: '一辆官方从没发售过的枪灰银跑车，一个开车不压线的人。过弯靠你的手，直道上，你可以把方向盘交给自动驾驶，它会学你开的那一圈。',
    tags: ['手动漂移', '自动驾驶会学你开的那一圈', '轻剧情'],
  },
  {
    id: 'chef',
    image: '/images/concepts/chef.jpg',
    badge: '概念 · 料理 × 养成',
    title: '《做不出你想吃的饭》（暂名）',
    hook: '我成了绝世厨师，做不出你想吃的饭。',
    desc: '你想成为最好的厨师。学菜系，记住他的口味，把每一道菜都做给他。可以在游戏里做，也可以打开摄像头，真刀真火做一次。',
    tags: ['菜系与口味', '摄像头真做菜', '双人口味联机'],
  },
  {
    id: 'siannian',
    image: '/images/concepts/luze.jpg',
    badge: '概念 · 现代言情',
    title: '《思念，仅你可见》（暂名）',
    hook: '朋友圈里，有一条他只给你看。',
    desc: '你是刚拿到融资的创始人，他是坐在桌子对面的投资人陆泽。钱、时间、见面的机会，样样都有价码；而他的朋友圈里，有一条只有你看得见。',
    tags: ['创业题材', '筹码博弈', '多角关系'],
  },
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

const ConceptCard: React.FC<{ c: Concept }> = ({ c }) => {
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
    <Paper elevation={2} sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box
        component="img"
        src={c.image}
        alt={c.title}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: { xs: '1 / 1', md: '4 / 5' },
          objectFit: 'cover',
          objectPosition: 'center top',
          borderRadius: 2,
        }}
      />
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'center' }}>
      <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>
        {c.badge}
      </Typography>
      <Typography variant="h5" component="h2" sx={{ mt: 1, fontWeight: 600 }}>
        {c.title}
      </Typography>
      <Typography sx={{ mt: 1.5, fontStyle: 'italic' }}>{c.hook}</Typography>
      <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary', lineHeight: 1.8 }}>
        {c.desc}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center', mt: 2 }}>
        {c.tags.map((t) => (
          <Chip key={t} label={t} size="small" variant="outlined" />
        ))}
      </Box>

      <Box sx={{ mt: 'auto', pt: 3 }}>
        <Button
          variant="contained"
          size="large"
          onClick={vote}
          disabled={voted}
          sx={{ px: 5, textTransform: 'none' }}
        >
          {voted ? '已收到你的一票 ✓' : '我想玩'}
        </Button>
      </Box>

      {voted && !sent && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            想第一时间知道它做出来没？留个邮箱（不留也行）
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
            <TextField
              size="small"
              placeholder="邮箱或手机号"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ flex: '1 1 160px' }}
            />
            <Button variant="outlined" onClick={notify} sx={{ textTransform: 'none' }}>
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
        <Typography variant="body2" sx={{ mt: 3 }}>
          记下了，有消息第一个告诉你。
        </Typography>
      )}
      </Box>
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

const Concepts: React.FC = () => {
  const [concepts] = useState(() => shuffled(CONCEPTS));
  return (
    <Box sx={{ py: { xs: 4, md: 6 }, px: 1 }}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', fontWeight: 600 }}>
        你想先玩哪个？
      </Typography>
      <Typography sx={{ textAlign: 'center', mt: 1.5, mb: 4, color: 'text.secondary' }}>
        这些还只是点子，没有做出来。你点「我想玩」，我就知道先做哪个。
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, maxWidth: { xs: 560, md: 1100 }, mx: 'auto' }}>
        {concepts.map((c) => (
          <ConceptCard key={c.id} c={c} />
        ))}
      </Box>
    </Box>
  );
};

export default Concepts;
