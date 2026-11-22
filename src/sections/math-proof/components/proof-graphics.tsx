import type { ReactNode, KeyboardEvent } from 'react';
import type { SvgPanZoomInstance } from '../hooks/use-svg-pan-zoom';
import type { Edge, Point, ColorAvailabilitySummary } from '../geometry';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import { alpha } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import RemoveRoundedIcon from '@mui/icons-material/RemoveRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import CloseFullscreenRoundedIcon from '@mui/icons-material/CloseFullscreenRounded';

import { COLORS, UNCOLORED, neighborIndices } from '../geometry';

export const conflictColor = '#e54a50';
export const distanceRegionColor = '#2563eb';
export const safeColor = '#16a34a';

export function activate(event: KeyboardEvent, action: () => void) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    action();
  }
}

export interface ColorPaletteProps {
  count: number;
  selected: number;
  onSelect: (color: number) => void;
  allowErase?: boolean;
  blockedColors?: ReadonlySet<number>;
  excludedColors?: ReadonlySet<number>;
  onExcludedSelect?: (color: number) => void;
  showAvailability?: boolean;
  helperText?: string;
  size?: 'small' | 'medium';
}

export function ColorPalette({
  count,
  selected,
  onSelect,
  allowErase = false,
  blockedColors,
  excludedColors,
  onExcludedSelect,
  showAvailability = false,
  helperText,
  size = 'medium',
}: ColorPaletteProps) {
  const colors = COLORS.slice(0, count);
  const isSmall = size === 'small';
  const buttonDimension = isSmall ? 32 : 44;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: isSmall ? 0.5 : 1 }}>
      <Box
        role="group"
        aria-label="색 팔레트"
        sx={{ display: 'flex', flexWrap: 'wrap', gap: isSmall ? 0.75 : 1, alignItems: 'center' }}
      >
        {colors.map((color, index) => {
          const isSelected = index === selected;
          const isExcluded = excludedColors?.has(index) ?? false;
          const isBlocked = !isExcluded && (blockedColors?.has(index) ?? false);
          const isAvailable = showAvailability && !isExcluded && !isBlocked;

          return (
            <Button
              key={color}
              variant={isSelected ? 'contained' : 'outlined'}
              color="inherit"
              aria-label={`${index + 1}번 색${isExcluded ? ' (영역에서 제외됨)' : isBlocked ? ' (거리 1 이웃과 충돌)' : isAvailable ? ' (사용 가능)' : ''}`}
              aria-pressed={isSelected}
              onClick={() => {
                if (isExcluded) {
                  onExcludedSelect?.(index);
                  return;
                }
                onSelect(index);
              }}
              sx={{
                position: 'relative',
                minWidth: buttonDimension,
                width: buttonDimension,
                minHeight: buttonDimension,
                height: buttonDimension,
                p: 0,
                fontWeight: 800,
                fontSize: isSmall ? '0.8125rem' : '0.95rem',
                color: 'common.white',
                bgcolor: color,
                opacity: isExcluded ? 0.34 : 1,
                border: '2px solid',
                borderStyle: isExcluded ? 'dashed' : 'solid',
                borderColor: isSelected ? 'text.primary' : 'transparent',
                outline: isSelected ? `2px solid ${color}` : 'none',
                outlineOffset: isSmall ? 1 : 2,
                '&:hover': {
                  bgcolor: color,
                  filter: isExcluded ? 'none' : 'brightness(1.12)',
                },
              }}
            >
              {index + 1}
              {isBlocked && (
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    top: isSmall ? -4 : -6,
                    right: isSmall ? -4 : -6,
                    width: isSmall ? 14 : 18,
                    height: isSmall ? 14 : 18,
                    borderRadius: '50%',
                    bgcolor: conflictColor,
                    color: 'common.white',
                    border: '2px solid',
                    borderColor: 'background.paper',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: isSmall ? '0.55rem' : '0.68rem',
                    fontWeight: 900,
                    lineHeight: 1,
                  }}
                >
                  ×
                </Box>
              )}
              {isAvailable && (
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    top: isSmall ? -3 : -5,
                    right: isSmall ? -3 : -5,
                    width: isSmall ? 10 : 14,
                    height: isSmall ? 10 : 14,
                    borderRadius: '50%',
                    bgcolor: safeColor,
                    border: '2px solid',
                    borderColor: 'background.paper',
                  }}
                />
              )}
              {isExcluded && (
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    bottom: isSmall ? -5 : -7,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    px: 0.35,
                    borderRadius: 0.5,
                    bgcolor: 'text.primary',
                    color: 'background.paper',
                    fontSize: isSmall ? '0.5rem' : '0.6rem',
                    fontWeight: 800,
                    lineHeight: 1.35,
                    whiteSpace: 'nowrap',
                  }}
                >
                  제외
                </Box>
              )}
            </Button>
          );
        })}
        {allowErase && (
          <Button
            size="small"
            color="inherit"
            variant={selected === UNCOLORED ? 'contained' : 'outlined'}
            aria-pressed={selected === UNCOLORED}
            onClick={() => onSelect(UNCOLORED)}
            sx={{
              minHeight: buttonDimension,
              px: isSmall ? 1 : 1.5,
              fontSize: isSmall ? '0.75rem' : '0.875rem',
              fontWeight: 700,
            }}
          >
            지우개 (0)
          </Button>
        )}
      </Box>
      {helperText && (
        <Typography variant="caption" color="text.secondary">
          {helperText}
        </Typography>
      )}
    </Box>
  );
}

