'use client';

import { useState } from 'react';

import { Box, Paper, Button, Typography } from '@mui/material';

import { conceptTerms } from '../data/ui-ux-concept-terms';

export function UiUxConceptDemo({ index }: { index: number }) {
  const [applied, setApplied] = useState(false);
  const term = conceptTerms[index];

  return (
    <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'action.hover', minHeight: 190 }}>
      <Typography variant="overline" color="text.secondary">
        상황 예시 · {term[4]}
      </Typography>
      <Paper variant="outlined" sx={{ p: 2, mt: 1, minHeight: 85 }}>
        <Typography variant="subtitle2" color={applied ? 'primary.main' : 'text.secondary'}>
          {applied ? '적용 후' : '적용 전'}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          {applied ? term[6] : term[5]}
        </Typography>
      </Paper>
      <Button onClick={() => setApplied(!applied)} sx={{ mt: 1 }}>
        {applied ? '적용 전 보기' : '적용 후 보기'}
      </Button>
    </Box>
  );
}
