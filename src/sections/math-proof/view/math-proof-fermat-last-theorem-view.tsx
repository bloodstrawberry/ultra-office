'use client';

import type { ComponentType } from 'react';
import type { FermatPageId } from '../components/fermat-navigation-context';

import { useRef, useMemo, useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import ListItemButton from '@mui/material/ListItemButton';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import FolderOpenRoundedIcon from '@mui/icons-material/FolderOpenRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import SubdirectoryArrowRightRoundedIcon from '@mui/icons-material/SubdirectoryArrowRightRounded';

import { DashboardContent } from 'src/layouts/dashboard';

import { KatexMath } from 'src/components/katex/katex-math';
import { ResizablePanel, ResizableHandle, ResizablePanelGroup } from 'src/components/resizable';

import { FermatFreyCurve } from '../components/fermat-frey-curve';
import { FermatBasicMath } from '../components/fermat-basic-math';
import { FermatFinalProof } from '../components/fermat-final-proof';
import { FermatIntroduction } from '../components/fermat-introduction';
import { FermatExponentFour } from '../components/fermat-exponent-four';
import { FermatModularForms } from '../components/fermat-modular-forms';
import { FermatRibetTheorem } from '../components/fermat-ribet-theorem';
import { FermatWilesTheorem } from '../components/fermat-wiles-theorem';
import { FermatExponentThree } from '../components/fermat-exponent-three';
import { FermatEllipticCurves } from '../components/fermat-elliptic-curves';
import { FermatExponentReduction } from '../components/fermat-exponent-reduction';
import { FermatModularityLifting } from '../components/fermat-modularity-lifting';
import { FermatGaloisRepresentations } from '../components/fermat-galois-representations';
import { FERMAT_PAGE_META, FermatNavigationContext } from '../components/fermat-navigation-context';
import {
  FermatSubpageSolvableGroups,
  FermatSubpageRingIsomorphism,
  FermatSubpageLevelAndSymmetry,
  FermatSubpageGenusAndModularCurve,
} from '../components/fermat-subpages-late';
import {
  FermatSubpageDiophantine,
  FermatSubpageOmegaAndMod,
  FermatSubpageGcdAndPrimes,
  FermatSubpageRingsAndUnits,
  FermatSubpageInfiniteDescent,
  FermatSubpagePythagoreanFormula,
} from '../components/fermat-subpages-early';
import {
  FermatSubpageFiniteFields,
  FermatSubpageTorsionAndPAdic,
  FermatSubpageGaloisAndMatrices,
  FermatSubpageEllipticCurveGroup,
  FermatSubpageMatricesAndFourier,
  FermatSubpageValuationAndRamification,
  FermatSubpageUniqueFactorizationFailure,
} from '../components/fermat-subpages-mid';

interface FermatPageEntry {
  id: FermatPageId;
  Content: ComponentType;
}

const pageEntries: FermatPageEntry[] = [
  { id: 'ch-0', Content: FermatBasicMath },
  { id: 'ch-1', Content: FermatIntroduction },
  { id: 'ch-1-1', Content: FermatSubpageDiophantine },
  { id: 'ch-2', Content: FermatExponentReduction },
  { id: 'ch-2-1', Content: FermatSubpageGcdAndPrimes },
  { id: 'ch-3', Content: FermatExponentFour },
  { id: 'ch-3-1', Content: FermatSubpagePythagoreanFormula },
  { id: 'ch-3-2', Content: FermatSubpageInfiniteDescent },
  { id: 'ch-4', Content: FermatExponentThree },
  { id: 'ch-4-1', Content: FermatSubpageOmegaAndMod },
  { id: 'ch-4-2', Content: FermatSubpageRingsAndUnits },
  { id: 'ch-5', Content: FermatEllipticCurves },
  { id: 'ch-5-1', Content: FermatSubpageUniqueFactorizationFailure },
  { id: 'ch-5-2', Content: FermatSubpageEllipticCurveGroup },
  { id: 'ch-6', Content: FermatModularForms },
  { id: 'ch-6-1', Content: FermatSubpageMatricesAndFourier },
  { id: 'ch-6-2', Content: FermatSubpageFiniteFields },
  { id: 'ch-7', Content: FermatGaloisRepresentations },
  { id: 'ch-7-1', Content: FermatSubpageGaloisAndMatrices },
  { id: 'ch-7-2', Content: FermatSubpageTorsionAndPAdic },
  { id: 'ch-8', Content: FermatFreyCurve },
  { id: 'ch-8-1', Content: FermatSubpageValuationAndRamification },
  { id: 'ch-9', Content: FermatRibetTheorem },
  { id: 'ch-9-1', Content: FermatSubpageLevelAndSymmetry },
  { id: 'ch-10', Content: FermatModularityLifting },
  { id: 'ch-10-1', Content: FermatSubpageRingIsomorphism },
  { id: 'ch-11', Content: FermatWilesTheorem },
  { id: 'ch-11-1', Content: FermatSubpageSolvableGroups },
  { id: 'ch-12', Content: FermatFinalProof },
  { id: 'ch-12-1', Content: FermatSubpageGenusAndModularCurve },
];

export function MathProofFermatLastTheoremView() {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  const [currentPageId, setCurrentPageId] = useState<FermatPageId>('ch-1');
  const [explorerOpen, setExplorerOpen] = useState(false);
  const readerRef = useRef<HTMLElement | null>(null);

  const navigateTo = useCallback((pageId: FermatPageId) => {
    setCurrentPageId(pageId);
    setExplorerOpen(false);
    if (readerRef.current) {
      readerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const contextValue = useMemo(() => ({ currentPageId, navigateTo }), [currentPageId, navigateTo]);

  const currentIndex = pageEntries.findIndex((entry) => entry.id === currentPageId);
  const activeEntry = pageEntries[currentIndex] ?? pageEntries[0];
  const activeMeta = FERMAT_PAGE_META[activeEntry.id];
  const prevEntry = currentIndex > 0 ? pageEntries[currentIndex - 1] : undefined;
  const nextEntry =
    currentIndex < pageEntries.length - 1 ? pageEntries[currentIndex + 1] : undefined;
  const { Content } = activeEntry;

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
          장 탐색기 (본문 + 기초 하위 페이지)
        </Typography>
      </Box>

      <List disablePadding sx={{ py: 1, px: 1, overflowY: 'auto' }}>
        {pageEntries.map((item) => {
          const meta = FERMAT_PAGE_META[item.id];
          const isSelected = item.id === activeEntry.id;

          return (
            <ListItem disablePadding key={item.id}>
              <ListItemButton
                selected={isSelected}
                aria-current={isSelected ? 'page' : undefined}
                onClick={() => navigateTo(item.id)}
                sx={{
                  alignItems: 'center',
                  gap: 0.75,
                  py: meta.isSubPage ? 0.65 : 0.9,
                  px: 1.25,
                  borderRadius: 1,
                  ml: meta.isSubPage ? 2.75 : 0.5,
                }}
              >
                {meta.isSubPage ? (
                  <SubdirectoryArrowRightRoundedIcon
                    fontSize="small"
                    aria-hidden="true"
                    sx={{ flexShrink: 0, fontSize: 16, color: 'text.secondary' }}
                  />
                ) : (
                  <DescriptionOutlinedIcon
                    fontSize="small"
                    aria-hidden="true"
                    sx={{ flexShrink: 0 }}
                  />
                )}
                <Typography
                  variant="body2"
                  fontWeight={isSelected ? 700 : meta.isSubPage ? 400 : 600}
                  sx={{
                    fontSize: meta.isSubPage ? '0.825rem' : '0.875rem',
                    color: meta.isSubPage && !isSelected ? 'text.secondary' : 'text.primary',
                    wordBreak: 'keep-all',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {meta.code}. {meta.title}
                </Typography>
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  const reader = (
    <Box
      ref={readerRef}
      key={activeEntry.id}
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
          {activeMeta.isSubPage && (
            <Typography
              variant="caption"
              color="primary.main"
              fontWeight={700}
              sx={{ display: 'block', mb: 0.5 }}
            >
              {activeMeta.chapterNumber}장 기초 개념 하위 페이지 (고등 수학 ~ 대학 기초 해설)
            </Typography>
          )}
          <Typography id="fermat-chapter-title" variant="h4" component="h2">
            {activeMeta.code}. {activeMeta.title}
          </Typography>
        </Box>

        <FermatNavigationContext.Provider value={contextValue}>
          <Content />
        </FermatNavigationContext.Provider>

        <Box
          component="nav"
          aria-label="이전 및 다음 페이지 이동"
          sx={{
            mt: 5,
            pt: 3,
            borderTop: 1,
            borderColor: 'divider',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          {prevEntry ? (
            <Button
              variant="outlined"
              color="inherit"
              startIcon={<ArrowBackRoundedIcon />}
              onClick={() => navigateTo(prevEntry.id)}
              sx={{ textAlign: 'left' }}
            >
              이전: {FERMAT_PAGE_META[prevEntry.id].code}. {FERMAT_PAGE_META[prevEntry.id].title}
            </Button>
          ) : (
            <Box />
          )}
          {nextEntry && (
            <Button
              variant="outlined"
              color="primary"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => navigateTo(nextEntry.id)}
              sx={{ textAlign: 'right', ml: 'auto' }}
            >
              다음: {FERMAT_PAGE_META[nextEntry.id].code}. {FERMAT_PAGE_META[nextEntry.id].title}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );

  return (
    <DashboardContent
      sx={{ pt: { xs: 1, lg: 2 }, pb: 0, flex: '1 1 auto', ...(isDesktop && { minHeight: 0 }) }}
    >
      {isDesktop ? (
        <ResizablePanelGroup autoSaveId="fermat-chapters" sx={{ pb: 2 }}>
          <ResizablePanel id="fermat-explorer" defaultSize="25%" minSize="190px" maxSize="40%">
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
                sx: { width: 'min(320px, 88vw)', borderRadius: '0 12px 12px 0' },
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