export interface SelectionInsightCardProps {
  targetLabel: string;
  currentColor: number;
  regionSummary: string;
  availability: ColorAvailabilitySummary;
  globalConflictCount: number;
  deadEndMessage?: string;
  safeMessage?: string;
  extraContent?: ReactNode;
}

export function SelectionInsightCard({
  targetLabel,
  currentColor,
  regionSummary,
  availability,
  globalConflictCount,
  deadEndMessage,
  safeMessage,
  extraContent,
}: SelectionInsightCardProps) {
  const { items, availableColors, blockedColors } = availability;
  const isDeadEnd = availableColors.length === 0;
  const isCurrentConflicting = currentColor !== UNCOLORED && blockedColors.has(currentColor);
  const currentBlockers =
    currentColor >= 0 && currentColor < items.length ? items[currentColor].blockers : [];

  const tone: 'error' | 'warning' | 'success' | 'info' = isDeadEnd
    ? 'error'
    : isCurrentConflicting
      ? 'warning'
      : currentColor !== UNCOLORED && globalConflictCount === 0
        ? 'success'
        : 'info';

  const toneColor =
    tone === 'error'
      ? conflictColor
      : tone === 'warning'
        ? '#d97706'
        : tone === 'success'
          ? safeColor
          : distanceRegionColor;

  const formatBlockers = (blockers: string[]) => {
    if (blockers.length === 0) return '';
    if (blockers.length <= 2) return blockers.join(', ');
    return `${blockers.slice(0, 2).join(', ')} 외 ${blockers.length - 2}`;
  };

  let verdictTitle = '';
  let verdictBody = '';

  if (isDeadEnd) {
    verdictTitle = '아! 이래서 어떤 색을 골라도 충돌해요';
    verdictBody =
      deadEndMessage ??
      `${targetLabel}에서 거리가 1인 이웃들이 쓸 수 있는 색을 모두 차지하고 있어요. 숫자 키를 눌러 확인해 보세요.`;
  } else if (isCurrentConflicting) {
    const suggestedKeys = availableColors.map((color) => `${color + 1}번`).join(', ');
    verdictTitle = `${currentColor + 1}번 색은 거리 1 이웃과 충돌해요`;
    verdictBody = `${formatBlockers(currentBlockers)}와 거리가 1이에요. ${suggestedKeys} 키를 눌러 충돌을 피해 볼까요?`;
  } else if (currentColor === UNCOLORED) {
    const suggestedKeys = availableColors.map((color) => `${color + 1}번`).join(', ');
    verdictTitle = '아직 색이 비어 있어요';
    verdictBody = `지금은 ${suggestedKeys} 키로 충돌 없이 칠할 수 있어요.`;
  } else if (globalConflictCount === 0) {
    verdictTitle = '거리 1 영역에 같은 색이 없어요!';
    verdictBody =
      safeMessage ?? `${targetLabel}의 거리 1 영역 안에는 ${currentColor + 1}번 색이 없어요.`;
  } else {
    verdictTitle = `${targetLabel}에서는 충돌이 없어요`;
    verdictBody = `이 자리는 괜찮지만, 다른 곳에 충돌 ${globalConflictCount}개가 남아 있어요. 충돌 위치를 눌러 이어서 확인해 보세요.`;
  }

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={(theme) => ({
        p: 1.75,
        borderRadius: 2,
        border: '1px solid',
        borderColor: alpha(toneColor, 0.35),
        bgcolor: alpha(toneColor, theme.palette.mode === 'dark' ? 0.14 : 0.06),
        display: 'flex',
        flexDirection: 'column',
        gap: 1.25,
      })}
    >
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            component="span"
            sx={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              flexShrink: 0,
              bgcolor: currentColor === UNCOLORED ? 'transparent' : COLORS[currentColor],
              border: '2px solid',
              borderColor: currentColor === UNCOLORED ? 'text.disabled' : 'background.paper',
              boxShadow: currentColor === UNCOLORED ? 'none' : `0 0 0 1px ${COLORS[currentColor]}`,
            }}
          />
          <Typography variant="subtitle2" fontWeight={800}>
            선택한 {targetLabel} ·{' '}
            {currentColor === UNCOLORED ? '색 없음' : `${currentColor + 1}번 색`}
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {regionSummary}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center' }}>
        {items.map(({ color, status, blockers }) => {
          const isCurrent = color === currentColor;
          return (
            <Box
              key={color}
              sx={(theme) => ({
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.6,
                px: 1,
                py: 0.35,
                borderRadius: 1,
                fontSize: '0.75rem',
                fontWeight: 700,
                border: '1px solid',
                borderColor:
                  status === 'blocked'
                    ? alpha(conflictColor, 0.45)
                    : status === 'available'
                      ? alpha(safeColor, 0.45)
                      : 'divider',
                bgcolor:
                  status === 'blocked'
                    ? alpha(conflictColor, theme.palette.mode === 'dark' ? 0.16 : 0.08)
                    : status === 'available'
                      ? alpha(safeColor, theme.palette.mode === 'dark' ? 0.16 : 0.08)
                      : 'action.hover',
                opacity: status === 'excluded' ? 0.6 : 1,
                outline: isCurrent ? `1.5px solid ${COLORS[color]}` : 'none',
              })}
            >
              <Box
                component="span"
                sx={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  bgcolor: COLORS[color],
                  flexShrink: 0,
                }}
              />
              <span>
                {color + 1}번{' '}
                {status === 'excluded'
                  ? '제외'
                  : status === 'blocked'
                    ? `막힘 (${formatBlockers(blockers)})`
                    : '가능'}
              </span>
            </Box>
          );
        })}
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.35 }}>
        <Typography variant="body2" fontWeight={800} sx={{ color: toneColor }}>
          {verdictTitle}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {verdictBody}
        </Typography>
      </Box>

      {extraContent}
    </Box>
  );
}

