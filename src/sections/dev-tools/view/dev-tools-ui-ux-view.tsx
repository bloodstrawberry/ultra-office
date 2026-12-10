'use client';

import { useState } from 'react';

import { Box, Chip, Paper, Button, TextField, Typography } from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';

import { UiUxDemo } from '../components/ui-ux-demo';
import { moreTerms } from '../data/ui-ux-more-terms';
import { extraTerms } from '../data/ui-ux-extra-terms';
import { terms as baseTerms } from '../data/ui-ux-terms';
import { UiUxMoreDemo } from '../components/ui-ux-more-demo';
import { UiUxExtraDemo } from '../components/ui-ux-extra-demo';

const terms = [...baseTerms, ...extraTerms, ...moreTerms];

export function DevToolsUiUxView() {
  const [selected, setSelected] = useState(0);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');
  const categories = ['전체', ...Array.from(new Set(terms.map((term) => term[2])))];
  const filtered = terms
    .map((term, index) => ({ term, index }))
    .filter(
      ({ term }) =>
        (category === '전체' || term[2] === category) &&
        term.join(' ').toLowerCase().includes(query.toLowerCase())
    );
  const term = terms[selected];
  return (
    <DashboardContent
      maxWidth={false}
      sx={{ height: '100%', minHeight: 0, overflowY: 'auto', pb: 4 }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto', py: 3 }}>
        <Typography variant="overline" color="primary">
          DESIGN PATTERNS
        </Typography>
        <Typography variant="h4" sx={{ mb: 1 }}>
          UI/UX 용어 살펴보기
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          익숙한 화면 속 요소 {terms.length}가지를 선택하고 직접 체험해 보세요.
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(300px, 390px)' },
            gap: 3,
            alignItems: 'start',
          }}
        >
          <Box>
            <TextField
              fullWidth
              size="small"
              label="용어 검색"
              placeholder="예: 로딩, Spinner"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
              {categories.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  color={item === category ? 'primary' : 'default'}
                  onClick={() => setCategory(item)}
                />
              ))}
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              {filtered.length}개 항목
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                gap: 1.5,
              }}
            >
              {filtered.map(({ term: item, index }) => (
                <Paper
                  component="button"
                  type="button"
                  key={item[0]}
                  onClick={() => setSelected(index)}
                  aria-pressed={selected === index}
                  elevation={0}
                  sx={{
                    cursor: 'pointer',
                    textAlign: 'left',
                    p: 2,
                    minHeight: 86,
                    border: '1px solid',
                    borderColor: selected === index ? 'primary.main' : 'divider',
                    bgcolor: selected === index ? 'action.selected' : 'background.paper',
                    '&:hover': { borderColor: 'primary.main' },
                  }}
                >
                  <Typography variant="subtitle2">{item[0]}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {item[1]}
                  </Typography>
                </Paper>
              ))}
            </Box>
            {!filtered.length && (
              <Typography sx={{ py: 4 }} color="text.secondary">
                검색 결과가 없습니다. 다른 검색어를 입력해 보세요.
              </Typography>
            )}
          </Box>
          <Paper variant="outlined" sx={{ p: 3, position: { md: 'sticky' }, top: 16 }}>
            <Chip label={term[2]} size="small" color="primary" sx={{ mb: 2 }} />
            <Typography variant="h5">{term[0]}</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {term[1]} · {selected + 1} / {terms.length}
            </Typography>
            {selected < baseTerms.length ? (
              <UiUxDemo key={selected} index={selected} />
            ) : selected < baseTerms.length + extraTerms.length ? (
              <UiUxExtraDemo key={selected} index={selected - baseTerms.length} />
            ) : (
              <UiUxMoreDemo
                key={selected}
                index={selected - baseTerms.length - extraTerms.length}
              />
            )}
            <Typography variant="subtitle2" sx={{ mt: 3, mb: 1 }}>
              어떤 요소인가요?
            </Typography>
            <Typography variant="body2">{term[3]}</Typography>
            <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
              언제 사용하나요?
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {term[4]}
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
              <Button disabled={selected === 0} onClick={() => setSelected(selected - 1)}>
                ← 이전
              </Button>
              <Button
                disabled={selected === terms.length - 1}
                onClick={() => setSelected(selected + 1)}
              >
                다음 →
              </Button>
            </Box>
          </Paper>
        </Box>
      </Box>
    </DashboardContent>
  );
}
