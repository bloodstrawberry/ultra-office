import type { TheoremChapter } from '../data/theorem-course-types';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { KatexMath } from 'src/components/katex/katex-math';

export function TheoremChapterContent({ chapter }: { chapter: TheoremChapter }) {
  return (
    <Stack spacing={2.5}>
      {chapter.sections.map(({ heading, text, formula }) => (
        <Box key={heading} component="section">
          <Typography component="h3" variant="subtitle1" sx={{ mb: 0.75, fontSize: '1.1em' }}>
            {heading}
          </Typography>
          <Typography
            sx={{
              fontSize: 'inherit',
              lineHeight: 1.84,
              wordBreak: 'keep-all',
              overflowWrap: 'anywhere',
            }}
          >
            {text}
          </Typography>
          {formula && (
            <KatexMath math={formula} sx={{ mt: 1, borderRadius: 1.5, bgcolor: 'action.hover' }} />
          )}
        </Box>
      ))}
      {chapter.exercise && (
        <Box sx={{ p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
          <Typography component="h3" variant="subtitle1">
            이해 확인
          </Typography>
          <Typography sx={{ my: 0.75, fontSize: 'inherit' }}>
            {chapter.exercise.question}
          </Typography>
          <Box component="details">
            <Box
              component="summary"
              sx={{ cursor: 'pointer', color: 'primary.main', fontWeight: 600 }}
            >
              풀이 보기
            </Box>
            <Typography sx={{ mt: 0.75, fontSize: 'inherit', lineHeight: 1.75 }}>
              {chapter.exercise.answer}
            </Typography>
          </Box>
        </Box>
      )}
    </Stack>
  );
}
