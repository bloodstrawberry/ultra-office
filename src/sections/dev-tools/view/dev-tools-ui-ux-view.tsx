'use client';

import { useRef, useState } from 'react';

import { Box, Chip, Paper, Button, Checkbox, TextField, Typography } from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';

import { UiUxDemo } from '../components/ui-ux-demo';
import { moreTerms } from '../data/ui-ux-more-terms';
import { extraTerms } from '../data/ui-ux-extra-terms';
import { terms as baseTerms } from '../data/ui-ux-terms';
import { conceptTerms } from '../data/ui-ux-concept-terms';
import { UiUxMoreDemo } from '../components/ui-ux-more-demo';
import { UiUxSlideshow } from '../components/ui-ux-slideshow';
import { UiUxExtraDemo } from '../components/ui-ux-extra-demo';
import { UiUxConceptDemo } from '../components/ui-ux-concept-demo';

const terms = [...baseTerms, ...extraTerms, ...moreTerms, ...conceptTerms];

export function DevToolsUiUxView() {
  const [selected, setSelected] = useState(0);
  const [listWidth, setListWidth] = useState(60);
  const splitRef = useRef<HTMLDivElement>(null);
  const setSplitPosition = (clientX: number) => {
    const rect = splitRef.current?.getBoundingClientRect();
    if (rect && rect.width)
      setListWidth(Math.min(75, Math.max(30, ((clientX - rect.left) / rect.width) * 100)));
  };
  const [chosen, setChosen] = useState<number[]>([]);
  const [slideMode, setSlideMode] = useState<'play' | 'settings' | null>(null);
  const toggleChosen = (index: number) =>
    setChosen((current) =>
      current.includes(index) ? current.filter((x) => x !== index) : [...current, index]
    );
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
      sx={(theme) => ({
        height: '100%',
        minHeight: 0,
        overflowY: 'auto',
        pb: 4,
        [theme.breakpoints.down('lg')]: { height: '100%', minHeight: 0, overflowY: 'auto' },
      })}
    >
      <Box sx={{ maxWidth: 1440, width: '100%', mx: 'auto', py: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 3,
            mb: 3,
            px: { xs: 2.5, sm: 4 },
            py: { xs: 2.5, sm: 3.5 },
            bgcolor: '#142d53',
            color: '#fff',
            backgroundImage:
              'radial-gradient(circle at 88% 18%, rgba(83,165,255,.34), transparent 35%), linear-gradient(120deg, #142747, #1b4777)',
          }}
        >
          <Typography variant="overline" sx={{ color: '#9bd0ff', letterSpacing: '.16em' }}>
            THE INTERACTION LIBRARY
          </Typography>
          <Typography variant="h4" sx={{ mt: 0.5, mb: 1, color: 'inherit' }}>
            UI/UX 용어 살펴보기
          </Typography>
          <Typography sx={{ color: '#d2e4f8', maxWidth: 620 }} variant="body2">
            화면 구성 요소와 UX 개념 {terms.length}가지를 살펴보고 예시를 확인해 보세요.
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
            <Chip
              size="small"
              label={`${terms.length}개 용어`}
              sx={{ bgcolor: 'rgba(255,255,255,.12)', color: '#fff' }}
            />
            <Chip
              size="small"
              label="실전 예시 · 슬라이드"
              sx={{ bgcolor: 'rgba(255,255,255,.12)', color: '#fff' }}
            />
          </Box>
        </Box>
        <Box
          ref={splitRef}
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              md: `minmax(0, ${listWidth}fr) 20px minmax(0, ${100 - listWidth}fr)`,
            },
            rowGap: 3,
            alignItems: 'start',
          }}
        >
          <Box
            sx={{
              minWidth: 0,
              p: { xs: 1.5, sm: 2 },
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              bgcolor: 'background.paper',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                mb: 1.5,
              }}
            >
              <Typography variant="subtitle1">용어 탐색</Typography>
              <Typography variant="caption" color="text.secondary">
                선택하여 자세히 보기
              </Typography>
            </Box>
            <TextField
              fullWidth
              size="small"
              label="용어 검색"
              placeholder="예: 로딩, Spinner"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Box
              sx={{
                display: 'flex',
                gap: 0.75,
                flexWrap: 'nowrap',
                overflowX: 'auto',
                pb: 1,
                mb: 1,
                scrollbarWidth: 'thin',
              }}
            >
              {categories.map((item) => (
                <Chip
                  key={item}
                  label={item}
                  color={item === category ? 'primary' : 'default'}
                  onClick={() => setCategory(item)}
                  variant={item === category ? 'filled' : 'outlined'}
                  sx={{ flexShrink: 0, fontWeight: 600 }}
                />
              ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center', mb: 1.5 }}>
              <Typography variant="body2" color="text.secondary">
                {filtered.length}개 항목 · {chosen.length}개 선택
              </Typography>
              <Button
                size="small"
                onClick={() =>
                  setChosen((current) =>
                    Array.from(new Set([...current, ...filtered.map((item) => item.index)]))
                  )
                }
              >
                검색 결과 전체 선택
              </Button>
              <Button size="small" disabled={!chosen.length} onClick={() => setChosen([])}>
                선택 해제
              </Button>
              <Button size="small" onClick={() => setSlideMode('settings')}>
                설정
              </Button>
              <Button
                size="small"
                variant="contained"
                disabled={!chosen.length}
                onClick={() => setSlideMode('play')}
              >
                ▶ 재생
              </Button>
            </Box>
            <Box
              role="region"
              aria-label="UI/UX 용어 목록"
              tabIndex={0}
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))',
                alignContent: 'start',
                gap: 1.5,
                maxHeight: { xs: '45dvh', md: '55dvh' },
                minHeight: 0,
                overflowY: 'scroll',
                overscrollBehavior: 'contain',
                scrollbarGutter: 'stable',
                pr: 1,
              }}
            >
              {filtered.map(({ term: item, index }) => (
                <Paper
                  key={item[0]}
                  elevation={0}
                  sx={{
                    position: 'relative',
                    borderRadius: 2,
                    transition: 'border-color .15s ease, box-shadow .15s ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                      boxShadow: (theme) => theme.shadows[2],
                    },
                    display: 'flex',
                    alignItems: 'flex-start',
                    border: '1px solid',
                    borderColor: selected === index ? 'primary.main' : 'divider',
                    bgcolor: selected === index ? 'action.selected' : 'background.paper',
                  }}
                >
                  <Checkbox
                    size="small"
                    checked={chosen.includes(index)}
                    onChange={() => toggleChosen(index)}
                    inputProps={{ 'aria-label': `${item[0]} 슬라이드 선택` }}
                  />
                  <Box
                    component="button"
                    type="button"
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                    sx={{
                      border: 0,
                      bgcolor: 'transparent',
                      cursor: 'pointer',
                      textAlign: 'left',
                      flex: 1,
                      minWidth: 0,
                      minHeight: 86,
                      py: 2,
                      pr: 1,
                      color: 'text.primary',
                    }}
                  >
                    <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>
                      {item[2]}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ mt: 0.25, lineHeight: 1.35 }}>
                      {item[0]}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item[1]}
                    </Typography>
                  </Box>
                </Paper>
              ))}
            </Box>
            {!filtered.length && (
              <Typography sx={{ py: 4 }} color="text.secondary">
                검색 결과가 없습니다. 다른 검색어를 입력해 보세요.
              </Typography>
            )}
          </Box>
          <Box
            component="div"
            role="separator"
            aria-label="목록과 예시 너비 조절"
            aria-orientation="vertical"
            aria-valuemin={30}
            aria-valuemax={75}
            aria-valuenow={Math.round(listWidth)}
            tabIndex={0}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              setSplitPosition(event.clientX);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                setSplitPosition(event.clientX);
            }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                setListWidth((value) =>
                  Math.min(75, Math.max(30, value + (event.key === 'ArrowRight' ? 2 : -2)))
                );
              }
            }}
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignSelf: 'stretch',
              minHeight: 400,
              cursor: 'col-resize',
              touchAction: 'none',
              justifyContent: 'center',
              py: 1,
              '&::before': { content: '""', width: 4, borderRadius: 2, bgcolor: 'divider' },
              '&:hover::before, &:focus-visible::before': { bgcolor: 'primary.main' },
            }}
          />
          <Paper
            variant="outlined"
            sx={{
              p: { xs: 2, sm: 3 },
              minWidth: 0,
              borderRadius: 3,
              position: { md: 'sticky' },
              top: 16,
              boxShadow: (theme) => theme.shadows[1],
            }}
          >
            <Chip label={term[2]} size="small" color="primary" sx={{ mb: 2 }} />
            <Typography variant="h5" sx={{ letterSpacing: '-.03em' }}>
              {term[0]}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {term[1]} · {selected + 1} / {terms.length}
            </Typography>
            {selected < baseTerms.length ? (
              <UiUxDemo key={selected} index={selected} />
            ) : selected < baseTerms.length + extraTerms.length ? (
              <UiUxExtraDemo key={selected} index={selected - baseTerms.length} />
            ) : selected < baseTerms.length + extraTerms.length + moreTerms.length ? (
              <UiUxMoreDemo
                key={selected}
                index={selected - baseTerms.length - extraTerms.length}
              />
            ) : (
              <UiUxConceptDemo
                key={selected}
                index={selected - baseTerms.length - extraTerms.length - moreTerms.length}
              />
            )}
            <Typography variant="overline" color="primary.main" sx={{ display: 'block', mt: 3 }}>
              ABOUT THIS PATTERN
            </Typography>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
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
      <UiUxSlideshow
        terms={chosen.map((index) => terms[index])}
        mode={slideMode}
        onClose={() => setSlideMode(null)}
        onPlay={() => setSlideMode('play')}
      />
    </DashboardContent>
  );
}
