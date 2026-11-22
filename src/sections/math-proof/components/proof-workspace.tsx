import type { ReactNode } from 'react';

import { useRef, useState, useEffect, useContext, createContext } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FocusTrap from '@mui/material/Unstable_TrapFocus';
import KeyboardRoundedIcon from '@mui/icons-material/KeyboardRounded';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import FullscreenExitRoundedIcon from '@mui/icons-material/FullscreenExitRounded';

export interface ProofWorkspaceContextValue {
  expanded: boolean;
  openWorkspace: () => void;
  closeWorkspace: () => void;
}

export const ProofWorkspaceContext = createContext<ProofWorkspaceContextValue>({
  expanded: false,
  openWorkspace: () => {},
  closeWorkspace: () => {},
});

export const useProofWorkspace = () => useContext(ProofWorkspaceContext);

export function ProofWorkspace({
  children,
  title = 'Hadwiger–Nelson problem',
}: {
  children: ReactNode;
  title?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const wantsFullscreen = useRef(false);
  const ownsFullscreen = useRef(false);

  useEffect(() => {
    const syncFullscreen = () => {
      if (!document.fullscreenElement) ownsFullscreen.current = false;
    };

    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      wantsFullscreen.current = false;
      if (ownsFullscreen.current && document.fullscreenElement === document.documentElement) {
        ownsFullscreen.current = false;
        void document.exitFullscreen().catch(() => {});
      }
    };
  }, []);

  const openWorkspace = async () => {
    wantsFullscreen.current = true;
    setExpanded(true);

    const root = document.documentElement;
    if (document.fullscreenElement || !root.requestFullscreen) return;

    try {
      await root.requestFullscreen();
      if (!wantsFullscreen.current) {
        if (document.fullscreenElement === root) await document.exitFullscreen();
        return;
      }
      ownsFullscreen.current = document.fullscreenElement === root;
    } catch {
      // The fixed workspace still fills the viewport in browsers that deny fullscreen.
    }
  };

  const closeWorkspace = () => {
    wantsFullscreen.current = false;
    setExpanded(false);
    if (ownsFullscreen.current && document.fullscreenElement === document.documentElement) {
      ownsFullscreen.current = false;
      void document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <ProofWorkspaceContext.Provider value={{ expanded, openWorkspace, closeWorkspace }}>
      <FocusTrap open={expanded}>
        <Box
          role={expanded ? 'dialog' : undefined}
          aria-modal={expanded || undefined}
          aria-labelledby={expanded ? 'hn-workspace-title' : undefined}
          onKeyDown={(event) => {
            if (expanded && event.key === 'Escape' && !event.defaultPrevented) closeWorkspace();
          }}
          sx={(theme) => ({
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            bgcolor: 'background.paper',
            ...(expanded
              ? {
                  position: 'fixed',
                  inset: 0,
                  zIndex: theme.zIndex.modal,
                  '--hn-plot-height': 'calc(100dvh - 190px)',
                  [theme.breakpoints.up('md')]: {
                    '--hn-plot-height': 'calc(100dvh - 175px)',
                  },
                }
              : {
                  mt: { xs: 2, md: 2.5 },
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 2.5,
                  '--hn-plot-height': 'clamp(18rem, 42vw, 32rem)',
                  [theme.breakpoints.up('md')]: {
                    '--hn-plot-height': 'clamp(22rem, 36vw, 38rem)',
                  },
                }),
          })}
        >
          <Box
            sx={{
              flexShrink: 0,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 1,
              px: { xs: 1.25, sm: 2.5 },
              py: 0.75,
              borderBottom: 1,
              borderColor: 'divider',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
              {expanded && (
                <Typography
                  id="hn-workspace-title"
                  variant="subtitle1"
                  component="h2"
                  sx={{ mr: 1 }}
                >
                  {title}
                </Typography>
              )}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.75,
                  color: 'text.secondary',
                }}
              >
                <KeyboardRoundedIcon fontSize="small" aria-hidden="true" />
                <Typography variant="caption" fontWeight={600}>
                  {expanded
                    ? 'Ctrl + 마우스 휠(확대/축소) & 드래그(이동) · 확대 시 가이드가 상단으로 자동 요약돼요'
                    : '점·타일 선택 + 1~7 키 색상 테스트 · 우측 "전체 화면으로 보기"에서 자유롭게 확대/시뮬레이션할 수 있어요'}
                </Typography>
              </Box>
            </Box>
            <Button
              color="inherit"
              variant="outlined"
              size="small"
              startIcon={expanded ? <FullscreenExitRoundedIcon /> : <FullscreenRoundedIcon />}
              onClick={expanded ? closeWorkspace : openWorkspace}
              sx={{ flexShrink: 0 }}
            >
              {expanded ? '전체 화면 닫기' : '전체 화면으로 보기'}
            </Button>
          </Box>
          <Box
            sx={{
              flex: '1 1 auto',
              minHeight: 0,
              overflowY: expanded ? 'auto' : undefined,
              overscrollBehavior: expanded ? 'contain' : undefined,
              pb: expanded ? 'env(safe-area-inset-bottom)' : undefined,
            }}
          >
            {children}
          </Box>
        </Box>
      </FocusTrap>
    </ProofWorkspaceContext.Provider>
  );
}
