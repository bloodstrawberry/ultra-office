import type { WorldSimAlgorithmMode } from '../constants/global_constants';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import LinearProgress from '@mui/material/LinearProgress';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import SkipNextRoundedIcon from '@mui/icons-material/SkipNextRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import DeleteSweepRoundedIcon from '@mui/icons-material/DeleteSweepRounded';

import { COLORS } from '../geometry';
import {
  FOUR_COLOR_MAX_COUNT,
  MIN_WORLD_SIM_SPEED_MS,
  MAX_WORLD_SIM_SPEED_MS,
  WORLD_SIM_SPEED_PRESETS,
  WORLD_SIM_SPEED_SLIDER_STEP_MS,
} from '../constants/global_constants';

export interface WorldFourColorSimulationPanelProps {
  algorithmMode: WorldSimAlgorithmMode;
  onChangeAlgorithmMode: (mode: WorldSimAlgorithmMode) => void;
  isRunning: boolean;
  isCompleted: boolean;
  stepCount: number;
  totalSteps: number;
  backtrackCount: number;
  coloredCount: number;
  totalCountries: number;
  conflictCount: number;
  colorUsageCounts: readonly number[];
  statusMessage: string;
  speedMs: number;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onFillOptimal: () => void;
  onClearAll: () => void;
  onSpeedChange: (speed: number) => void;
}

