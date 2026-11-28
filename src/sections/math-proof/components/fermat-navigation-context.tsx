'use client';

import type { ReactNode } from 'react';

import { useContext, createContext } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

export type FermatPageId =
  | 'ch-0'
  | 'ch-1'
  | 'ch-1-1'
  | 'ch-2'
  | 'ch-2-1'
  | 'ch-3'
  | 'ch-3-1'
  | 'ch-3-2'
  | 'ch-4'
  | 'ch-4-1'
  | 'ch-4-2'
  | 'ch-5'
  | 'ch-5-1'
  | 'ch-5-2'
  | 'ch-6'
  | 'ch-6-1'
  | 'ch-6-2'
  | 'ch-7'
  | 'ch-7-1'
  | 'ch-7-2'
  | 'ch-8'
  | 'ch-8-1'
  | 'ch-9'
  | 'ch-9-1'
  | 'ch-10'
  | 'ch-10-1'
  | 'ch-11'
  | 'ch-11-1'
  | 'ch-12'
  | 'ch-12-1';

export interface FermatPageMeta {
  id: FermatPageId;
  code: string;
  title: string;
  chapterNumber: number;
  isSubPage: boolean;
  summary?: string;
}

export const FERMAT_PAGE_META: Record<FermatPageId, FermatPageMeta> = {
  'ch-0': {
    id: 'ch-0',
    code: '0장',
    title: '기초수학 (기호·용어 총정리)',
    chapterNumber: 0,
    isSubPage: false,
    summary:
      'gcd, mod, 약수 기호(d | a), 수 체계(ℤ, ℚ, 𝔽_p, ℤ_p), 행렬(GL₂, Tr, det) 등 기초 기호와 용어 사전',
  },
  'ch-1': {
    id: 'ch-1',
    code: '1장',
    title: '정의와 소개',
    chapterNumber: 1,
    isSubPage: false,
  },
  'ch-1-1': {
    id: 'ch-1-1',
    code: '1-1',
    title: '디오판토스 방정식과 귀류법 기초',
    chapterNumber: 1,
    isSubPage: true,
    summary: '정수 해를 구하는 방정식의 특징과 반례를 가정해 모순을 이끌어내는 귀류법의 원리',
  },
  'ch-2': {
    id: 'ch-2',
    code: '2장',
    title: '원시해와 지수 줄이기',
    chapterNumber: 2,
    isSubPage: false,
  },
  'ch-2-1': {
    id: 'ch-2-1',
    code: '2-1',
    title: '최대공약수, 서로소, 산술의 기본정리',
    chapterNumber: 2,
    isSubPage: true,
    summary: '쌍마다 서로소의 뜻, 유일 소인수분해(산술의 기본정리), 유클리드 보조정리',
  },
  'ch-3': {
    id: 'ch-3',
    code: '3장',
    title: '지수 4의 증명과 무한강하법',
    chapterNumber: 3,
    isSubPage: false,
  },
  'ch-3-1': {
    id: 'ch-3-1',
    code: '3-1',
    title: '원시 피타고라스 수 공식의 유도',
    chapterNumber: 3,
    isSubPage: true,
    summary: 'a² + b² = c²의 모든 원시해가 왜 m² − n², 2mn, m² + n² 꼴로 표현되는지 단계별 유도',
  },
  'ch-3-2': {
    id: 'ch-3-2',
    code: '3-2',
    title: '자연수의 정렬 원리와 무한강하법',
    chapterNumber: 3,
    isSubPage: true,
    summary: '수학적 귀납법과 자연수의 정렬 원리, 페르마의 무한강하법이 작동하는 논리 구조',
  },
  'ch-4': {
    id: 'ch-4',
    code: '4장',
    title: '지수 3의 증명과 아이젠슈타인 정수',
    chapterNumber: 4,
    isSubPage: false,
  },
  'ch-4-1': {
    id: 'ch-4-1',
    code: '4-1',
    title: '복소수 세제곱근 ω와 합동식(mod) 기초',
    chapterNumber: 4,
    isSubPage: true,
    summary: '방정식 t² + t + 1 = 0의 허근 ω의 기하학적 의미와 나머지 연산(합동식)의 사칙연산',
  },
  'ch-4-2': {
    id: 'ch-4-2',
    code: '4-2',
    title: '정수환, 단원(Unit), 노름(Norm)의 뜻',
    chapterNumber: 4,
    isSubPage: true,
    summary: '확장된 수 체계에서 역수를 갖는 단원, 크기를 재는 노름, 소수의 분해 개념',
  },
  'ch-5': {
    id: 'ch-5',
    code: '5장',
    title: '타원곡선과 준안정성',
    chapterNumber: 5,
    isSubPage: false,
  },
  'ch-5-1': {
    id: 'ch-5-1',
    code: '5-1',
    title: '유일 소인수분해의 실패와 쿠머의 이상수',
    chapterNumber: 5,
    isSubPage: true,
    summary: 'ℤ[√−5] 등의 수 체계에서 소인수분해가 유일하지 않은 구체적 예시와 아이디얼의 등장',
  },
  'ch-5-2': {
    id: 'ch-5-2',
    code: '5-2',
    title: '타원곡선 위 점들의 덧셈과 군(Group) 기초',
    chapterNumber: 5,
    isSubPage: true,
    summary:
      '직선과 타원곡선의 교점을 이용한 점의 덧셈(아벨군), 무한원점, 마디점과 뾰족점의 기하학',
  },
  'ch-6': {
    id: 'ch-6',
    code: '6장',
    title: '모듈러 형식과 타원곡선의 모듈러성',
    chapterNumber: 6,
    isSubPage: false,
  },
  'ch-6-1': {
    id: 'ch-6-1',
    code: '6-1',
    title: '복소상반평면, 2×2 행렬 변환과 푸리에 급수',
    chapterNumber: 6,
    isSubPage: true,
    summary: '행렬식이 1인 정수 행렬 SL₂(ℤ), 분수선형변환, 주기함수와 q = e^(2πiτ) 급수 전개',
  },
  'ch-6-2': {
    id: 'ch-6-2',
    code: '6-2',
    title: '유한체 𝔽_ℓ 위의 방정식과 하세 부등식',
    chapterNumber: 6,
    isSubPage: true,
    summary: '소수 ℓ로 나눈 나머지 세계(유한체)에서 사칙연산과 방정식의 해 개수를 세는 원리',
  },
  'ch-7': {
    id: 'ch-7',
    code: '7장',
    title: '갈루아 표현과 잔여 표현',
    chapterNumber: 7,
    isSubPage: false,
  },
  'ch-7-1': {
    id: 'ch-7-1',
    code: '7-1',
    title: '갈루아 군, 행렬 표현, 대각합과 기약성',
    chapterNumber: 7,
    isSubPage: true,
    summary: '방정식 근의 대칭성(갈루아 군)을 2×2 행렬로 나타내는 방법, 대각합(Trace), 기약과 가약',
  },
  'ch-7-2': {
    id: 'ch-7-2',
    code: '7-2',
    title: '비틀림점 E[p], p-진 정수 ℤ_p와 프로베니우스',
    chapterNumber: 7,
    isSubPage: true,
    summary:
      'p번 더해 항등원이 되는 비틀림점, p의 거듭제곱 나머지를 이어 붙인 p-진 정수, 프로베니우스 사상',
  },
  'ch-8': {
    id: 'ch-8',
    code: '8장',
    title: '페르마 방정식에서 프레이 곡선으로',
    chapterNumber: 8,
    isSubPage: false,
  },
  'ch-8-1': {
    id: 'ch-8-1',
    code: '8-1',
    title: '소인수 지수 v_ℓ와 분기(Ramification)의 뜻',
    chapterNumber: 8,
    isSubPage: true,
    summary: '소수 ℓ이 곱해진 개수를 세는 부치 v_ℓ, 최소 판별식의 2^(−8) 유도, 비분기 표현의 직관',
  },
  'ch-9': {
    id: 'ch-9',
    code: '9장',
    title: '리베의 정리와 레벨 낮추기',
    chapterNumber: 9,
    isSubPage: false,
  },
  'ch-9-1': {
    id: 'ch-9-1',
    code: '9-1',
    title: '모듈러 형식의 레벨(Level)과 대칭성의 크기',
    chapterNumber: 9,
    isSubPage: true,
    summary:
      '왜 레벨 N이 작아질수록 대칭 조건이 까다로워져 모듈러 형식이 존재하기 어려워지는지 설명',
  },
  'ch-10': {
    id: 'ch-10',
    code: '10장',
    title: '모듈러성 올림과 테일러–와일스 방법',
    chapterNumber: 10,
    isSubPage: false,
  },
  'ch-10-1': {
    id: 'ch-10-1',
    code: '10-1',
    title: '환의 동형사상(R ≅ 𝕋)과 패칭(Patching)의 직관',
    chapterNumber: 10,
    isSubPage: true,
    summary: '전사 함수와 일대일 대응(동형사상), 변형환과 헤케 환의 크기를 비교해 일치시키는 원리',
  },
  'ch-11': {
    id: 'ch-11',
    code: '11장',
    title: '와일스의 정리와 준안정 타원곡선의 모듈러성',
    chapterNumber: 11,
    isSubPage: false,
  },
  'ch-11-1': {
    id: 'ch-11-1',
    code: '11-1',
    title: '4차·5차 방정식의 근의 공식과 가해군(S₄ vs A₅)',
    chapterNumber: 11,
    isSubPage: true,
    summary:
      '4차 방정식은 근의 공식이 있고 5차 방정식은 없는 이유(가해군)가 왜 p=3과 p=5의 차이를 만드는지 설명',
  },
  'ch-12': {
    id: 'ch-12',
    code: '12장',
    title: '최종 증명과 프레이 곡선의 모순',
    chapterNumber: 12,
    isSubPage: false,
  },
  'ch-12-1': {
    id: 'ch-12-1',
    code: '12-1',
    title: '리만 곡면의 종수(구멍 개수)와 모듈러 곡선 X₀(2)',
    chapterNumber: 12,
    isSubPage: true,
    summary:
      '구면(g=0)과 도넛(g=1)의 위상적 구멍 개수(종수)가 모듈러 형식 공간의 차원과 같아지는 이유',
  },
};