export interface CompactProofGuideBarProps {
  targetLabel: string;
  currentColor: number;
  colorCount: number;
  availability: ColorAvailabilitySummary;
  globalConflictCount: number;
  onSelectColor: (color: number) => void;
  allowErase?: boolean;
  onResetZoom?: () => void;
  zoomScale?: number;
  onNextConflict?: () => void;
  onToggleFullGuide?: () => void;
  showFullGuide?: boolean;
  extraControls?: ReactNode;
}

export function CompactProofGuideBar({
  targetLabel,
  currentColor,
  colorCount,
  availability,
  globalConflictCount,
  onSelectColor,
  allowErase = false,
  onResetZoom,
  zoomScale = 1,
  onNextConflict,
  onToggleFullGuide,
  showFullGuide = false,
  extraControls,
}: CompactProofGuideBarProps) {
  const { availableColors, blockedColors } = availability;
  const isDeadEnd = availableColors.length === 0;
  const isCurrentConflicting = currentColor !== UNCOLORED && blockedColors.has(currentColor);

  const toneColor = isDeadEnd
    ? conflictColor
    : isCurrentConflicting
      ? '#d97706'
      : currentColor !== UNCOLORED && globalConflictCount === 0
        ? safeColor
        : distanceRegionColor;

  const shortStatus = isDeadEnd
    ? '모든 색 충돌!'
    : isCurrentConflicting
      ? `${currentColor + 1}번 색 충돌`
      : currentColor === UNCOLORED
        ? '색칠 대기 중'
        : globalConflictCount === 0
          ? '충돌 없음'
          : `충돌 ${globalConflictCount}개`;

  return (
    <Box
      sx={(theme) => ({
        gridColumn: '1 / -1',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5,
        p: 1.25,
        px: 1.75,
        borderRadius: 2,
        border: '1px solid',
        borderColor: alpha(toneColor, 0.4),
        bgcolor: alpha(toneColor, theme.palette.mode === 'dark' ? 0.16 : 0.08),
        boxShadow: theme.shadows[1],
        zIndex: 2,
      })}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Box
            component="span"
            sx={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              bgcolor: currentColor === UNCOLORED ? 'transparent' : COLORS[currentColor],
              border: '2px solid',
              borderColor: currentColor === UNCOLORED ? 'text.disabled' : 'background.paper',
            }}
          />
          <Typography variant="subtitle2" fontWeight={800} noWrap>
            {targetLabel}
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            px: 1,
            py: 0.25,
            borderRadius: 1,
            bgcolor: alpha(toneColor, 0.18),
            color: toneColor,
            fontWeight: 800,
            fontSize: '0.75rem',
          }}
        >
          {shortStatus}
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
        <ColorPalette
          count={colorCount}
          selected={currentColor}
          onSelect={onSelectColor}
          allowErase={allowErase}
          blockedColors={availability.blockedColors}
          excludedColors={availability.excludedColors}
          showAvailability
          size="small"
        />
        {extraControls}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
        {onNextConflict && globalConflictCount > 0 && (
          <Button
            size="small"
            color="inherit"
            variant="outlined"
            onClick={onNextConflict}
            sx={{ minHeight: 32, px: 1, fontSize: '0.75rem' }}
          >
            다음 충돌
          </Button>
        )}
        {onResetZoom && (
          <Tooltip title="원래 크기(1x)로 맞추기" arrow>
            <Button
              size="small"
              color="primary"
              variant="outlined"
              startIcon={<RestartAltRoundedIcon fontSize="small" />}
              onClick={onResetZoom}
              sx={{ minHeight: 32, px: 1, fontSize: '0.75rem', fontWeight: 700 }}
            >
              1x 맞춤 ({Math.round(zoomScale * 100)}%)
            </Button>
          </Tooltip>
        )}
        {onToggleFullGuide && (
          <Tooltip title={showFullGuide ? '가이드 접기' : '우측 가이드 펼치기'} arrow>
            <Button
              size="small"
              color="inherit"
              variant="text"
              startIcon={
                showFullGuide ? (
                  <CloseFullscreenRoundedIcon fontSize="small" />
                ) : (
                  <OpenInFullRoundedIcon fontSize="small" />
                )
              }
              onClick={onToggleFullGuide}
              sx={{ minHeight: 32, px: 1, fontSize: '0.75rem' }}
            >
              {showFullGuide ? '가이드 숨기기' : '상세 가이드'}
            </Button>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}

export function ZoomControls({
  panZoom,
  showHint = true,
}: {
  panZoom: SvgPanZoomInstance;
  showHint?: boolean;
}) {
  const { scale, zoomIn, zoomOut, resetZoom, isZoomed } = panZoom;

  return (
    <Box
      sx={(theme) => ({
        position: 'absolute',
        right: 12,
        bottom: 12,
        zIndex: 5,
        display: 'flex',
        alignItems: 'center',
        gap: 0.5,
        p: 0.5,
        borderRadius: 2,
        bgcolor: alpha(theme.palette.background.paper, 0.9),
        backdropFilter: 'blur(6px)',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: theme.shadows[2],
      })}
    >
      {showHint && (
        <Typography
          variant="caption"
          sx={{
            display: { xs: 'none', sm: 'inline-block' },
            px: 0.75,
            color: 'text.secondary',
            fontWeight: 600,
            fontSize: '0.7rem',
            userSelect: 'none',
          }}
        >
          Ctrl + 휠: 확대/축소 · 드래그: 이동
        </Typography>
      )}
      <Tooltip title="확대 (Ctrl + 휠 위로)" arrow>
        <Button
          size="small"
          color="inherit"
          onClick={zoomIn}
          sx={{ minWidth: 28, width: 28, height: 28, p: 0 }}
        >
          <AddRoundedIcon fontSize="small" />
        </Button>
      </Tooltip>
      <Tooltip title="원래 크기(1x)로 맞추기" arrow>
        <Button
          size="small"
          color={isZoomed ? 'primary' : 'inherit'}
          variant={isZoomed ? 'contained' : 'text'}
          onClick={resetZoom}
          sx={{ minWidth: 44, height: 28, px: 0.75, fontSize: '0.72rem', fontWeight: 800 }}
        >
          {Math.round(scale * 100)}%
        </Button>
      </Tooltip>
      <Tooltip title="축소 (Ctrl + 휠 아래로)" arrow>
        <Button
          size="small"
          color="inherit"
          onClick={zoomOut}
          sx={{ minWidth: 28, width: 28, height: 28, p: 0 }}
        >
          <RemoveRoundedIcon fontSize="small" />
        </Button>
      </Tooltip>
      {isZoomed && (
        <Tooltip title="화면 맞춤 리셋" arrow>
          <Button
            size="small"
            color="inherit"
            onClick={resetZoom}
            sx={{ minWidth: 28, width: 28, height: 28, p: 0 }}
          >
            <RestartAltRoundedIcon fontSize="small" />
          </Button>
        </Tooltip>
      )}
    </Box>
  );
}

export function ProofFigure({
  label,
  caption,
  children,
  panZoom,
}: {
  label: string;
  caption: string;
  children: ReactNode;
  panZoom?: SvgPanZoomInstance;
}) {
  return (
    <Box
      component="figure"
      aria-label={label}
      sx={{
        m: 0,
        minWidth: 0,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.neutral',
        width: '100%',
        height: '100%',
        '& svg [role="button"]': {
          outline: 'none',
          WebkitTapHighlightColor: 'transparent',
        },
        '& .hn-keyboard-focus': { visibility: 'hidden' },
        '& svg [role="button"]:focus-visible > .hn-keyboard-focus': {
          visibility: 'visible',
        },
      }}
    >
      <Box sx={{ position: 'relative', width: '100%', flex: '1 1 auto', overflow: 'hidden' }}>
        {children}
        {panZoom && <ZoomControls panZoom={panZoom} />}
        {panZoom?.showCtrlHint && (
          <Box
            sx={(theme) => ({
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 10,
              px: 2,
              py: 1,
              borderRadius: 2,
              bgcolor: alpha(theme.palette.grey[900], 0.88),
              color: 'common.white',
              backdropFilter: 'blur(6px)',
              boxShadow: theme.shadows[8],
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              pointerEvents: 'none',
              animation: 'fadeIn 0.15s ease-out',
            })}
          >
            <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8125rem' }}>
              Ctrl 키를 누른 채 마우스 휠을 굴려 확대/축소하세요
            </Typography>
          </Box>
        )}
      </Box>
      <Typography
        component="figcaption"
        sx={{
          flexShrink: 0,
          px: 2,
          py: 1,
          borderTop: 1,
          borderColor: 'divider',
          color: 'text.secondary',
          fontSize: '0.8125rem',
          bgcolor: 'background.paper',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <span>{caption}</span>
        {panZoom?.isZoomed && (
          <Box
            component="span"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              fontWeight: 700,
              color: 'primary.main',
              flexShrink: 0,
            }}
          >
            확대 중 ({Math.round(panZoom.scale * 100)}%)
          </Box>
        )}
      </Typography>
    </Box>
  );
}

export function PaperLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" variant="body2">
      {children}
    </Link>
  );
}

