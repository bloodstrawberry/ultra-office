import type { OpenProblemId } from '../data/problem-lab';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { MATH_CHALLENGES } from 'src/sections/math-challenges/data/math-challenges';

const categories = Array.from(new Set(MATH_CHALLENGES.map(({ category }) => category)));

export function ProblemLabCatalog({
  selection,
}: {
  selection?: { problemId: OpenProblemId; onSelect: (id: OpenProblemId) => void };
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/);
  const visible = MATH_CHALLENGES.filter((problem) => {
    if (category && problem.category !== category) return false;
    const searchable = [problem.title, problem.category, problem.question, problem.rule]
      .join(' ')
      .toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <Card
      component="section"
      aria-label="문제 목록"
      variant="outlined"
      sx={{ p: { xs: 1.5, sm: 2 } }}
    >
      <Stack spacing={1.25}>
        <Stack direction={{ xs: 'column', md: 'row' }} gap={1.25} alignItems={{ md: 'center' }}>
          <TextField
            label="문제 검색"
            size="small"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            sx={{ flex: 1, minWidth: 0 }}
          />
          <TextField
            select
            label="주제"
            size="small"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            sx={{ minWidth: { md: 140 } }}
          >
            <MenuItem value="">모든 주제</MenuItem>
            {categories.map((name) => (
              <MenuItem key={name} value={name}>
                {name}
              </MenuItem>
            ))}
          </TextField>
        </Stack>

        <Typography color="text.secondary" variant="caption" role="status">
          {visible.length}개 문제
        </Typography>
        {visible.length === 0 ? (
          <Typography color="text.secondary" variant="body2">
            검색 조건에 맞는 문제가 없습니다.
          </Typography>
        ) : (
          <Box
            component="ul"
            aria-label="선택할 수 있는 문제"
            sx={{
              m: 0,
              p: 0,
              pr: 0.75,
              listStyle: 'none',
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
                lg: 'repeat(4, minmax(0, 1fr))',
              },
              gap: 0.75,
              maxHeight: selection ? { xs: 170, md: 200 } : undefined,
              overflowY: selection ? 'auto' : undefined,
            }}
          >
            {visible.map(({ id, title, category: topic, path }) => {
              const selected = selection?.problemId === id;
              const onClick =
                selection && id !== 'hadwigerNelson' ? () => selection.onSelect(id) : undefined;
              return (
                <Box component="li" key={id}>
                  <Button
                    component={onClick ? 'button' : RouterLink}
                    href={onClick ? undefined : path}
                    onClick={onClick}
                    aria-pressed={onClick ? selected : undefined}
                    aria-controls={selected ? `problem-panel-${id}` : undefined}
                    color={selected ? 'primary' : 'inherit'}
                    variant={selected ? 'soft' : 'outlined'}
                    fullWidth
                    sx={{
                      minHeight: 55,
                      height: '100%',
                      px: 1,
                      py: 0.75,
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                    }}
                  >
                    <Stack component="span" sx={{ minWidth: 0, gap: 0.15 }}>
                      <Typography
                        component="span"
                        variant="subtitle2"
                        sx={{ wordBreak: 'keep-all', overflowWrap: 'anywhere' }}
                      >
                        {title}
                      </Typography>
                      <Typography component="span" variant="caption" color="text.secondary">
                        {topic}
                      </Typography>
                    </Stack>
                  </Button>
                </Box>
              );
            })}
          </Box>
        )}
      </Stack>
    </Card>
  );
}
