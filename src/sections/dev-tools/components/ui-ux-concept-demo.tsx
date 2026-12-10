'use client';

import { useState } from 'react';

import { Box, Paper, Typography, ToggleButton, ToggleButtonGroup } from '@mui/material';

import { conceptTerms } from '../data/ui-ux-concept-terms';
import { UiUxConceptVisual } from './ui-ux-concept-visual';

export function UiUxConceptDemo({ index }: { index: number }) {
  const [applied, setApplied] = useState(false);
  const term = conceptTerms[index];

  return (
    <Box sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 3, bgcolor: 'action.hover' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 1,
          alignItems: 'center',
          flexWrap: 'wrap',
          mb: 1.5,
        }}
      >
        <Box>
          <Typography variant="overline" color="primary.main">
            INTERACTIVE EXAMPLE
          </Typography>
          <Typography variant="subtitle2">{term[4]}</Typography>
        </Box>
        <ToggleButtonGroup
          size="small"
          exclusive
          value={applied ? 'after' : 'before'}
          onChange={(_, value) => {
            if (value) setApplied(value === 'after');
          }}
          aria-label="적용 전후 비교"
        >
          <ToggleButton value="before">적용 전</ToggleButton>
          <ToggleButton value="after">적용 후</ToggleButton>
        </ToggleButtonGroup>
      </Box>
      <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2.5, overflow: 'hidden' }}>
        <Box
          sx={{
            display: 'flex',
            gap: 0.6,
            alignItems: 'center',
            pb: 1.25,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          {['#ff786f', '#ffc65c', '#65cf91'].map((color) => (
            <Box key={color} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: color }} />
          ))}
          <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
            미리보기 · {applied ? '적용 후' : '적용 전'}
          </Typography>
        </Box>
        <Box
          sx={{
            minHeight: 170,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: 2,
            overflow: 'auto',
          }}
        >
          <UiUxConceptVisual key={`${index}-${applied}`} index={index} applied={applied} />
        </Box>
      </Paper>
      <Typography variant="body2" color="text.secondary" sx={{ px: 0.5, pt: 1.5, lineHeight: 1.6 }}>
        {applied ? term[6] : term[5]}
      </Typography>
    </Box>
  );
}
