'use client';

import type { MathCurriculumItem } from '../data/korean-math-curriculum';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

import { KatexMath } from 'src/components/katex/katex-math';

import { MATH_AREAS } from '../data/korean-math-curriculum';

interface BasicMathCardProps {
  item: MathCurriculumItem;
  onSelect: (item: MathCurriculumItem) => void;
}

export function BasicMathCard({ item, onSelect }: BasicMathCardProps) {
  const areaConfig = MATH_AREAS.find((a) => a.key === item.area) ?? {
    label: item.areaLabel,
    color: 'default' as const,
  };

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 2,
        border: 1,
        borderColor: 'divider',
        transition: (theme) =>
          theme.transitions.create(['box-shadow', 'transform', 'border-color'], {
            duration: theme.transitions.duration.shorter,
          }),
        '&:hover': {
          boxShadow: (theme) => theme.customShadows?.z16 ?? 6,
          transform: 'translateY(-2px)',
          borderColor: 'primary.main',
        },
      }}
    >
      <CardContent sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column', p: 2.5 }}>
        {/* Chips */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5, flexWrap: 'wrap' }}>
          <Chip
            size="small"
            color="primary"
            variant="soft"
            icon={<SchoolRoundedIcon sx={{ fontSize: '0.9rem !important' }} />}
            label={item.gradeLabel}
          />
          <Chip
            size="small"
            color={areaConfig.color === 'default' ? undefined : areaConfig.color}
            variant="outlined"
            label={item.areaLabel}
          />
        </Box>

        {/* Title */}
        <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 0.75, lineHeight: 1.35 }}>
          {item.title}
        </Typography>

        {/* Summary */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            mb: 2,
            lineHeight: 1.6,
            flex: '1 1 auto',
          }}
        >
          {item.summary}
        </Typography>

        {/* Key Formula preview */}
        {item.keyFormula && (
          <Box
            sx={{
              p: 1.5,
              borderRadius: 1.5,
              bgcolor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'grey.50',
              border: 1,
              borderColor: 'divider',
              mb: 2,
              textAlign: 'center',
              overflowX: 'auto',
            }}
          >
            <KatexMath math={item.keyFormula} inline />
          </Box>
        )}

        {/* Tags */}
        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
          {item.tags.slice(0, 3).map((tag) => (
            <Chip key={tag} label={`#${tag}`} size="small" variant="soft" sx={{ fontSize: '0.75rem' }} />
          ))}
          {item.tags.length > 3 && (
            <Chip
              label={`+${item.tags.length - 3}`}
              size="small"
              variant="outlined"
              sx={{ fontSize: '0.75rem' }}
            />
          )}
        </Box>

        {/* Action Button */}
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          size="small"
          endIcon={<ArrowForwardRoundedIcon />}
          onClick={() => onSelect(item)}
          sx={{ mt: 'auto', fontWeight: 700 }}
        >
          상세 유도 & 증명 보기
        </Button>
      </CardContent>
    </Card>
  );
}
