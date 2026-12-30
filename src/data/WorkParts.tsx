import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Concept, track } from './works';

export const LinkButtons: React.FC<{ c: Concept }> = ({ c }) => (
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

export const Cover: React.FC<{ c: Concept }> = ({ c }) =>
  c.image ? (
    <Box
      component="img"
      src={c.image}
      alt={c.title}
      sx={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', objectPosition: 'center top', borderRadius: 2, mb: 1.5 }}
    />
  ) : null;

export const cardSx = { p: { xs: 1.5, md: 2 }, borderRadius: 3, display: 'flex', flexDirection: 'column', textAlign: 'center', minWidth: 0 } as const;

export const TypeLabel: React.FC<{ c: Concept }> = ({ c }) => (
  <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mb: 0.5 }}>
    {c.type}
  </Typography>
);
