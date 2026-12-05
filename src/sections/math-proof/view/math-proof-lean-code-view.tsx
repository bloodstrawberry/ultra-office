'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';

import { DashboardContent } from 'src/layouts/dashboard';

const examples = [
  {
    title: '0을 더해도 같은 수',
    hint: 'simp의 끝에 커서를 두면 InfoView에 남은 증명 목표가 표시됩니다. 식의 오른쪽을 n + 1로 바꿔 보세요.',
    code: 'example (n : Nat) : 0 + n = n := by\n  simp\n',
  },
  {
    title: '수식 계산하기',
    hint: '#eval 줄에 커서를 두면 계산 결과를 볼 수 있습니다. 숫자나 연산자를 바꿔 보세요.',
    code: '#eval (3 + 4) * 2\n',
  },
  {
    title: '덧셈의 교환법칙',
    hint: 'exact에 이미 증명된 정리 Nat.add_comm을 전달해 목표를 해결합니다.',
    code: 'example (m n : Nat) : m + n = n + m := by\n  exact Nat.add_comm m n\n',
  },
  {
    title: '두 명제 묶기',
    hint: 'constructor가 목표를 두 개로 나눕니다. 각 exact 줄은 가정 하나를 사용해 해당 목표를 해결합니다.',
    code: 'example (p q : Prop) (hp : p) (hq : q) : p ∧ q := by\n  constructor\n  · exact hp\n  · exact hq\n',
  },
];

export function MathProofLeanCodeView() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [editor, setEditor] = useState({ exampleIndex: 0, revision: 0 });
  const example = examples[editor.exampleIndex];
  const editorUrl = `https://live.lean-lang.org/#code=${encodeURIComponent(example.code)}`;

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1 }}>
      <Stack sx={{ flex: 1, minHeight: 0, overflowY: 'auto', gap: 2, pb: 1 }}>
        <Stack component="header" spacing={0.5}>
          <Typography component="h1" variant="h4">
            Lean 코드
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            코드를 편집하면 공식 Lean 4 편집기의 InfoView에서 증명 목표와 오류를 확인할 수 있습니다.
          </Typography>
        </Stack>

        <Card
          variant="outlined"
          sx={{
            display: 'flex',
            flex: 1,
            flexDirection: 'column',
            minHeight: { xs: 600, lg: 480 },
          }}
        >
          <Stack spacing={1} sx={{ p: 1.5, borderBottom: 1, borderColor: 'divider' }}>
            <Stack
              direction="row"
              useFlexGap
              spacing={1}
              sx={{ alignItems: 'center', flexWrap: 'wrap' }}
            >
              <TextField
                select
                id="lean-code-example"
                label="연습 예제"
                size="small"
                value={selectedIndex}
                onChange={(event) => setSelectedIndex(Number(event.target.value))}
                slotProps={{ select: { native: true } }}
                sx={{ minWidth: 170 }}
              >
                {examples.map(({ title }, index) => (
                  <option key={title} value={index}>
                    {title}
                  </option>
                ))}
              </TextField>
              <Button
                variant="outlined"
                onClick={() =>
                  setEditor(({ revision }) => ({
                    exampleIndex: selectedIndex,
                    revision: revision + 1,
                  }))
                }
                title="현재 편집 내용을 선택한 예제로 바꿉니다."
              >
                예제 불러오기
              </Button>
              <Button
                href={editorUrl}
                target="_blank"
                rel="noopener noreferrer"
                endIcon={<OpenInNewRoundedIcon />}
                sx={{ ml: { sm: 'auto' } }}
              >
                이 예제 새 탭에서 열기
              </Button>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {example.hint}
            </Typography>
          </Stack>
          <Box sx={{ flex: 1, position: 'relative', minHeight: 0 }}>
            {/* Keep the external editor embeddable when the app serves COEP. */}
            <iframe
              {...{ credentialless: '' }}
              key={editor.revision}
              title="Lean 4 코드 편집기와 검사 결과"
              src={editorUrl}
              referrerPolicy="no-referrer"
              style={{ position: 'absolute', width: '100%', height: '100%', border: 0 }}
            />
          </Box>
        </Card>
      </Stack>
    </DashboardContent>
  );
}
