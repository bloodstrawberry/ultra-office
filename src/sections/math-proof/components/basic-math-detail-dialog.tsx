'use client';

import type { MathCurriculumItem } from '../data/korean-math-curriculum';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import LightbulbRoundedIcon from '@mui/icons-material/LightbulbRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import AutoStoriesRoundedIcon from '@mui/icons-material/AutoStoriesRounded';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { HADWIGER_NELSON_PATH } from 'src/sections/math-challenges/data/math-challenges';

import { KatexMath } from 'src/components/katex/katex-math';

interface BasicMathDetailDialogProps {
  item: MathCurriculumItem | null;
  open: boolean;
  onClose: () => void;
}

export function BasicMathDetailDialog({ item, open, onClose }: BasicMathDetailDialogProps) {
  if (!item) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="basic-math-detail-dialog-title"
    >
      <DialogTitle
        id="basic-math-detail-dialog-title"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 1,
          pt: 2.5,
          px: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <Chip
            size="small"
            color="primary"
            variant="filled"
            icon={<SchoolRoundedIcon sx={{ fontSize: '1rem !important' }} />}
            label={item.gradeLabel}
          />
          <Chip size="small" variant="outlined" label={item.areaLabel} />
          <Typography variant="h6" component="span" sx={{ fontWeight: 800 }}>
            {item.title}
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" aria-label="닫기">
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>

      <Divider />

      <DialogContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        {/* 개요 */}
        <Box>
          <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 0.5 }}>
            개념 개요
          </Typography>
          <Typography variant="body1" sx={{ fontWeight: 500, lineHeight: 1.6 }}>
            {item.summary}
          </Typography>
        </Box>

        {/* 핵심 공식 / 식 */}
        {item.keyFormula && (
          <Box
            sx={{
              p: 2.5,
              borderRadius: 2,
              bgcolor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'grey.100',
              border: 1,
              borderColor: 'divider',
              textAlign: 'center',
            }}
          >
            <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, mb: 1, display: 'block' }}>
              핵심 공식 & 수식 표현
            </Typography>
            <KatexMath math={item.keyFormula} />
            {item.formulaDescription && (
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1.5 }}>
                {item.formulaDescription}
              </Typography>
            )}
          </Box>
        )}

        {/* 단계별 증명 및 유도 과정 */}
        {item.detailedDerivation && item.detailedDerivation.length > 0 && (
          <Box>
            <Typography
              variant="subtitle2"
              sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', mb: 1.5 }}
            >
              <AutoStoriesRoundedIcon fontSize="small" color="secondary" />
              단계별 원리 유도 및 증명 (Derivation & Proof)
            </Typography>
            <Box
              component="ul"
              sx={{
                m: 0,
                pl: 2.5,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.25,
                bgcolor: (theme) =>
                  theme.palette.mode === 'dark' ? 'background.neutral' : 'grey.50',
                p: 2,
                borderRadius: 2,
                border: 1,
                borderColor: 'divider',
              }}
            >
              {item.detailedDerivation.map((step, idx) => (
                <Typography component="li" variant="body2" key={idx} sx={{ lineHeight: 1.65 }}>
                  {step}
                </Typography>
              ))}
            </Box>
          </Box>
        )}

        {/* 실생활 활용 및 직관 */}
        {item.realWorldExample && (
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(33, 150, 243, 0.08)' : 'info.lighter',
              border: 1,
              borderColor: 'info.light',
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'info.dark', mb: 0.5 }}
            >
              <LightbulbRoundedIcon fontSize="small" />
              실생활 응용 및 직관적 이해
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.6 }}>
              {item.realWorldExample}
            </Typography>
          </Box>
        )}

        {/* 고등 수학 증명(페르마, 4색, 해드위거)과의 연계 */}
        {item.proofConnection && (
          <Box
            sx={{
              p: 2,
              borderRadius: 2,
              bgcolor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(156, 39, 176, 0.08)' : 'secondary.lighter',
              border: 1,
              borderColor: 'secondary.light',
            }}
          >
            <Typography
              variant="subtitle2"
              sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'secondary.dark', mb: 0.5 }}
            >
              <AccountTreeRoundedIcon fontSize="small" />
              연결되는 정리와 난제
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.6, mb: 1.5 }}>
              {item.proofConnection}
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                component={RouterLink}
                href={paths.mathProof.fermatLastTheorem}
                size="small"
                variant="outlined"
                color="secondary"
              >
                페르마의 마지막 정리 탐구 →
              </Button>
              <Button
                component={RouterLink}
                href={paths.mathProof.fourColor}
                size="small"
                variant="outlined"
                color="info"
              >
                4색 문제 탐구 →
              </Button>
              <Button
                component={RouterLink}
                href={HADWIGER_NELSON_PATH}
                size="small"
                variant="outlined"
                color="primary"
              >
                Hadwiger–Nelson 탐구 →
              </Button>
            </Box>
          </Box>
        )}

        {/* 키워드 태그 */}
        <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', pt: 0.5 }}>
          {item.tags.map((tag) => (
            <Chip key={tag} label={`#${tag}`} size="small" variant="soft" />
          ))}
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} variant="contained" color="primary">
          닫기
        </Button>
      </DialogActions>
    </Dialog>
  );
}