export function edgePath(points: readonly Point[], edges: readonly Edge[]) {
  return edges
    .map(([a, b]) => {
      const [x, y] = points[a];
      const [otherX, otherY] = points[b];
      return `M${x.toFixed(5)},${(-y).toFixed(5)}L${otherX.toFixed(5)},${(-otherY).toFixed(5)}`;
    })
    .join('');
}

export function graphBounds(points: readonly Point[], margin: number) {
  const x = points.map((point) => point[0]);
  const y = points.map((point) => -point[1]);
  const left = Math.min(...x) - margin;
  const top = Math.min(...y) - margin;
  return [left, top, Math.max(...x) + margin - left, Math.max(...y) + margin - top].join(' ');
}

export interface GraphSvgProps {
  points: readonly Point[];
  edges: readonly Edge[];
  labels: readonly string[];
  colors?: readonly number[];
  conflicts?: readonly Edge[];
  selected?: number;
  onPoint?: (index: number) => void;
  radius?: number;
  bounds?: string;
  showDistanceOneRegion?: boolean;
  panZoom?: SvgPanZoomInstance;
  children?: ReactNode;
}

export function GraphSvg({
  points,
  edges,
  labels,
  colors,
  conflicts,
  selected,
  onPoint,
  radius = 0.066,
  bounds,
  showDistanceOneRegion = true,
  panZoom,
  children,
}: GraphSvgProps) {
  const stroke = { vectorEffect: 'non-scaling-stroke' } as const;
  const hasSelected = selected !== undefined && selected >= 0 && selected < points.length;
  const selectedPoint = hasSelected ? points[selected] : undefined;
  const selectedColor = hasSelected ? (colors?.[selected] ?? UNCOLORED) : UNCOLORED;
  const selectedNeighborList = hasSelected ? neighborIndices(edges, selected) : [];
  const selectedNeighborSet = new Set(selectedNeighborList);
  const selectedIncidentEdges = hasSelected
    ? edges.filter(([a, b]) => a === selected || b === selected)
    : [];
  const selectedHasConflict =
    hasSelected &&
    selectedColor !== UNCOLORED &&
    selectedNeighborList.some(
      (neighborIndex) => (colors?.[neighborIndex] ?? UNCOLORED) === selectedColor
    );
  const regionAccent = selectedHasConflict ? conflictColor : distanceRegionColor;

  const defaultBounds = bounds ?? graphBounds(points, 0.34);
  const activeViewBox = panZoom ? panZoom.viewBox : defaultBounds;
  const svgHandlers = panZoom ? panZoom.svgProps : {};

  return (
    <Box
      component="svg"
      viewBox={activeViewBox}
      aria-label="단위거리 그래프"
      sx={{
        display: 'block',
        width: '100%',
        height: 'var(--hn-plot-height, 365px)',
        maxHeight: '100%',
        color: 'text.primary',
        touchAction: 'none',
      }}
      {...svgHandlers}
    >
      {children}

      {showDistanceOneRegion && selectedPoint && (
        <g pointerEvents="none" aria-label="선택한 점에서 거리가 1인 원">
          <circle
            cx={selectedPoint[0]}
            cy={-selectedPoint[1]}
            r={1}
            fill="none"
            stroke={regionAccent}
            strokeOpacity={0.14}
            strokeWidth={11}
            {...stroke}
          />
          <circle
            cx={selectedPoint[0]}
            cy={-selectedPoint[1]}
            r={1}
            fill="none"
            stroke={regionAccent}
            strokeOpacity={0.85}
            strokeWidth={2}
            strokeDasharray="6 4"
            {...stroke}
          />
          <text
            x={selectedPoint[0]}
            y={-selectedPoint[1] - 1 - radius * 0.55}
            textAnchor="middle"
            fill={regionAccent}
            fontSize={radius * 1.15}
            fontWeight={800}
          >
            거리 1
          </text>
        </g>
      )}

      <path
        d={edgePath(points, edges)}
        fill="none"
        stroke="currentColor"
        opacity={0.3}
        strokeWidth={1.6}
        {...stroke}
      />

      {showDistanceOneRegion && selectedIncidentEdges.length > 0 && (
        <path
          d={edgePath(points, selectedIncidentEdges)}
          fill="none"
          stroke={regionAccent}
          opacity={0.62}
          strokeWidth={2.4}
          {...stroke}
        />
      )}

      {conflicts && conflicts.length > 0 && (
        <path
          d={edgePath(points, conflicts)}
          fill="none"
          stroke={conflictColor}
          strokeWidth={3.6}
          {...stroke}
        />
      )}

      {points.map(([x, y], index) => {
        const value = colors?.[index] ?? UNCOLORED;
        const label = labels[index];
        const action = onPoint ? () => onPoint(index) : undefined;
        const isSelected = selected === index;
        const isNeighbor = showDistanceOneRegion && selectedNeighborSet.has(index);
        const isNeighborConflict =
          isNeighbor && selectedColor !== UNCOLORED && value === selectedColor;

        return (
          <g
            key={label}
            transform={`translate(${x},${-y})`}
            role={action ? 'button' : undefined}
            tabIndex={action ? 0 : undefined}
            aria-label={
              action ? `${label} 점, ${value < 0 ? '색 없음' : `${value + 1}번 색`}` : undefined
            }
            aria-pressed={action ? isSelected : undefined}
            onClick={action}
            onKeyDown={action ? (event) => activate(event, action) : undefined}
            style={{ cursor: action ? 'pointer' : undefined }}
          >
            <circle r={radius * 1.8} fill="transparent" {...stroke} />
            {isNeighbor && (
              <circle
                r={radius * 1.42}
                fill="none"
                stroke={isNeighborConflict ? conflictColor : distanceRegionColor}
                strokeOpacity={isNeighborConflict ? 0.95 : 0.72}
                strokeWidth={isNeighborConflict ? 2.6 : 1.8}
                strokeDasharray={isNeighborConflict ? undefined : '3 2'}
                pointerEvents="none"
                {...stroke}
              />
            )}
            {isSelected && (
              <circle
                r={radius * 1.5}
                fill="none"
                stroke={regionAccent}
                strokeWidth={2.4}
                pointerEvents="none"
                {...stroke}
              />
            )}
            <circle
              r={radius}
              fill={value === UNCOLORED ? 'var(--palette-background-paper)' : COLORS[value]}
              stroke={isSelected ? 'var(--palette-background-paper)' : 'currentColor'}
              strokeWidth={isSelected ? 2.6 : 1.1}
              {...stroke}
            />
            {action && (
              <circle
                className="hn-keyboard-focus"
                r={radius * 1.7}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                pointerEvents="none"
                {...stroke}
              />
            )}
            <text
              x={0}
              y={radius * 0.36}
              textAnchor="middle"
              fill={value === UNCOLORED ? 'currentColor' : 'white'}
              fontSize={radius * 1.03}
              fontWeight={800}
              pointerEvents="none"
            >
              {value === UNCOLORED ? label : value + 1}
            </text>
            {value !== UNCOLORED && (
              <text
                y={radius * 2.25}
                textAnchor="middle"
                fill="currentColor"
                fontSize={radius}
                fontWeight={isSelected ? 800 : 700}
                pointerEvents="none"
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </Box>
  );
}
