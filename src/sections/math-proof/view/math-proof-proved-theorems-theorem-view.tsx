'use client';

import type { TheoremStudyId } from '../data/proved-theorems';
import type { TheoremChapter } from '../data/theorem-course-types';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import ListItemButton from '@mui/material/ListItemButton';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { getTheoremStudy } from '../data/proved-theorems';
import { TheoremChapterContent } from '../components/theorem-chapter-content';

const ChapterExperiment = dynamic(
  () =>
    import('../components/problem-lab-experiment').then((module) => module.ProblemLabExperiment),
  { loading: () => <Typography role="status">실험 화면을 불러오는 중입니다.</Typography> }
);

const textScales = [0.9, 1, 1.125, 1.25];

export function MathProofProvedTheoremsTheoremView({
  theoremId,
  chapters,
}: {
  theoremId: TheoremStudyId;
  chapters: readonly TheoremChapter[];
}) {
  const problem = getTheoremStudy(theoremId);
  const [current, setCurrent] = useState(0);
  const [contentsOpen, setContentsOpen] = useState(false);
  const [textScale, setTextScale] = useState(1);
  const pageScroll = useRef<HTMLDivElement | null>(null);
  const readerScroll = useRef<HTMLElement | null>(null);
  const chapterHeading = useRef<HTMLHeadingElement | null>(null);
  const titles = [...chapters.map(({ title }) => title), '직접 실험하기'];
  const chapter = chapters[current];

  function goTo(index: number) {
    setCurrent(index);
    setContentsOpen(false);
    pageScroll.current?.scrollTo({ top: 0 });
    readerScroll.current?.scrollTo({ top: 0 });
    chapterHeading.current?.focus({ preventScroll: true });
  }

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box ref={pageScroll} sx={{ flex: 1, minHeight: 0, overflowY: { xs: 'auto', lg: 'hidden' } }}>
        <Box
          sx={{
            maxWidth: 1340,
            mx: 'auto',
            minHeight: 0,
            height: { lg: '100%' },
            pb: { xs: 8, lg: 0 },
            display: 'grid',
            alignItems: { lg: 'start' },
            gridTemplateColumns: { lg: '240px minmax(0, 1fr)' },
            gap: 2,
          }}
        >
          <Stack spacing={1.25} sx={{ minHeight: 0, maxHeight: { lg: '100%' }, minWidth: 0 }}>
            <Button
              component={RouterLink}
              href={paths.mathProof.provedTheorems}
              startIcon={<ArrowBackRoundedIcon />}
              sx={{ alignSelf: 'start' }}
            >
              증명된 정리 목록
            </Button>
            <Button
              variant="outlined"
              startIcon={<MenuBookRoundedIcon />}
              aria-expanded={contentsOpen}
              aria-controls="theorem-chapter-nav"
              onClick={() => setContentsOpen((open) => !open)}
              sx={{ display: { xs: 'inline-flex', lg: 'none' }, justifyContent: 'flex-start' }}
            >
              목차 · {current + 1}/{titles.length}장
            </Button>
            <Card
              component="nav"
              id="theorem-chapter-nav"
              aria-label="장 목차"
              variant="outlined"
              sx={{
                display: { xs: contentsOpen ? 'block' : 'none', lg: 'block' },
                overflowY: 'auto',
                p: 1,
                minHeight: 0,
              }}
            >
              <Typography variant="subtitle2" sx={{ px: 1.25, py: 0.75 }}>
                장 목차
              </Typography>
              <List disablePadding>
                {titles.map((title, index) => (
                  <ListItem disablePadding key={title}>
                    <ListItemButton
                      component="button"
                      selected={index === current}
                      aria-current={index === current ? 'step' : undefined}
                      onClick={() => goTo(index)}
                      sx={{
                        width: '100%',
                        borderRadius: 1,
                        gap: 1,
                        alignItems: 'baseline',
                        color: 'text.primary',
                      }}
                    >
                      <Typography variant="caption" fontWeight={700} sx={{ flexShrink: 0 }}>
                        {index + 1}장
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ wordBreak: 'keep-all', overflowWrap: 'anywhere' }}
                      >
                        {title}
                      </Typography>
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Card>
          </Stack>

          <Box
            component="article"
            ref={readerScroll}
            aria-labelledby="theorem-chapter-title"
            sx={{
              minWidth: 0,
              minHeight: 0,
              height: { lg: '100%' },
              overflowY: { lg: 'auto' },
              scrollbarGutter: { lg: 'stable' },
              pb: { lg: 4 },
            }}
          >
            <Stack spacing={2.5} sx={{ maxWidth: 980, mx: 'auto' }}>
              <Box
                component="header"
                sx={{
                  px: { xs: 2.5, md: 3.5 },
                  py: { xs: 2.75, md: 3.25 },
                  borderRadius: 3,
                  bgcolor: '#2a2645',
                  color: '#f8f6ff',
                  backgroundImage:
                    'radial-gradient(ellipse at 100% 125%, #51417c, transparent 72%)',
                }}
              >
                <Typography variant="body2" color="#e9e1fb" sx={{ mb: 0.5 }}>
                  증명된 정리 · {problem.category}
                </Typography>
                <Typography
                  component="h1"
                  variant="h3"
                  sx={{ fontSize: 'clamp(1.55rem, 3.5vw, 2.45rem)', wordBreak: 'keep-all' }}
                >
                  {problem.title}
                </Typography>
              </Box>
              <Card variant="outlined" sx={{ p: { xs: 2, sm: 2.75, md: 3.25 } }}>
                <Stack spacing={2.5}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    flexWrap="wrap"
                    gap={1.5}
                  >
                    <Typography
                      ref={chapterHeading}
                      id="theorem-chapter-title"
                      component="h2"
                      variant="h5"
                      tabIndex={-1}
                      aria-live="polite"
                      sx={{ wordBreak: 'keep-all' }}
                    >
                      {current + 1}장. {titles[current]}
                    </Typography>
                    {chapter && (
                      <Stack
                        role="group"
                        aria-label="본문 글자 크기"
                        direction="row"
                        alignItems="center"
                        spacing={0.75}
                      >
                        <Button
                          variant="outlined"
                          size="small"
                          aria-label="본문 글자 줄이기"
                          disabled={textScale === 0}
                          onClick={() => setTextScale(textScale - 1)}
                          sx={{ minWidth: 32 }}
                        >
                          −
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          aria-label="본문 글자 키우기"
                          disabled={textScale === textScales.length - 1}
                          onClick={() => setTextScale(textScale + 1)}
                          sx={{ minWidth: 32 }}
                        >
                          +
                        </Button>
                      </Stack>
                    )}
                  </Stack>
                  {chapter ? (
                    <Box sx={{ fontSize: `${textScales[textScale]}rem` }}>
                      <TheoremChapterContent key={current} chapter={chapter} />
                    </Box>
                  ) : theoremId === 'fourColor' ? (
                    <Button
                      component={RouterLink}
                      href={paths.mathProof.fourColor}
                      variant="contained"
                      sx={{ alignSelf: 'start' }}
                    >
                      지도 색칠 실험 열기
                    </Button>
                  ) : (
                    <ChapterExperiment problemId={theoremId} embedded />
                  )}
                  <Link
                    href={problem.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="body2"
                    sx={{ alignSelf: 'start' }}
                  >
                    정리와 증명 자료 ↗
                  </Link>
                </Stack>
              </Card>

              <Stack
                component="nav"
                aria-label="이전 및 다음 장"
                direction="row"
                flexWrap="wrap"
                gap={1}
              >
                {current > 0 && (
                  <Button
                    variant="outlined"
                    startIcon={<ArrowBackRoundedIcon />}
                    onClick={() => goTo(current - 1)}
                  >
                    이전 장
                  </Button>
                )}
                {current < titles.length - 1 && (
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardRoundedIcon />}
                    onClick={() => goTo(current + 1)}
                  >
                    다음 장
                  </Button>
                )}
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Box>
    </DashboardContent>
  );
}
