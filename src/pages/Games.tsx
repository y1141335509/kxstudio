import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { CONCEPTS, Concept, LIVE } from '../data/works';
import { Cover, LinkButtons, TypeLabel, cardSx } from '../data/WorkParts';

// 顺序：大婚之夜置顶，其余按这里的排列（新的往前放）。新上线的作品在 data/works.ts 里加好后，把 id 加到这里。
const SECTIONS = [
  { title: '能玩', ids: ['dahunye', 'coffee_city', 'tilematch', 'anqiu', 'guapai', 'chuxin', 'mihoyo', 'immortality', 'watermelon'] },
  { title: '能看', ids: ['xiushiguan', 'hello_emily', 'wuzitianshu'] },
];

const WorkCard: React.FC<{ c: Concept }> = ({ c }) => (
  <Paper elevation={2} sx={cardSx}>
    <Cover c={c} />
    <TypeLabel c={c} />
    <Typography component="h3" sx={{ fontWeight: 600 }}>
      {c.title}
    </Typography>
    <Typography variant="body2" sx={{ mt: 0.75, color: 'text.secondary' }}>
      {c.hook}
    </Typography>
    {(c.by || c.note) && (
      <Typography variant="caption" sx={{ mt: 0.75, color: 'text.secondary' }}>
        {[c.by && `游戏制作人：${c.by}`, c.note].filter(Boolean).join(' · ')}
      </Typography>
    )}
    <Box sx={{ mt: 'auto', pt: 1.5, display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
      <LinkButtons c={c} />
    </Box>
  </Paper>
);

const Games: React.FC = () => {
  const all = [...LIVE, ...CONCEPTS];
  return (
    <Box sx={{ py: { xs: 3, md: 5 }, px: 1, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', fontWeight: 600 }}>
        作品
      </Typography>
      {SECTIONS.map((s) => (
        <Box key={s.title} sx={{ mt: 4 }}>
          <Typography variant="h6" component="h2" sx={{ mb: 2, fontWeight: 600 }}>
            {s.title}
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: { xs: 1.5, md: 2 } }}>
            {s.ids.map((id) => {
              const c = all.find((x) => x.id === id);
              return c ? <WorkCard key={id} c={c} /> : null;
            })}
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default Games;
