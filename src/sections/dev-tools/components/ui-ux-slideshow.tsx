'use client';

import { useState, useEffect } from 'react';

import {
  Box,
  Button,
  Dialog,
  Select,
  MenuItem,
  InputLabel,
  Typography,
  DialogTitle,
  FormControl,
  DialogContent,
  DialogActions,
} from '@mui/material';

import { conceptTerms } from '../data/ui-ux-concept-terms';
import { UiUxConceptVisual } from './ui-ux-concept-visual';

type Term = readonly [string, string, string, string, string, ...string[]];
type Props = {
  terms: readonly Term[];
  mode: 'play' | 'settings' | null;
  onClose: () => void;
  onPlay: () => void;
};

export function UiUxSlideshow({ terms, mode, onClose, onPlay }: Props) {
  const [ratio, setRatio] = useState('16 / 9');
  const [seconds, setSeconds] = useState(5);
  const [font, setFont] = useState('sans');
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (mode === 'play') {
      setPosition(0);
      setElapsed(0);
      setPlaying(true);
      setShowSettings(false);
    }
    if (mode === 'settings') {
      setPlaying(false);
      setShowSettings(true);
    }
    if (!mode) setPlaying(false);
  }, [mode]);
  useEffect(() => {
    if (!playing || mode !== 'play' || showSettings || !terms.length) return undefined;
    const timer = window.setInterval(() => setElapsed((value) => value + 100), 100);
    return () => window.clearInterval(timer);
  }, [playing, mode, showSettings, terms.length]);
  useEffect(() => {
    if (!playing || elapsed < seconds * 1000) return;
    if (position < terms.length - 1) {
      setPosition((value) => value + 1);
      setElapsed(0);
    } else {
      setPlaying(false);
    }
  }, [elapsed, playing, position, seconds, terms.length]);
  const current = terms[Math.min(position, terms.length - 1)];
  const conceptIndex = current ? conceptTerms.findIndex((term) => term[1] === current[1]) : -1;
  const hasComparison = conceptIndex !== -1 && Boolean(current?.[5] && current?.[6]);
  const applied = hasComparison && elapsed >= seconds * 500;
  const cursorProgress = Math.min(1, Math.max(0, elapsed / (seconds * 400)));
  const fonts: Record<string, string> = {
    sans: '"Noto Sans KR", sans-serif',
    serif: '"Noto Serif KR", "Nanum Myeongjo", serif',
    round: '"Nunito Sans", "Noto Sans KR", sans-serif',
    mono: 'monospace',
  };

  return (
    <Dialog
      open={mode !== null}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      aria-labelledby="ui-ux-slideshow-title"
    >
      <DialogTitle id="ui-ux-slideshow-title">
        {showSettings ? '슬라이드 설정' : 'UI/UX 용어 슬라이드'}
      </DialogTitle>
      <DialogContent dividers>
        {showSettings ? (
          <Box sx={{ display: 'grid', gap: 2, pt: 1 }}>
            <FormControl fullWidth size="small">
              <InputLabel id="slide-ratio-label">화면 비율</InputLabel>
              <Select
                labelId="slide-ratio-label"
                label="화면 비율"
                value={ratio}
                onChange={(e) => setRatio(e.target.value)}
              >
                <MenuItem value="1 / 1">1:1 정사각형</MenuItem>
                <MenuItem value="9 / 16">9:16 세로</MenuItem>
                <MenuItem value="16 / 9">16:9 가로</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel id="slide-time-label">자동 넘김 시간</InputLabel>
              <Select
                labelId="slide-time-label"
                label="자동 넘김 시간"
                value={seconds}
                onChange={(e) => setSeconds(Number(e.target.value))}
              >
                {[3, 5, 8, 10, 15, 20, 30, 60].map((n) => (
                  <MenuItem key={n} value={n}>
                    {n}초
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth size="small">
              <InputLabel id="slide-font-label">글꼴</InputLabel>
              <Select
                labelId="slide-font-label"
                label="글꼴"
                value={font}
                onChange={(e) => setFont(e.target.value)}
              >
                <MenuItem value="sans">고딕</MenuItem>
                <MenuItem value="serif">명조</MenuItem>
                <MenuItem value="round">둥근 고딕</MenuItem>
                <MenuItem value="mono">고정폭</MenuItem>
              </Select>
            </FormControl>
          </Box>
        ) : current ? (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{
                aspectRatio: ratio,
                height: ratio === '9 / 16' ? 'min(55dvh, 560px)' : 'auto',
                maxHeight: '55dvh',
                width: ratio === '9 / 16' ? 'auto' : '100%',
                maxWidth: ratio === '1 / 1' ? 'min(55dvh, 560px)' : '100%',
                p: { xs: 2, sm: 4 },
                borderRadius: 2,
                bgcolor: '#f1f6ff',
                color: '#17284a',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                gap: 1.5,
                overflowY: 'auto',
                fontFamily: fonts[font],
                '& *': { fontFamily: 'inherit' },
              }}
            >
              <Typography variant="overline" color="primary">
                {current[2]} · {position + 1} / {terms.length}
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 800, overflowWrap: 'anywhere' }}>
                {current[0]}
              </Typography>
              <Typography variant="subtitle1" sx={{ opacity: 0.7 }}>
                {current[1]}
              </Typography>
              <Typography variant="body1">{current[3]}</Typography>
              {hasComparison ? (
                <Box
                  sx={{
                    position: 'relative',
                    p: 1.5,
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                    color: 'text.primary',
                    flexShrink: 0,
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    color={applied ? 'primary.main' : 'text.secondary'}
                  >
                    {applied ? '적용 후' : '적용 전'}
                  </Typography>
                  <Box
                    sx={{
                      minHeight: 125,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      py: 1,
                      pointerEvents: 'none',
                    }}
                  >
                    <UiUxConceptVisual
                      key={`${position}-${applied}`}
                      index={conceptIndex}
                      applied={Boolean(applied)}
                    />
                  </Box>
                  <Typography variant="caption">{applied ? current[6] : current[5]}</Typography>
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      zIndex: 2,
                      pointerEvents: 'none',
                      fontSize: 32,
                      lineHeight: 1,
                      left: `${82 - 32 * cursorProgress}%`,
                      top: `${70 - 20 * cursorProgress}%`,
                      transform: applied ? 'scale(.85)' : 'scale(1)',
                      filter: 'drop-shadow(0 1px 2px white)',
                      '@media (prefers-reduced-motion: reduce)': { display: 'none' },
                    }}
                  >
                    ↖
                  </Box>
                </Box>
              ) : (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  사용 예: {current[4]}
                </Typography>
              )}
            </Box>
          </Box>
        ) : (
          <Typography>재생할 용어를 선택해 주세요.</Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ flexWrap: 'wrap' }}>
        {showSettings ? (
          <>
            <Button onClick={onClose}>닫기</Button>
            {mode === 'play' ? (
              <Button variant="contained" onClick={() => setShowSettings(false)}>
                돌아가기
              </Button>
            ) : (
              <Button variant="contained" disabled={!terms.length} onClick={onPlay}>
                선택 항목 재생
              </Button>
            )}
          </>
        ) : (
          <>
            <Button onClick={onClose}>닫기</Button>
            <Button
              onClick={() => {
                setPlaying(false);
                setShowSettings(true);
              }}
            >
              설정
            </Button>
            <Button
              disabled={position === 0}
              onClick={() => {
                setPlaying(false);
                setPosition(position - 1);
                setElapsed(0);
              }}
            >
              이전
            </Button>
            <Button
              disabled={!terms.length}
              onClick={() => {
                if (!playing && elapsed >= seconds * 1000) {
                  setPosition(0);
                  setElapsed(0);
                  setPlaying(true);
                } else {
                  setPlaying(!playing);
                }
              }}
            >
              {playing ? '일시정지' : elapsed >= seconds * 1000 ? '다시 재생' : '재생'}
            </Button>
            <Button
              disabled={position >= terms.length - 1}
              onClick={() => {
                setPlaying(false);
                setPosition(position + 1);
                setElapsed(0);
              }}
            >
              다음
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
