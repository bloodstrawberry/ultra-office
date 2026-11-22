import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Slider from '@mui/material/Slider';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import SkipNextRoundedIcon from '@mui/icons-material/SkipNextRounded';
import AutoModeRoundedIcon from '@mui/icons-material/AutoModeRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';

import { COLORS, UNCOLORED } from '../geometry';
import {
  MIN_SEARCH_SPEED_MS,
  MAX_SEARCH_SPEED_MS,
  SEARCH_SPEED_PRESETS,
  SEARCH_SPEED_SLIDER_STEP_MS,
} from '../constants/global_constants';

export interface SixColorSearchSimulationPanelProps {
  isRunning: boolean;
  isCompleted: boolean;
  stepCount: number;
  backtrackCount: number;
  currentColor: number;
  statusMessage: string;
  speedMs: number;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

export function SixColorSearchSimulationPanel({
  isRunning,
  isCompleted,
  stepCount,
  backtrackCount,
  currentColor,
  statusMessage,
  speedMs,
  onTogglePlay,
  onStepForward,
  onReset,
  onSpeedChange,
}: SixColorSearchSimulationPanelProps) {
  const currentColorHex =
    currentColor !== UNCOLORED && currentColor >= 0 && currentColor < COLORS.length
      ? COLORS[currentColor]
      : 'transparent';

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
            6색 불가 완전 탐색 시뮬레이션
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
        재생 버튼을 누르면 1~6번 색을 차례로 칠해보며, 어떤 조합으로도 거리 1 충돌을 피할 수 없음을
        완전 탐색(Backtracking)으로 직접 증명해요.
      </Typography>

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
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            color={isRunning ? 'warning' : 'primary'}
            size="small"
            startIcon={isRunning ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
            onClick={onTogglePlay}
            sx={{ minWidth: 100, fontWeight: 700 }}
          >
            {isRunning ? '일시정지' : isCompleted ? '다시 시작' : '탐색 재생'}
          </Button>

          <Tooltip title="한 단계(Step)씩 진행하기" arrow>
            <span>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                disabled={isRunning || isCompleted}
                startIcon={<SkipNextRoundedIcon />}
                onClick={onStepForward}
              >
                한 단계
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
            minWidth: 200,
            flex: '1 1 200px',
            maxWidth: 320,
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
            // 슬라이더는 오른쪽으로 갈수록 빠르도록 (반전 매핑)
            value={MAX_SEARCH_SPEED_MS - speedMs + MIN_SEARCH_SPEED_MS}
            min={MIN_SEARCH_SPEED_MS}
            max={MAX_SEARCH_SPEED_MS}
            step={SEARCH_SPEED_SLIDER_STEP_MS}
            onChange={(_, val) => {
              const inverted = MAX_SEARCH_SPEED_MS - (val as number) + MIN_SEARCH_SPEED_MS;
              onSpeedChange(inverted);
            }}
            aria-label="색칠 속도 조절"
            sx={{ flex: 1 }}
          />
          <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
            {SEARCH_SPEED_PRESETS.map((preset) => {
              const isActive = Math.abs(preset.delayMs - speedMs) < 15;
              return (
                <Button
                  key={preset.label}
                  size="small"
                  color={isActive ? 'primary' : 'inherit'}
                  variant={isActive ? 'contained' : 'outlined'}
                  onClick={() => onSpeedChange(preset.delayMs)}
                  sx={{ minWidth: 32, px: 0.5, py: 0.25, fontSize: '0.6875rem' }}
                >
                  {preset.label}
                </Button>
              );
            })}
          </Box>
        </Box>
      </Box>

      {/* 탐색 상태 계측기 */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' },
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
            탐색 단계 (Step)
          </Typography>
          <Typography variant="subtitle2" fontWeight={800}>
            {stepCount}회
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
            되돌아가기 (Backtrack)
          </Typography>
          <Typography
            variant="subtitle2"
            fontWeight={800}
            color={backtrackCount > 0 ? 'error.main' : 'text.primary'}
          >
            {backtrackCount}회
          </Typography>
        </Box>

        <Box
          sx={{
            p: 1,
            borderRadius: 1.5,
            bgcolor: 'background.neutral',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gridColumn: { xs: 'span 2', sm: 'span 1' },
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography variant="caption" color="text.secondary">
              현재 시도 색상
            </Typography>
            <Typography variant="subtitle2" fontWeight={800}>
              {currentColor !== UNCOLORED ? `${currentColor + 1}번 색` : '대기 중'}
            </Typography>
          </Box>
          {currentColor !== UNCOLORED && (
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                bgcolor: currentColorHex,
                border: '2px solid white',
                boxShadow: 1,
              }}
            />
          )}
        </Box>
      </Box>

      {/* 실시간 상태 안내 배너 */}
      <Alert
        severity={isCompleted ? 'success' : backtrackCount > 0 ? 'warning' : 'info'}
        sx={{
          py: 0.75,
          '& .MuiAlert-message': { width: '100%' },
        }}
      >
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {statusMessage}
        </Typography>
      </Alert>

      {/* 완료 시 증명 해설 */}
      {isCompleted && (
        <Box
          sx={{
            p: 1.5,
            borderRadius: 1.5,
            bgcolor: 'success.lighter',
            color: 'success.darker',
            display: 'flex',
            flexDirection: 'column',
            gap: 0.75,
          }}
        >
          <Typography variant="subtitle2" fontWeight={800}>
            💡 왜 6색으로는 절대 안 될까요?
          </Typography>
          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
            중심 타일과 맞닿은 6개 타일(총 7개)은 서로 간의 거리가 모두 거리 1 범위 안에 들어
            있어서, 임의의 두 타일 사이에도 거리 1인 점이 존재해요 (크기 7의 완전 그래프 K₇). 따라서
            비둘기집의 원리에 의해 6가지 색으로는 최소 한 쌍이 같은 색으로 겹쳐 충돌할 수밖에
            없으며, <strong>반드시 최소 7색이 필요함</strong>이 증명돼요!
          </Typography>
        </Box>
      )}
    </Card>
  );
}
