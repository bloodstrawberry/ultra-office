import type { ReactNode } from 'react';

import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import FocusTrap from '@mui/material/Unstable_TrapFocus';
import FullscreenRoundedIcon from '@mui/icons-material/FullscreenRounded';
import FullscreenExitRoundedIcon from '@mui/icons-material/FullscreenExitRounded';

export function ProofWorkspace({ children }: { children: ReactNode }) {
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
                '--hn-plot-height': 'clamp(17rem, 51dvh, 32rem)',
                [theme.breakpoints.up('md')]: {
                  '--hn-plot-height': 'clamp(17rem, calc(100dvh - 16rem), 58rem)',
                },
              }
            : {
                mt: { xs: 2, md: 2.5 },
                border: 1,
                borderColor: 'divider',
                borderRadius: 2.5,
              }),
        })}
      >
        <Stack
          direction="row"
          justifyContent={expanded ? 'space-between' : 'flex-end'}
          alignItems="center"
          gap={1}
          sx={{
            flexShrink: 0,
            px: { xs: 1.25, sm: 2.5 },
            py: 0.75,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          {expanded && (
            <Typography id="hn-workspace-title" variant="subtitle1" component="h2">
              Hadwiger–Nelson problem
            </Typography>
          )}
          <Button
            color="inherit"
            variant="outlined"
            size="small"
            startIcon={expanded ? <FullscreenExitRoundedIcon /> : <FullscreenRoundedIcon />}
            onClick={expanded ? closeWorkspace : openWorkspace}
            sx={{ flexShrink: 0 }}
          >
            {expanded ? '전체 화면 닫기' : '전체 화면'}
          </Button>
        </Stack>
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
  );
}