interface FermatNavigationContextValue {
  currentPageId: FermatPageId;
  navigateTo: (pageId: FermatPageId) => void;
}

export const FermatNavigationContext = createContext<FermatNavigationContextValue>({
  currentPageId: 'ch-1',
  navigateTo: () => {},
});

export function useFermatNavigation() {
  return useContext(FermatNavigationContext);
}

interface FermatLinkProps {
  to: FermatPageId;
  children: ReactNode;
}

export function FermatLink({ to, children }: FermatLinkProps) {
  const { navigateTo } = useFermatNavigation();
  const target = FERMAT_PAGE_META[to];

  return (
    <Link
      component="button"
      type="button"
      onClick={() => navigateTo(to)}
      title={`${target.code}. ${target.title} 페이지로 이동`}
      sx={{
        display: 'inline',
        p: 0,
        m: 0,
        border: 0,
        bgcolor: 'transparent',
        font: 'inherit',
        fontWeight: 700,
        color: 'primary.main',
        textAlign: 'baseline',
        verticalAlign: 'baseline',
        textDecoration: 'underline',
        textDecorationStyle: 'dotted',
        textUnderlineOffset: '0.22em',
        cursor: 'pointer',
        '&:hover': {
          color: 'primary.dark',
          textDecorationStyle: 'solid',
        },
      }}
    >
      {children}
    </Link>
  );
}

