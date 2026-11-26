'use client';

import type { ComponentType } from 'react';

import { useState } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import ListItemButton from '@mui/material/ListItemButton';
import FolderOpenRoundedIcon from '@mui/icons-material/FolderOpenRounded';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

import { DashboardContent } from 'src/layouts/dashboard';

import { KatexMath } from 'src/components/katex/katex-math';
import { ResizablePanel, ResizableHandle, ResizablePanelGroup } from 'src/components/resizable';

import { FermatIntroduction } from '../components/fermat-introduction';
import { FermatExponentReduction } from '../components/fermat-exponent-reduction';

type Chapter = {
  number: number;
  title: string;
  Content?: ComponentType;
};

const chapters: Chapter[] = [
  { number: 1, title: '정의와 소개', Content: FermatIntroduction },
  { number: 2, title: '원시해와 지수 줄이기', Content: FermatExponentReduction },
  { number: 3, title: '지수 4의 증명과 무한강하법' },
  { number: 4, title: '지수 3의 증명과 아이젠슈타인 정수' },
  { number: 5, title: '타원곡선과 준안정성' },
  { number: 6, title: '모듈러 형식과 타원곡선의 모듈러성' },
  { number: 7, title: '갈루아 표현과 잔여 표현' },
  { number: 8, title: '페르마 방정식에서 프레이 곡선으로' },
  { number: 9, title: '리베의 정리와 레벨 낮추기' },
  { number: 10, title: '모듈러성 올림과 테일러–와일스 방법' },
  { number: 11, title: '와일스의 정리와 준안정 타원곡선의 모듈러성' },
  { number: 12, title: '최종 증명과 프레이 곡선의 모순' },
];

export function MathProofFermatLastTheoremView() {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  const [chapter, setChapter] = useState(chapters[0]);
  const [explorerOpen, setExplorerOpen] = useState(false);
  const { Content } = chapter;

  const explorer = (
    <Box
      component="nav"
      aria-label="장 탐색기"
      sx={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}
    >
      <Box
        sx={{
          px: 2,
          py: 1.75,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <FolderOpenRoundedIcon fontSize="small" color="primary" />
        <Typography variant="subtitle2" component="h2">
          장 탐색기
        </Typography>
      </Box>

      <List disablePadding sx={{ py: 1, px: 1, overflowY: 'auto' }}>
        {chapters.map((item) => (
          <ListItem disablePadding key={item.number}>
            <ListItemButton
              selected={item.number === chapter.number}
              aria-current={item.number === chapter.number ? 'page' : undefined}
              onClick={() => {
                setChapter(item);
                setExplorerOpen(false);
              }}
              sx={{ alignItems: 'center', gap: 1, px: 1.25, borderRadius: 1, ml: 1 }}
            >
              <DescriptionOutlinedIcon fontSize="small" aria-hidden="true" sx={{ flexShrink: 0 }} />
              <Typography
                variant="body2"
                fontWeight={item.number === chapter.number ? 700 : 500}
                sx={{ wordBreak: 'keep-all', overflowWrap: 'anywhere' }}
              >
                {item.number}장. {item.title}
              </Typography>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const reader = (
    <Box
      key={chapter.number}
      component="article"
      aria-labelledby="fermat-chapter-title"
      sx={{
        minWidth: 0,
        minHeight: 0,
        height: { lg: '100%' },
        overflowY: { lg: 'auto' },
        scrollbarGutter: { lg: 'stable' },
      }}
    >
      <Box sx={{ maxWidth: 1000, mx: 'auto', px: { xs: 0, lg: 1 }, pb: { xs: 8, lg: 4 } }}>
        <Box
          component="header"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'minmax(0, 1fr) auto' },
            alignItems: 'center',
            gap: { xs: 2, sm: 3 },
            px: { xs: 2.5, sm: 4 },
            py: { xs: 3, sm: 4 },
            borderRadius: 3,
            color: '#f8f6ff',
            bgcolor: '#25223d',
            backgroundImage: 'radial-gradient(ellipse at 100% 100%, #49367a, transparent 74%)',
          }}
        >
          <Box>
            <Typography variant="body2" sx={{ mb: 1, color: '#e1d7f8', fontWeight: 700 }}>
              수학 증명 · 정수론
            </Typography>
            <Typography
              component="h1"
              variant="h3"
              sx={{ fontSize: 'clamp(1.6rem, 3.1vw, 2.7rem)', wordBreak: 'keep-all' }}
            >
              페르마의 마지막 정리
            </Typography>
          </Box>
          <KatexMath
            math="a^n+b^n=c^n"
            sx={{ px: 0, justifySelf: 'start', fontSize: 'clamp(1rem, 2.5vw, 1.65rem)' }}
          />
        </Box>

        <Box component="header" sx={{ mt: { xs: 3, sm: 4 }, mb: 3 }}>
          <Typography id="fermat-chapter-title" variant="h4" component="h2">
            {chapter.number}장. {chapter.title}
          </Typography>
        </Box>

        {Content && <Content />}
      </Box>
    </Box>
  );

  return (
    <DashboardContent
      sx={{ pt: { xs: 1, lg: 2 }, pb: 0, flex: '1 1 auto', ...(isDesktop && { minHeight: 0 }) }}
    >
      {isDesktop ? (
        <ResizablePanelGroup autoSaveId="fermat-chapters" sx={{ pb: 2 }}>
          <ResizablePanel id="fermat-explorer" defaultSize="23%" minSize="175px" maxSize="38%">
            <Box
              sx={{
                height: '100%',
                border: 1,
                borderColor: 'divider',
                borderRadius: 2,
                bgcolor: 'background.paper',
                overflow: 'hidden',
              }}
            >
              {explorer}
            </Box>
          </ResizablePanel>
          <ResizableHandle tooltipText="장 탐색기 너비 조절" />
          <ResizablePanel id="fermat-reader">{reader}</ResizablePanel>
        </ResizablePanelGroup>
      ) : (
        <>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<FolderOpenRoundedIcon />}
            onClick={() => setExplorerOpen(true)}
            aria-expanded={explorerOpen}
            sx={{ alignSelf: 'flex-start', mb: 2, borderRadius: 1 }}
          >
            장 탐색기
          </Button>
          <Drawer
            anchor="left"
            open={explorerOpen}
            onClose={() => setExplorerOpen(false)}
            slotProps={{
              paper: {
                sx: { width: 'min(300px, 86vw)', borderRadius: '0 12px 12px 0' },
              },
            }}
          >
            {explorer}
          </Drawer>
          {reader}
        </>
      )}
    </DashboardContent>
  );
}
