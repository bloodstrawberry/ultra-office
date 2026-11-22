import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import AutoModeRoundedIcon from '@mui/icons-material/AutoModeRounded';
import SkipNextRoundedIcon from '@mui/icons-material/SkipNextRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import SkipPreviousRoundedIcon from '@mui/icons-material/SkipPreviousRounded';

import {
  MIN_SEARCH_SPEED_MS,
  MAX_SEARCH_SPEED_MS,
  SEARCH_SPEED_PRESETS,
  SEARCH_SPEED_SLIDER_STEP_MS,
  type PointAdditionSequenceItem,
} from '../constants/global_constants';

export interface PointAdditionSimulationPanelProps {
  currentStepIndex: number;
  totalSteps: number;
  isRunning: boolean;
  isCompleted: boolean;
  speedMs: number;
  activeItem: PointAdditionSequenceItem | null;
  attemptedColor: number;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export function PointAdditionSimulationPanel({
  currentStepIndex,
  totalSteps,
  isRunning,
  isCompleted,
  speedMs,
  activeItem,
  attemptedColor,
  onTogglePlay,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
}: PointAdditionSimulationPanelProps) {
  const progressPercent = Math.round((currentStepIndex / totalSteps) * 100);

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
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AutoModeRoundedIcon color="primary" fontSize="small" />
          <Typography variant="subtitle1" fontWeight={700}>
            점 추가로 6색 불가 증명 시뮬레이션
          </Typography>
        </Box>
        {isCompleted && (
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
            증명 완료
          </Box>
        )}
      </Box>

      <Typography variant="body2" color="text.secondary">
        재생 버튼을 누르면 평면에 점을 하나씩 추가하며 단위거리 변을 연결해요. 마지막 중심점 Z가
        추가되었을 때 왜 6색으로 칠할 수 없는지 눈으로 직접 확인해 보세요.
      </Typography>

      {/* 단계 프로그레스 바 */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" fontWeight={700} color="text.secondary">
            진행 단계: {currentStepIndex} / {totalSteps}단계
          </Typography>
          <Typography variant="caption" fontWeight={700} color="primary.main">
            {progressPercent}%
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={progressPercent}
          sx={{ height: 6, borderRadius: 3 }}
        />
      </Box>

      {/* 컨트롤 버튼 & 속도 바 */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          p: 1.25,
          borderRadius: 1.5,
          bgcolor: 'background.neutral',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color={isRunning ? 'warning' : 'primary'}
            size="small"
            startIcon={isRunning ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
            onClick={onTogglePlay}
            sx={{ minWidth: 96, fontWeight: 700 }}
          >
            {isRunning ? '일시정지' : isCompleted ? '다시 시작' : '시뮬레이션 재생'}
          </Button>

          <Tooltip title="이전 단계로 되돌리기" arrow>
            <span>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                disabled={isRunning || currentStepIndex <= 0}
                startIcon={<SkipPreviousRoundedIcon />}
                onClick={onStepBackward}
              >
                이전
              </Button>
            </span>
          </Tooltip>

          <Tooltip title="다음 점 하나 추가하기" arrow>
            <span>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                disabled={isRunning || isCompleted}
                startIcon={<SkipNextRoundedIcon />}
                onClick={onStepForward}
              >
                다음 점
              </Button>
            </span>
          </Tooltip>

          <Tooltip title="처음 상태로 초기화" arrow>
            <Button
              variant="text"
              color="inherit"
              size="small"
              startIcon={<RestartAltRoundedIcon />}
              onClick={onReset}
            >
              초기화
            </Button>
          </Tooltip>
        </Box>

        {/* 속도 제어 */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            minWidth: 190,
            flex: '1 1 190px',
            maxWidth: 300,
          }}
        >
          <Typography
            variant="caption"
            sx={{ color: 'text.secondary', fontWeight: 600, flexShrink: 0 }}
          >
            속도
          </Typography>
          <Slider
            size="small"
            value={MAX_SEARCH_SPEED_MS * 2 - speedMs + MIN_SEARCH_SPEED_MS}
            min={MIN_SEARCH_SPEED_MS}
            max={MAX_SEARCH_SPEED_MS * 2}
            step={SEARCH_SPEED_SLIDER_STEP_MS}
            onChange={(_, val) => {
              const inverted = MAX_SEARCH_SPEED_MS * 2 - (val as number) + MIN_SEARCH_SPEED_MS;
              onSpeedChange(inverted);
            }}
            aria-label="점 추가 속도 조절"
            sx={{ flex: 1 }}
          />
          <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
            {SEARCH_SPEED_PRESETS.slice(0, 4).map((preset) => {
              const targetDelay = preset.delayMs * 4;
              const isActive = Math.abs(targetDelay - speedMs) < 60;
              return (
                <Button
                  key={preset.label}
                  size="small"
                  color={isActive ? 'primary' : 'inherit'}
                  variant={isActive ? 'contained' : 'outlined'}
                  onClick={() => onSpeedChange(targetDelay)}
                  sx={{ minWidth: 32, px: 0.5, py: 0.25, fontSize: '0.6875rem' }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* 현재 단계 상세 안내 카드 */}
      {activeItem ? (
        <Box
          sx={{
            p: 1.5,
            borderRadius: 1.5,
            border: 1,
            borderColor: isCompleted ? 'error.light' : 'divider',
            bgcolor: isCompleted ? 'error.lighter' : 'background.neutral',
            display: 'flex',
            flexDirection: 'column',
            gap: 0.75,
          }}
        >
          <Box
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}
          >
            <Typography
              variant="subtitle2"
              fontWeight={800}
              color={isCompleted ? 'error.dark' : 'text.primary'}
            >
              {activeItem.headline}
            </Typography>
            {activeItem.connectedLabels.length > 0 && (
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                연결된 변:{' '}
                {activeItem.connectedLabels.map((l) => `${activeItem.label}-${l}`).join(', ')}
              </Typography>
            )}
          </Box>
          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
            {activeItem.description}
          </Typography>
          {isCompleted && (
            <Box
              sx={{
                mt: 0.5,
                p: 1,
                borderRadius: 1,
                bgcolor: 'background.paper',
                border: '1px dashed',
                borderColor: 'error.main',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
              }}
            >
              <Typography variant="caption" fontWeight={700} color="error.main">
                실시간 충돌 테스트: {attemptedColor + 1}번 색 시도 중 → 이웃 점과 거리 1 충돌 발생!
              </Typography>
            </Box>
          )}
        </Box>
      ) : (
        <Alert severity="info" sx={{ py: 0.75 }}>
          [시뮬레이션 재생] 버튼이나 [다음 점] 버튼을 누르면 점이 차례대로 추가돼요.
        </Alert>
      )}

      {/* 증명 완료 배너 */}
      {isCompleted && (
        <Alert severity="error" sx={{ '& .MuiAlert-message': { width: '100%' } }}>
          <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 0.5 }}>
            🚫 6색으로는 어떤 방법으로도 칠할 수 없어요!
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
            중심점 Z의 거리 1 원 둘레에 1~6번 색 점(A~F)이 모두 위치하고 있어서, 점 Z에는 어떤 색을
            칠해도 반드시 같은 색의 이웃 점과 충돌해요. 따라서 평면의 단위거리 그래프는 6색으로 칠할
            수 없음이 확실하게 증명돼요!
          </Typography>
        </Alert>
      )}
    </Card>
  );
}