interface FermatSubpageCardsProps {
  subpageIds: FermatPageId[];
}

export function FermatSubpageCards({ subpageIds }: FermatSubpageCardsProps) {
  const { navigateTo } = useFermatNavigation();

  return (
    <Box
      component="aside"
      aria-label="이 장의 기초 개념 하위 페이지"
      sx={{
        p: 2,
        border: 1,
        borderColor: 'primary.main',
        borderRadius: 2,
        bgcolor: 'background.neutral',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <MenuBookRoundedIcon fontSize="small" color="primary" />
        <Typography variant="subtitle2" component="h3">
          기초부터 차근차근 · 이 장의 배경지식 하위 페이지
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary">
        본문 속 파란색 밑줄 링크를 클릭하거나 아래 하위 페이지를 선택하면, 고등학교~대학교 1학년
        수준에서 출발하는 친절한 개념 해설 페이지로 바로 이동합니다. 기호나 약어(gcd, mod 등)가
        궁금할 때는 언제든 <FermatLink to="ch-0">0장. 기초수학 (기호·용어 총정리)</FermatLink>을
        참고하세요.
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            sm: subpageIds.length > 1 ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)',
          },
          gap: 1.25,
        }}
      >
        {subpageIds.map((id) => {
          const meta = FERMAT_PAGE_META[id];
          return (
            <Box
              key={id}
              component="button"
              type="button"
              onClick={() => navigateTo(id)}
              sx={{
                p: 1.5,
                textAlign: 'left',
                border: 1,
                borderColor: 'divider',
                borderRadius: 1.5,
                bgcolor: 'background.paper',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                gap: 0.5,
                transition: 'border-color 0.15s, transform 0.15s',
                '&:hover': {
                  borderColor: 'primary.main',
                },
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1,
                  width: '100%',
                }}
              >
                <Typography variant="subtitle2" color="primary.main">
                  {meta.code}. {meta.title}
                </Typography>
                <LaunchRoundedIcon sx={{ fontSize: 16, color: 'primary.main', flexShrink: 0 }} />
              </Box>
              {meta.summary && (
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                  {meta.summary}
                </Typography>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}

interface FermatBackToChapterProps {
  chapterId: FermatPageId;
  relatedIds?: FermatPageId[];
}

export function FermatBackToChapter({ chapterId, relatedIds = [] }: FermatBackToChapterProps) {
  const { navigateTo } = useFermatNavigation();
  const chapterMeta = FERMAT_PAGE_META[chapterId];

  return (
    <Box
      sx={{
        p: 2,
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.neutral',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
      }}
    >
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
        <Link
          component="button"
          type="button"
          onClick={() => navigateTo(chapterId)}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            fontWeight: 700,
            fontSize: '0.925rem',
            cursor: 'pointer',
          }}
        >
          <ArrowBackRoundedIcon fontSize="small" />
          상위 장으로 돌아가기: {chapterMeta.code}. {chapterMeta.title}
        </Link>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
        <Typography variant="caption" color="text.secondary" fontWeight={700}>
          연관 페이지 바로가기:
        </Typography>
        <FermatLink to="ch-0">0장. 기초수학 (기호·용어 사전)</FermatLink>
        {relatedIds.map((id) => {
          const meta = FERMAT_PAGE_META[id];
          return (
            <FermatLink key={id} to={id}>
              {meta.code}. {meta.title}
            </FermatLink>
          );
        })}
      </Box>
    </Box>
  );
}
