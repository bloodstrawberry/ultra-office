'use client';

import type { MathArea, MathSchoolLevel, MathCurriculumItem } from '../data/korean-math-curriculum';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import Tabs from '@mui/material/Tabs';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import CalculateRoundedIcon from '@mui/icons-material/CalculateRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { DashboardContent } from 'src/layouts/dashboard';

import { HADWIGER_NELSON_PATH } from 'src/sections/math-challenges/data/math-challenges';

import { BasicMathCard } from '../components/basic-math-card';
import { BasicMathDetailDialog } from '../components/basic-math-detail-dialog';
import { BasicMathInteractiveCalculator } from '../components/basic-math-interactive-calculator';
import {
  MATH_AREAS,
  MATH_LEVELS,
  KOREAN_MATH_CURRICULUM,
} from '../data/korean-math-curriculum';

export function MathProofBasicMathView() {
  const [selectedLevel, setSelectedLevel] = useState<MathSchoolLevel | 'all'>('all');
  const [selectedArea, setSelectedArea] = useState<MathArea | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewTab, setViewTab] = useState<'cards' | 'calculator' | 'flow'>('cards');
  const [activeItem, setActiveItem] = useState<MathCurriculumItem | null>(null);

  // Filtered curriculum items
  const filteredItems = useMemo(() => {
    return KOREAN_MATH_CURRICULUM.filter((item) => {
      // Level filter
      if (selectedLevel !== 'all' && item.level !== selectedLevel) {
        return false;
      }
      // Area filter
      if (selectedArea !== 'all' && item.area !== selectedArea) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(query);
        const matchSummary = item.summary.toLowerCase().includes(query);
        const matchGrade = item.gradeLabel.toLowerCase().includes(query);
        const matchArea = item.areaLabel.toLowerCase().includes(query);
        const matchFormula = item.keyFormula ? item.keyFormula.toLowerCase().includes(query) : false;
        const matchTags = item.tags.some((tag) => tag.toLowerCase().includes(query));

        if (!matchTitle && !matchSummary && !matchGrade && !matchArea && !matchFormula && !matchTags) {
          return false;
        }
      }
      return true;
    });
  }, [selectedLevel, selectedArea, searchQuery]);

  // Counts by level
  const counts = useMemo(() => {
    const elem = KOREAN_MATH_CURRICULUM.filter((i) => i.level === 'elementary').length;
    const mid = KOREAN_MATH_CURRICULUM.filter((i) => i.level === 'middle').length;
    const high = KOREAN_MATH_CURRICULUM.filter((i) => i.level === 'high').length;
    const proofs = KOREAN_MATH_CURRICULUM.filter((i) => i.level === 'proofs').length;
    return { all: KOREAN_MATH_CURRICULUM.length, elem, mid, high, proofs };
  }, []);

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <Box sx={{ flex: 1, minHeight: 0, overflowY: 'auto', pb: { xs: 8, md: 4 }, pr: { md: 0.5 } }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
          {/* Header Banner */}
          <Box
            component="header"
            sx={{
              position: 'relative',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) auto' },
              alignItems: 'center',
              gap: 2,
              px: { xs: 2.5, sm: 4, lg: 5 },
              py: { xs: 3, md: 4 },
              borderRadius: 3,
              bgcolor: '#191b35',
              color: '#f5f3ff',
              backgroundImage:
                'radial-gradient(circle at 85% 110%, #3d3478 0%, transparent 55%), radial-gradient(circle at 10% 20%, #202b52 0%, transparent 40%)',
              border: 1,
              borderColor: 'rgba(255,255,255,0.08)',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#cdc1fb' }}>
                <AccountTreeRoundedIcon fontSize="small" aria-hidden="true" />
                <Typography fontWeight={700} variant="body2">
                  기초수학
                </Typography>
              </Box>
              <Typography
                component="h1"
                sx={{
                  fontWeight: 850,
                  fontSize: 'clamp(1.75rem, 3.5vw, 3rem)',
                  letterSpacing: '-0.035em',
                  lineHeight: 1.15,
                }}
              >
                대한민국 초·중·고 수학 & 증명 총정리
              </Typography>
              <Typography sx={{ color: '#d8d2f5', maxWidth: 760, fontSize: '0.95rem', lineHeight: 1.6 }}>
                초등학교 1~6학년 자연수와 도형 기초부터 중학교 수체계·함수·피타고라스, 고등학교 공통수학·수I·수II·미적분·기하·확통, 그리고 페르마의 마지막 정리와 4색 문제로 이어지는 <strong>수학 증명의 계통 원리</strong>를 한곳에서 체계적으로 조망합니다.
              </Typography>

              {/* Sub-proof links */}
              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ pt: 1, gap: 1 }}>
                <Button
                  component={RouterLink}
                  href={HADWIGER_NELSON_PATH}
                  size="small"
                  variant="outlined"
                  sx={{ color: '#e7e2fa', borderColor: 'rgba(255,255,255,0.3)', '&:hover': { borderColor: '#fff' } }}
                >
                  Hadwiger–Nelson 평면 색칠 →
                </Button>
                <Button
                  component={RouterLink}
                  href={paths.mathProof.fourColor}
                  size="small"
                  variant="outlined"
                  sx={{ color: '#e7e2fa', borderColor: 'rgba(255,255,255,0.3)', '&:hover': { borderColor: '#fff' } }}
                >
                  지도 4색 정리 시뮬레이터 →
                </Button>
                <Button
                  component={RouterLink}
                  href={paths.mathChallenges.root}
                  size="small"
                  variant="outlined"
                  sx={{ color: '#e7e2fa', borderColor: 'rgba(255,255,255,0.3)', '&:hover': { borderColor: '#fff' } }}
                >
                  수학 난제 →
                </Button>
                <Button
                  component={RouterLink}
                  href={paths.mathProof.provedTheorems}
                  size="small"
                  variant="outlined"
                  sx={{ color: '#e7e2fa', borderColor: 'rgba(255,255,255,0.3)', '&:hover': { borderColor: '#fff' } }}
                >
                  증명된 정리 →
                </Button>
                <Button
                  component={RouterLink}
                  href={paths.mathProof.fermatLastTheorem}
                  size="small"
                  variant="outlined"
                  sx={{ color: '#e7e2fa', borderColor: 'rgba(255,255,255,0.3)', '&:hover': { borderColor: '#fff' } }}
                >
                  페르마의 마지막 정리 전체 증명 →
                </Button>
              </Stack>
            </Box>

            {/* Quick Stat Counter Cards */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 1.5,
                p: 2,
                borderRadius: 2.5,
                bgcolor: 'rgba(0, 0, 0, 0.25)',
                backdropFilter: 'blur(8px)',
                border: 1,
                borderColor: 'rgba(255, 255, 255, 0.12)',
                minWidth: { sm: 260 },
              }}
            >
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="caption" sx={{ color: '#cdc1fb' }}>
                  초등 기초
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {counts.elem}개
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="caption" sx={{ color: '#cdc1fb' }}>
                  중등 완성
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {counts.mid}개
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="caption" sx={{ color: '#cdc1fb' }}>
                  고등 심화
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>
                  {counts.high}개
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center', p: 1 }}>
                <Typography variant="caption" sx={{ color: '#cdc1fb' }}>
                  증명 테크닉
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#fcd34d' }}>
                  {counts.proofs}선
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Navigation Tabs (개념 카드 / 공식 실습기 / 계통도) */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'stretch', md: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              borderBottom: 1,
              borderColor: 'divider',
              pb: 1,
            }}
          >
            <Tabs
              value={viewTab}
              onChange={(_, val) => setViewTab(val)}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="화면 모드 선택"
              sx={{
                '& .MuiTab-root': {
                  minHeight: 48,
                  fontWeight: 700,
                  fontSize: '0.95rem',
                },
              }}
            >
              <Tab
                value="cards"
                icon={<MenuBookRoundedIcon fontSize="small" />}
                iconPosition="start"
                label="교육과정 개념 & 공식 아카이브"
              />
              <Tab
                value="calculator"
                icon={<CalculateRoundedIcon fontSize="small" />}
                iconPosition="start"
                label="인터랙티브 공식 실습기"
              />
              <Tab
                value="flow"
                icon={<AccountTreeRoundedIcon fontSize="small" />}
                iconPosition="start"
                label="초·중·고 수학 계통도 (Roadmap)"
              />
            </Tabs>
          </Box>

          {/* VIEW TAB 1: CARDS ARCHIVE */}
          {viewTab === 'cards' && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {/* Level Filter Tabs */}
              <Tabs
                value={selectedLevel}
                onChange={(_, val) => setSelectedLevel(val)}
                variant="scrollable"
                scrollButtons="auto"
                sx={{
                  bgcolor: 'background.paper',
                  borderRadius: 2,
                  p: 0.5,
                  border: 1,
                  borderColor: 'divider',
                  minHeight: 48,
                }}
              >
                {MATH_LEVELS.map((lvl) => (
                  <Tab
                    key={lvl.key}
                    value={lvl.key}
                    label={`${lvl.label} (${lvl.key === 'all' ? counts.all : counts[lvl.key === 'elementary' ? 'elem' : lvl.key === 'middle' ? 'mid' : lvl.key === 'high' ? 'high' : 'proofs']})`}
                    sx={{ fontWeight: 700 }}
                  />
                ))}
              </Tabs>

              {/* Area Filter Chips and Search Bar */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  gap: 2,
                  justifyContent: 'space-between',
                  alignItems: { xs: 'stretch', md: 'center' },
                }}
              >
                {/* Area Chips */}
                <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 0.75 }}>
                  <Chip
                    label="모든 영역"
                    clickable
                    color={selectedArea === 'all' ? 'primary' : 'default'}
                    variant={selectedArea === 'all' ? 'filled' : 'outlined'}
                    onClick={() => setSelectedArea('all')}
                    sx={{ fontWeight: selectedArea === 'all' ? 700 : 500 }}
                  />
                  {MATH_AREAS.map((a) => (
                    <Chip
                      key={a.key}
                      label={a.label}
                      clickable
                      color={selectedArea === a.key ? a.color : 'default'}
                      variant={selectedArea === a.key ? 'filled' : 'outlined'}
                      onClick={() => setSelectedArea(a.key)}
                      sx={{ fontWeight: selectedArea === a.key ? 700 : 500 }}
                    />
                  ))}
                </Stack>

                {/* Search Bar */}
                <TextField
                  size="small"
                  placeholder="개념, 공식, 용어, 태그 검색 (예: 피타고라스, 근의 공식, 귀류법)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                      </InputAdornment>
                    ),
                    endAdornment: searchQuery ? (
                      <InputAdornment position="end">
                        <Button
                          size="small"
                          onClick={() => setSearchQuery('')}
                          sx={{ minWidth: 'auto', p: 0.5 }}
                        >
                          <ClearRoundedIcon fontSize="small" />
                        </Button>
                      </InputAdornment>
                    ) : null,
                  }}
                  sx={{ minWidth: { xs: '100%', md: 360 } }}
                />
              </Box>

              {/* Result Count and Reset */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  총 <strong>{filteredItems.length}</strong>개의 수학 개념 및 증명 항목
                </Typography>
                {(selectedLevel !== 'all' || selectedArea !== 'all' || searchQuery) && (
                  <Button
                    size="small"
                    color="secondary"
                    onClick={() => {
                      setSelectedLevel('all');
                      setSelectedArea('all');
                      setSearchQuery('');
                    }}
                  >
                    필터 전체 초기화
                  </Button>
                )}
              </Box>

              {/* Card Grid */}
              {filteredItems.length > 0 ? (
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                      xs: 'minmax(0, 1fr)',
                      sm: 'repeat(2, minmax(0, 1fr))',
                      lg: 'repeat(3, minmax(0, 1fr))',
                    },
                    gap: 2.5,
                  }}
                >
                  {filteredItems.map((item) => (
                    <BasicMathCard key={item.id} item={item} onSelect={(selected) => setActiveItem(selected)} />
                  ))}
                </Box>
              ) : (
                <Card
                  sx={{
                    p: 6,
                    textAlign: 'center',
                    borderRadius: 2,
                    border: 1,
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>
                    조건에 맞는 수학 개념을 찾을 수 없습니다.
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.disabled', mb: 2 }}>
                    검색어를 변경하거나 필터를 초기화해 보세요.
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setSelectedLevel('all');
                      setSelectedArea('all');
                      setSearchQuery('');
                    }}
                  >
                    전체 목록 보기
                  </Button>
                </Card>
              )}
            </Box>
          )}

          {/* VIEW TAB 2: INTERACTIVE CALCULATOR */}
          {viewTab === 'calculator' && <BasicMathInteractiveCalculator />}

          {/* VIEW TAB 3: CURRICULUM ROADMAP FLOW */}
          {viewTab === 'flow' && (
            <Card sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 2, border: 1, borderColor: 'divider' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                초·중·고 수학에서 고등 수학증명으로 이어지는 연결 계통도
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.6 }}>
                수학은 단절된 암기 과목이 아닌, 초등의 사칙연산과 구체적 도형에서 출발하여 중등의 추상적 문자와 논증 기하, 고등의 해석학(미적분)과 대수학을 거쳐 마침내 현대 수학의 위대한 증명(페르마의 마지막 정리, 4색 문제)으로 완성되는 연속적인 논리 체계입니다.
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {/* 1단계: 초등 */}
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(33, 150, 243, 0.08)' : '#f0f7ff',
                    borderLeft: 4,
                    borderColor: 'primary.main',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip label="1단계: 초등 수학 (직관과 연산의 토대)" color="primary" size="small" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                      수 감각, 사칙계산, 분수·소수와 평면·입체도형
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ lineHeight: 1.65 }}>
                    자연수의 덧셈·곱셈 성질(교환·분배법칙), 약수와 배수(최대공약수/최소공배수), 분수의 덧셈과 나눗셈, 비와 비율, 다각형의 넓이와 원주율(π).
                    이 단계에서 체득한 등적변형(도형 자르고 붙이기)과 나눗셈 원리는 이후 정수론과 구분구적법의 기초 직관이 됩니다.
                  </Typography>
                </Box>

                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>↓</Box>

                {/* 2단계: 중등 */}
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(156, 39, 176, 0.08)' : '#faf5ff',
                    borderLeft: 4,
                    borderColor: 'secondary.main',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip label="2단계: 중등 수학 (문자의 추상화와 논증 기하)" color="secondary" size="small" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                      정수·유리수·실수 체계 완성, 일·이차방정식, 함수와 피타고라스
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ lineHeight: 1.65 }}>
                    소인수분해와 산술의 기본정리, 음수와 무리수(√), 문자의 사용과 일차·이차방정식(근의 공식), 일차·이차함수와 좌표평면, 삼각형의 외심·내심·무게중심, 도형의 닮음과 피타고라스 정리(a² + b² = c²), 원주각의 성질.
                    연역적 증명의 방법론(합동과 닮음 증명)을 처음으로 배우며, 피타고라스 정리로부터 페르마 방정식(aⁿ + bⁿ = cⁿ)에 대한 호기심이 출발합니다.
                  </Typography>
                </Box>

                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>↓</Box>

                {/* 3단계: 고등 */}
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(76, 175, 80, 0.08)' : '#f0fdf4',
                    borderLeft: 4,
                    borderColor: 'success.main',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip label="3단계: 고등 수학 (해석학과 구조 대수학의 심화)" color="success" size="small" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                      복소수, 지수·로그, 삼각함수, 수열, 미분과 적분학의 기본정리(FTC)
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ lineHeight: 1.65 }}>
                    나머지정리와 인수분해, 복소수(i²=-1), 좌표기하(점과 직선 사이 거리), 절대부등식(산술-기하, 코시-슈바르츠), 지수·로그함수와 밑변환 공식, 사인·코사인법칙, 등차·등비수열과 수학적 귀납법, 함수의 극한과 연속(사잇값 정리), 도함수와 평균값 정리, 미적분학의 기본정리(FTC: 넓이와 미분의 역연산), 순열과 조합, 정규분포, 벡터의 내적.
                    연속적인 변화를 다루는 미적분과 이산적인 패턴을 다루는 수열 및 증명 기법이 확립됩니다.
                  </Typography>
                </Box>

                <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>↓</Box>

                {/* 4단계: 수학 증명과 난제 */}
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: 2,
                    bgcolor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(255, 152, 0, 0.08)' : '#fffbeb',
                    borderLeft: 4,
                    borderColor: 'warning.main',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip label="4단계: 수학 증명과 난제" color="warning" size="small" />
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>
                      귀류법, 무한 강하법, 4색 문제, Hadwiger-Nelson, 페르마의 마지막 정리
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ lineHeight: 1.65, mb: 2 }}>
                    초등의 약수/배수와 피타고라스 수는 페르마의 무한 강하법과 타원곡선으로 발전하고, 중등의 다각형 내각과 평면 분할은 지도 4색 정리 및 그래프 채색 불변량으로 이어지며, 고등의 수학적 귀납법과 비둘기집 원리는 평면 색칠수(Hadwiger-Nelson)의 하한과 상한을 좁히는 핵심 무기가 됩니다.
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                    <Button
                      component={RouterLink}
                      href={paths.mathProof.fermatLastTheorem}
                      variant="contained"
                      color="secondary"
                      size="small"
                    >
                      페르마의 마지막 정리 전체 증명 보러가기
                    </Button>
                    <Button
                      component={RouterLink}
                      href={paths.mathProof.fourColor}
                      variant="contained"
                      color="info"
                      size="small"
                    >
                      지도 4색 정리 탐구하러 가기
                    </Button>
                    <Button
                      component={RouterLink}
                      href={HADWIGER_NELSON_PATH}
                      variant="contained"
                      color="primary"
                      size="small"
                    >
                      Hadwiger–Nelson 평면 채색 탐구
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Card>
          )}
        </Box>
      </Box>

      {/* Detail Dialog */}
      <BasicMathDetailDialog
        item={activeItem}
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
      />
    </DashboardContent>
  );
}