export function WorldFourColorSimulationPanel({
  algorithmMode,
  onChangeAlgorithmMode,
  isRunning,
  isCompleted,
  stepCount,
  totalSteps,
  backtrackCount,
  coloredCount,
  totalCountries,
  conflictCount,
  colorUsageCounts,
  statusMessage,
  speedMs,
  onTogglePlay,
  onStepForward,
  onFillOptimal,
  onClearAll,
  onSpeedChange,
}: WorldFourColorSimulationPanelProps) {
  const progressPercent =
    totalCountries > 0 ? Math.round((coloredCount / totalCountries) * 100) : 0;
  const distinctColorsUsed = colorUsageCounts.filter((c) => c > 0).length;

  return (
    <Card
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: 2,
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.75,
      }}
    >
      {/* 상단 제목 및 상태 뱃지 */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PublicRoundedIcon color="primary" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={800}>
            전세계 4색 지도 시뮬레이션
          </Typography>
        </Box>
        {coloredCount === totalCountries && conflictCount === 0 && (
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              px: 1,
              py: 0.25,
              borderRadius: 1,
              bgcolor: 'success.lighter',
              color: 'success.dark',
              fontWeight: 700,
              fontSize: '0.75rem',
            }}
          >
            <CheckCircleRoundedIcon fontSize="inherit" />
            4색 완성 ({totalCountries}개국 충돌 0개)
          </Box>
        )}
      </Box>

      {/* 시뮬레이션 알고리즘 모드 선택 */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Typography variant="caption" color="text.secondary" fontWeight={700}>
          시뮬레이션 탐색 방식 선택
        </Typography>
        <ToggleButtonGroup
          exclusive
          size="small"
          value={algorithmMode}
          onChange={(_, val: WorldSimAlgorithmMode | null) => {
            if (val) onChangeAlgorithmMode(val);
          }}
          aria-label="전세계 4색 시뮬레이션 모드"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            '& .MuiToggleButton-root': {
              flex: '1 1 auto',
              fontWeight: 700,
              fontSize: '0.78rem',
              py: 0.6,
            },
          }}
        >
          <ToggleButton value="dsatur4">4색 포화차수 탐색 (DSATUR)</ToggleButton>
          <ToggleButton value="continent4">대륙별 순차 백트래킹</ToggleButton>
          <ToggleButton value="limit3">3색 한계 실험 (왜 4색일까?)</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {/* 재생 · 단계 · 초기화 컨트롤 바 */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 1.25,
          p: 1.25,
          borderRadius: 1.5,
          bgcolor: 'background.neutral',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color={isRunning ? 'warning' : 'primary'}
            size="small"
            startIcon={isRunning ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
            onClick={onTogglePlay}
            sx={{ fontWeight: 700 }}
          >
            {isRunning ? '일시정지' : isCompleted ? '처음부터 다시 재생하기' : '자동 탐색 시작하기'}
          </Button>

          <Tooltip title="한 나라씩 단계별로 색을 칠하며 확인해요" arrow>
            <span>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                disabled={isRunning}
                startIcon={<SkipNextRoundedIcon />}
                onClick={onStepForward}
                sx={{ fontWeight: 700 }}
              >
                한 단계씩 칠하기
              </Button>
            </span>
          </Tooltip>

          <Tooltip title="전세계 176개국을 4색 최적 해답으로 즉시 채워요" arrow>
            <Button
              variant="outlined"
              color="success"
              size="small"
              startIcon={<AutoFixHighRoundedIcon />}
              onClick={onFillOptimal}
              sx={{ fontWeight: 700 }}
            >
              4색 정답 채우기
            </Button>
          </Tooltip>

          <Tooltip title="모든 나라의 색을 지우고 직접 색칠해 봐요" arrow>
            <Button
              variant="text"
              color="inherit"
              size="small"
              startIcon={<DeleteSweepRoundedIcon />}
              onClick={onClearAll}
              sx={{ fontWeight: 600 }}
            >
              모든 색 비우기
            </Button>
          </Tooltip>
        </Box>

        {/* 속도 조절 슬라이더 및 배속 버튼 */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            flexWrap: 'wrap',
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', fontWeight: 700, flexShrink: 0 }}
          >
            채색 속도
          </Typography>
          <Slider
            size="small"
            value={MAX_WORLD_SIM_SPEED_MS - speedMs + MIN_WORLD_SIM_SPEED_MS}
            min={MIN_WORLD_SIM_SPEED_MS}
            max={MAX_WORLD_SIM_SPEED_MS}
            step={WORLD_SIM_SPEED_SLIDER_STEP_MS}
            onChange={(_, val) => {
              const inverted = MAX_WORLD_SIM_SPEED_MS - (val as number) + MIN_WORLD_SIM_SPEED_MS;
              onSpeedChange(inverted);
            }}
            aria-label="시뮬레이션 속도 조절"
            sx={{ flex: '1 1 120px', minWidth: 100 }}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
            {WORLD_SIM_SPEED_PRESETS.map((preset) => {
              const isActive = Math.abs(preset.delayMs - speedMs) < 8;
              return (
                <Button
                  key={preset.label}
                  size="small"
                  color={isActive ? 'primary' : 'inherit'}
                  variant={isActive ? 'contained' : 'outlined'}
                  onClick={() => onSpeedChange(preset.delayMs)}
                  sx={{ minWidth: 32, px: 0.6, py: 0.25, fontSize: '0.6875rem', fontWeight: 700 }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* 전세계 채색 진행률 & 4색 분포 게이지 */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" color="text.secondary" fontWeight={700}>
            채색 진행률 ({coloredCount} / {totalCountries}개국 · {progressPercent}%)
          </Typography>
          <Typography variant="caption" color="text.secondary" fontWeight={700}>
            탐색 {stepCount}/{totalSteps}단계
            {backtrackCount > 0 ? ` · 되돌아가기 ${backtrackCount}회` : ''}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={progressPercent}
          color={conflictCount > 0 ? 'error' : 'primary'}
          sx={{ height: 7, borderRadius: 4 }}
        />
      </Box>

      {/* 핵심 지표 3열 카드 */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 1,
        }}
      >
        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            사용된 색 수
          </Typography>
          <Typography variant="subtitle2" fontWeight={800}>
            {distinctColorsUsed} / {FOUR_COLOR_MAX_COUNT}색
          </Typography>
        </Box>

        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            국경 색상 충돌
          </Typography>
          <Typography
            variant="subtitle2"
            fontWeight={800}
            color={conflictCount > 0 ? 'error.main' : 'success.main'}
          >
            {conflictCount === 0 ? '0개 (안전)' : `${conflictCount}개 충돌`}
          </Typography>
        </Box>

        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            4색 국가 분포
          </Typography>
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.25, flexWrap: 'wrap' }}
          >
            {colorUsageCounts.slice(0, FOUR_COLOR_MAX_COUNT).map((cnt, idx) => (
              <Box
                key={COLORS[idx]}
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.35 }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: COLORS[idx],
                  }}
                />
                <Typography variant="caption" fontWeight={800} sx={{ fontSize: '0.72rem' }}>
                  {cnt}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* 실시간 상태 안내 배너 */}
      <Alert
        severity={
          conflictCount > 0 || algorithmMode === 'limit3'
            ? 'warning'
            : isCompleted
              ? 'success'
              : 'info'
        }
        sx={{
          py: 0.75,
          '& .MuiAlert-message': { width: '100%' },
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {statusMessage}
        </Typography>
      </Alert>
    </Card>
  );
}
