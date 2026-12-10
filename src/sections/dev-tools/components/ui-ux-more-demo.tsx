'use client';

import { useRef, useState } from 'react';

import {
  Box,
  Chip,
  Alert,
  Paper,
  Avatar,
  Button,
  Select,
  Slider,
  Checkbox,
  MenuItem,
  TextField,
  Typography,
  InputAdornment,
  FormControlLabel,
} from '@mui/material';

export function UiUxMoreDemo({ index }: { index: number }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [number, setNumber] = useState(index === 24 ? 50 : index === 16 || index === 18 ? 0 : 2);
  const [checked, setChecked] = useState<string[]>([]);
  const target = useRef<HTMLDivElement>(null);
  const choices = ['디자인', '개발', '기획'];
  const toggle = (item: string) =>
    setChecked((current) =>
      current.includes(item) ? current.filter((x) => x !== item) : [...current, item]
    );
  let demo: React.ReactNode;
  switch (index) {
    case 0:
      demo = (
        <Box
          component="table"
          sx={{
            borderCollapse: 'collapse',
            width: '100%',
            '& th, & td': { borderBottom: 1, borderColor: 'divider', p: 1, textAlign: 'left' },
          }}
        >
          <thead>
            <tr>
              <th>상품</th>
              <th>가격</th>
            </tr>
          </thead>
          <tbody>
            {['커피', '차'].map((x, n) => (
              <tr key={x}>
                <td>{x}</td>
                <td>{n ? '4,000원' : '5,000원'}</td>
              </tr>
            ))}
          </tbody>
        </Box>
      );
      break;
    case 1:
      demo = (
        <Paper sx={{ p: 1, width: '100%' }}>
          <Button onClick={() => setOpen(!open)} aria-expanded={open}>
            주문 #123 {open ? '▴' : '▾'}
          </Button>
          {open && <Typography sx={{ p: 1 }}>상품 2개 · 배송 준비 중</Typography>}
        </Paper>
      );
      break;
    case 2:
      demo = (
        <Select
          multiple
          displayEmpty
          value={checked}
          onChange={(e) => setChecked(e.target.value as string[])}
          renderValue={(v) => (v.length ? v.join(', ') : '관심 분야 선택')}
          size="small"
          sx={{ minWidth: 200 }}
        >
          {choices.map((x) => (
            <MenuItem value={x} key={x}>
              <Checkbox checked={checked.includes(x)} />
              {x}
            </MenuItem>
          ))}
        </Select>
      );
      break;
    case 3:
      demo = (
        <TextField
          label="문의 내용"
          multiline
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      );
      break;
    case 4:
      demo = (
        <TextField
          type="time"
          label="시간 선택"
          defaultValue="14:30"
          InputLabelProps={{ shrink: true }}
        />
      );
      break;
    case 5:
      demo = (
        <TextField
          label="전화번호"
          value={text}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, '').slice(0, 11);
            setText(
              digits.replace(/^(\d{3})(\d{0,4})(\d{0,4})$/, (_, a, b, c) =>
                [a, b, c].filter(Boolean).join('-')
              )
            );
          }}
          placeholder="010-1234-5678"
          helperText="숫자만 입력하세요"
        />
      );
      break;
    case 6:
      demo = (
        <TextField
          label="인증번호 6자리"
          value={text}
          onChange={(e) => setText(e.target.value.replace(/\D/g, '').slice(0, 6))}
          inputProps={{ inputMode: 'numeric', maxLength: 6 }}
          helperText={`${text.length} / 6`}
        />
      );
      break;
    case 7:
      demo = (
        <TextField
          label="금액"
          type="number"
          InputProps={{
            startAdornment: <InputAdornment position="start">₩</InputAdornment>,
            endAdornment: <InputAdornment position="end">원</InputAdornment>,
          }}
        />
      );
      break;
    case 8:
      demo = <TextField label="이름" required helperText="* 필수 입력" />;
      break;
    case 9:
      demo = (
        <Box>
          <Button variant="contained" onClick={() => setOpen(true)}>
            제출하기
          </Button>
          {open && (
            <Alert severity="error" sx={{ mt: 1 }}>
              이름과 이메일을 입력해 주세요.
            </Alert>
          )}
        </Box>
      );
      break;
    case 10:
      demo = (
        <Box sx={{ borderLeft: '4px solid', borderColor: 'primary.main', pl: 2, maxWidth: 230 }}>
          신청 전에 준비물을 확인해 주세요.
        </Box>
      );
      break;
    case 11:
      demo = <Alert severity="warning">제출 후에는 정보를 변경할 수 없습니다.</Alert>;
      break;
    case 12:
      demo = (
        <Box
          component="dl"
          sx={{
            width: 220,
            '& div': {
              display: 'flex',
              justifyContent: 'space-between',
              borderBottom: 1,
              borderColor: 'divider',
              py: 1,
            },
            '& dd': { m: 0 },
          }}
        >
          <div>
            <dt>이름</dt>
            <dd>김하나</dd>
          </div>
          <div>
            <dt>상태</dt>
            <dd>확인 중</dd>
          </div>
        </Box>
      );
      break;
    case 13:
      demo = (
        <Box sx={{ width: 220 }}>
          {['정보 입력', '서류 확인', '신청 완료'].map((x) => (
            <FormControlLabel
              key={x}
              control={<Checkbox checked={checked.includes(x)} onChange={() => toggle(x)} />}
              label={x}
            />
          ))}
          <Typography variant="caption">{checked.length} / 3 완료</Typography>
        </Box>
      );
      break;
    case 14:
      demo = (
        <Box>
          <Chip color={open ? 'success' : 'warning'} label={open ? '완료' : '진행 중'} />
          <Button onClick={() => setOpen(!open)}>상태 변경</Button>
        </Box>
      );
      break;
    case 15:
      demo = (
        <Box>
          <Paper component="pre" sx={{ p: 2, overflow: 'auto' }}>
            const hello = &quot;안녕하세요&quot;;
          </Paper>
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText('const hello = "안녕하세요";');
                setText('복사 완료');
              } catch {
                setText('복사 실패');
              }
            }}
          >
            복사
          </Button>
          {text}
        </Box>
      );
      break;
    case 16:
      demo = (
        <Box sx={{ display: 'flex', height: 130 }}>
          <Paper sx={{ display: 'flex', flexDirection: 'column' }}>
            {['⌂', '⌕', '☆'].map((x, n) => (
              <Button
                aria-label={['홈', '검색', '저장'][n]}
                key={x}
                onClick={() => setNumber(n)}
                color={number === n ? 'primary' : 'inherit'}
              >
                {x}
              </Button>
            ))}
          </Paper>
          <Box sx={{ p: 2 }}>{['홈', '검색', '저장'][number]}</Box>
        </Box>
      );
      break;
    case 17:
      demo = (
        <Paper sx={{ width: 240 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'primary.main',
              color: 'white',
              p: 1,
            }}
          >
            <Button color="inherit" onClick={() => setOpen(!open)}>
              ☰
            </Button>
            내 페이지
          </Box>
          <Typography sx={{ p: 2 }}>{open ? '메뉴 열림' : '화면 내용'}</Typography>
        </Paper>
      );
      break;
    case 18:
      demo = (
        <Box sx={{ width: 240 }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {['소개', '기능', '문의'].map((x, n) => (
              <Button key={x} onClick={() => setNumber(n)} size="small">
                {x}
              </Button>
            ))}
          </Box>
          <Typography sx={{ p: 2 }}>
            {['소개', '기능', '문의'][number === 3 ? 0 : number]} 섹션
          </Typography>
        </Box>
      );
      break;
    case 19:
      demo = (
        <Box>
          <Typography>
            저장 <kbd>Ctrl</kbd> + <kbd>S</kbd>
          </Typography>
          <Typography variant="caption">운영체제에 따라 Cmd를 사용하기도 합니다.</Typography>
        </Box>
      );
      break;
    case 20:
      demo = (
        <Box>
          <Button onClick={() => target.current?.focus()}>본문으로 건너뛰기</Button>
          <Box tabIndex={-1} ref={target} sx={{ mt: 1, p: 1, bgcolor: 'background.paper' }}>
            주요 콘텐츠
          </Box>
        </Box>
      );
      break;
    case 21:
      demo = (
        <Box>
          <Typography variant="caption">Tab 키로 이동해 보세요</Typography>
          <Box
            sx={{
              display: 'flex',
              '& button:focus-visible': {
                outline: '3px solid',
                outlineColor: 'primary.main',
                outlineOffset: 2,
              },
            }}
          >
            <Button>첫 번째</Button>
            <Button>두 번째</Button>
          </Box>
        </Box>
      );
      break;
    case 22:
      demo = (
        <Box>
          <Button onClick={() => setOpen(!open)} aria-expanded={open}>
            📁 문서 {open ? '▾' : '▸'}
          </Button>
          {open && <Typography sx={{ pl: 3 }}>📄 보고서.pdf</Typography>}
        </Box>
      );
      break;
    case 23:
      demo = (
        <TextField
          type="number"
          label="인원"
          value={number}
          onChange={(e) => setNumber(Math.max(0, Number(e.target.value)))}
          inputProps={{ min: 0 }}
        />
      );
      break;
    case 24:
      demo = (
        <Box sx={{ width: 230 }}>
          <Box sx={{ display: 'flex', height: 80 }}>
            <Box sx={{ width: `${number}%`, bgcolor: 'primary.lighter', p: 1 }}>편집</Box>
            <Box sx={{ flex: 1, bgcolor: 'background.paper', p: 1 }}>미리보기</Box>
          </Box>
          <Slider
            value={number}
            min={20}
            max={80}
            onChange={(_, v) => setNumber(v as number)}
            aria-label="패널 너비"
          />
        </Box>
      );
      break;
    case 25:
      demo = (
        <Box>
          {['주문 완료', '상품 준비', '배송 중'].map((x, n) => (
            <Typography
              key={x}
              sx={{ p: 0.5, color: n <= number ? 'primary.main' : 'text.disabled' }}
            >
              ● {x}
            </Typography>
          ))}
          <Button onClick={() => setNumber((number + 1) % 3)}>다음 상태</Button>
        </Box>
      );
      break;
    case 26:
      demo = (
        <Box sx={{ display: 'flex', '& > * + *': { ml: -1 } }}>
          <Avatar>김</Avatar>
          <Avatar sx={{ bgcolor: 'primary.main' }}>이</Avatar>
          <Avatar>박</Avatar>
          <Avatar sx={{ bgcolor: 'grey.500' }}>+2</Avatar>
        </Box>
      );
      break;
    case 27:
      demo = (
        <Box>
          {open ? (
            <TextField
              label="제목"
              size="small"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <Typography>{text || '새 문서'}</Typography>
          )}
          <Button onClick={() => setOpen(!open)}>{open ? '저장' : '수정'}</Button>
        </Box>
      );
      break;
    case 28:
      demo = (
        <Box>
          <FormControlLabel
            label="전체 선택"
            control={
              <Checkbox
                checked={checked.length === choices.length}
                indeterminate={checked.length > 0 && checked.length < choices.length}
                onChange={(_, v) => setChecked(v ? choices : [])}
              />
            }
          />
          {choices.map((x) => (
            <Box key={x}>
              <FormControlLabel
                label={x}
                control={<Checkbox checked={checked.includes(x)} onChange={() => toggle(x)} />}
              />
            </Box>
          ))}
        </Box>
      );
      break;
    default:
      demo = (
        <TextField label="비밀번호" type="password" helperText="8자 이상으로 입력해 주세요." />
      );
  }
  return (
    <Box
      sx={{
        minHeight: 190,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        p: 2,
        bgcolor: 'action.hover',
        borderRadius: 3,
      }}
    >
      {demo}
    </Box>
  );
}
