'use client';

import { useState } from 'react';

import {
  Box,
  Chip,
  Alert,
  Paper,
  Avatar,
  Button,
  Slider,
  Divider,
  Tooltip,
  MenuItem,
  Accordion,
  TextField,
  IconButton,
  Typography,
  ButtonGroup,
  Autocomplete,
  LinearProgress,
  AccordionDetails,
  AccordionSummary,
} from '@mui/material';

/** Self-contained examples: overlays remain within the preview instead of covering the app. */
export function UiUxExtraDemo({ index }: { index: number }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(0);
  const [text, setText] = useState('');
  const [range, setRange] = useState<number[]>([20, 70]);
  const [saved, setSaved] = useState(false);
  const [items, setItems] = useState(['사과', '바나나', '복숭아']);
  const [notice, setNotice] = useState('');
  const panel = (title: string, content: React.ReactNode) => (
    <Paper elevation={4} sx={{ p: 2, minWidth: 220 }}>
      <Typography variant="subtitle2">{title}</Typography>
      <Box sx={{ mt: 1 }}>{content}</Box>
      <Button size="small" onClick={() => setOpen(false)}>
        닫기
      </Button>
    </Paper>
  );
  const menu = (labels: string[]) => (
    <Box>
      {labels.map((label) => (
        <MenuItem
          key={label}
          onClick={() => {
            setText(label);
            setOpen(false);
          }}
        >
          {label}
        </MenuItem>
      ))}
    </Box>
  );
  let demo: React.ReactNode;
  switch (index) {
    case 0:
      demo = (
        <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'primary.lighter' }}>
          <Typography variant="h6">더 나은 하루의 시작</Typography>
          <Typography variant="body2">당신을 위한 작은 도구</Typography>
          <Button variant="contained" size="small" onClick={() => setSaved(!saved)}>
            {saved ? '시작했어요' : '시작하기'}
          </Button>
        </Box>
      );
      break;
    case 1:
      demo = (
        <Box>
          <Typography sx={{ textDecoration: 'line-through' }} color="text.secondary">
            정가 190,000원
          </Typography>
          <Typography variant="h5" color="primary">
            할인가 129,000원
          </Typography>
        </Box>
      );
      break;
    case 2:
    case 37:
    case 48:
    case 53:
      demo = (
        <>
          <Button variant="contained" onClick={() => setOpen(true)}>
            {index === 48 ? '이미지 확대' : index === 37 ? '삭제하기' : '대화상자 열기'}
          </Button>
          {open && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                bgcolor: 'rgba(0,0,0,.4)',
                display: 'grid',
                placeItems: 'center',
                zIndex: 1,
                borderRadius: 3,
              }}
            >
              {panel(
                index === 37 ? '정말 삭제할까요?' : index === 48 ? '이미지 미리보기' : '안내',
                index === 48 ? (
                  <Typography fontSize={65}>🏞️</Typography>
                ) : (
                  <Typography variant="body2">
                    {index === 37 ? '이 작업을 확인해 주세요.' : '내용을 확인해 주세요.'}
                  </Typography>
                )
              )}
            </Box>
          )}
        </>
      );
      break;
    case 3:
    case 4:
      demo = (
        <>
          <Button variant="contained" onClick={() => setOpen(true)}>
            {index === 3 ? '바텀시트 열기' : '드로어 열기'}
          </Button>
          {open && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                bgcolor: 'rgba(0,0,0,.3)',
                borderRadius: 3,
                overflow: 'hidden',
                display: 'flex',
                alignItems: index === 3 ? 'end' : 'stretch',
                justifyContent: 'start',
              }}
            >
              <Paper sx={{ p: 2, width: index === 3 ? '100%' : '70%' }}>
                <Typography variant="subtitle2">{index === 3 ? '공유하기' : '메뉴'}</Typography>
                {menu(['홈', '설정', '닫기'])}
              </Paper>
            </Box>
          )}
        </>
      );
      break;
    case 5:
      demo = (
        <Box
          sx={{
            width: 210,
            height: 110,
            position: 'relative',
            bgcolor: 'background.paper',
            borderRadius: 2,
            p: 1,
          }}
        >
          목록 화면
          <IconButton
            aria-label="새 글 작성"
            onClick={() => setSaved(!saved)}
            sx={{
              position: 'absolute',
              right: 8,
              bottom: 8,
              bgcolor: 'primary.main',
              color: 'white',
            }}
          >
            {' '}
            {saved ? '✓' : '+'}
          </IconButton>
        </Box>
      );
      break;
    case 6:
      demo = (
        <TextField
          type="date"
          label="날짜 선택"
          size="small"
          defaultValue="2026-12-10"
          InputLabelProps={{ shrink: true }}
        />
      );
      break;
    case 7:
      demo = (
        <>
          <Button onClick={() => setValue(value + 1)}>다시 보기</Button>
          <Box
            key={value}
            sx={{
              p: 2,
              bgcolor: 'primary.main',
              color: 'white',
              borderRadius: 2,
              animation: 'fadeUp .8s ease both',
              '@keyframes fadeUp': {
                from: { opacity: 0, transform: 'translateY(20px)' },
                to: { opacity: 1, transform: 'translateY(0)' },
              },
              '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            }}
          >
            안녕하세요!
          </Box>
        </>
      );
      break;
    case 8:
      demo = (
        <Tooltip title="이 버튼에 대한 설명" arrow>
          <Button variant="outlined">마우스를 올려 보세요</Button>
        </Tooltip>
      );
      break;
    case 9:
      demo = (
        <Box sx={{ position: 'relative' }}>
          <Button onClick={() => setOpen(!open)}>정보 보기</Button>
          {open && panel('상세 정보', '버튼 옆에 표시되는 추가 내용입니다.')}
        </Box>
      );
      break;
    case 10:
      demo = (
        <TextField
          select
          label="정렬"
          size="small"
          value={text || '추천순'}
          onChange={(e) => setText(e.target.value)}
          sx={{ minWidth: 170 }}
        >
          {['추천순', '최신순', '인기순'].map((x) => (
            <MenuItem key={x} value={x}>
              {x}
            </MenuItem>
          ))}
        </TextField>
      );
      break;
    case 11:
      demo = (
        <Accordion sx={{ width: 230 }}>
          <AccordionSummary expandIcon="⌄">자주 묻는 질문</AccordionSummary>
          <AccordionDetails>여기에 답변이 표시됩니다.</AccordionDetails>
        </Accordion>
      );
      break;
    case 12:
      demo = (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Button onClick={() => setText('홈')}>홈</Button> /{' '}
          <Button onClick={() => setText('상품')}>상품</Button> / {text || '상세'}
        </Box>
      );
      break;
    case 13:
      demo = (
        <Box>
          <Button onClick={() => setValue(Math.max(0, value - 1))}>‹</Button>
          {[1, 2, 3, 4].map((n) => (
            <Button
              key={n}
              variant={value === n - 1 ? 'contained' : 'text'}
              onClick={() => setValue(n - 1)}
            >
              {n}
            </Button>
          ))}
          <Button onClick={() => setValue(Math.min(3, value + 1))}>›</Button>
        </Box>
      );
      break;
    case 14:
      demo = (
        <TextField
          label="검색"
          size="small"
          value={text}
          onChange={(e) => setText(e.target.value)}
          helperText={text ? `“${text}” 검색 중` : '검색어를 입력하세요'}
        />
      );
      break;
    case 15:
      demo = (
        <Autocomplete
          options={['서울', '부산', '제주', '대구', '인천']}
          sx={{ width: 220 }}
          renderInput={(params) => <TextField {...params} size="small" label="도시 검색" />}
        />
      );
      break;
    case 16:
      demo = (
        <Box sx={{ width: 200 }}>
          음량 {value}
          <Slider value={value} onChange={(_, v) => setValue(v as number)} aria-label="음량" />
        </Box>
      );
      break;
    case 17:
      demo = (
        <Box sx={{ width: 200 }}>
          가격 {range[0]} ~ {range[1]}
          <Slider
            value={range}
            onChange={(_, v) => setRange(v as number[])}
            getAriaLabel={() => '가격 범위'}
          />
        </Box>
      );
      break;
    case 18:
      demo = (
        <Button variant="outlined" component="label">
          파일 선택
          <input type="file" hidden onChange={(e) => setText(e.target.files?.[0]?.name || '')} />
          {text && <Typography variant="caption"> {text}</Typography>}
        </Button>
      );
      break;
    case 19:
      demo = (
        <Box textAlign="center">
          <Typography fontSize={40}>📭</Typography>
          <Typography>아직 항목이 없어요</Typography>
          <Button onClick={() => setSaved(true)}>
            {saved ? '새 항목 준비됨' : '첫 항목 만들기'}
          </Button>
        </Box>
      );
      break;
    case 20:
      demo = (
        <Alert
          severity={saved ? 'success' : 'error'}
          action={<Button onClick={() => setSaved(true)}>다시 시도</Button>}
        >
          {saved ? '연결되었습니다' : '연결할 수 없습니다'}
        </Alert>
      );
      break;
    case 21:
      demo = (
        <TextField
          label="이메일"
          size="small"
          value={text}
          onChange={(e) => setText(e.target.value)}
          error={!!text && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)}
          helperText={
            text && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)
              ? '올바른 이메일을 입력하세요'
              : '이메일을 입력하세요'
          }
        />
      );
      break;
    case 22:
      demo = (
        <Box>
          <TextField label="비밀번호" type={open ? 'text' : 'password'} size="small" />
          <Button onClick={() => setOpen(!open)}>{open ? '숨기기' : '표시'}</Button>
        </Box>
      );
      break;
    case 23:
      demo = (
        <TextField
          label="소개"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 30))}
          helperText={`${text.length} / 30`}
          size="small"
        />
      );
      break;
    case 24:
      demo = (
        <Button
          variant="outlined"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText('https://example.com');
              setNotice('복사 완료');
            } catch {
              setNotice('복사하지 못했습니다');
            }
          }}
        >
          링크 복사 {notice}
        </Button>
      );
      break;
    case 25:
      demo = (
        <IconButton
          aria-label="좋아요"
          color={saved ? 'error' : 'default'}
          onClick={() => setSaved(!saved)}
        >
          ♥
        </IconButton>
      );
      break;
    case 26:
    case 27:
    case 59:
    case 62:
      demo = (
        <Box>
          <Button variant="outlined" onClick={() => setOpen(!open)}>
            {index === 26 ? '☰ 메뉴' : index === 59 ? '👤 프로필' : '⋮ 더보기'}
          </Button>
          {open && (
            <Paper elevation={3}>
              {menu(index === 59 ? ['내 계정', '설정', '로그아웃'] : ['보기', '편집', '삭제'])}
            </Paper>
          )}
          {text && <Typography variant="caption">{text} 선택됨</Typography>}
        </Box>
      );
      break;
    case 28:
    case 54:
      demo = (
        <Box>
          <ButtonGroup>
            {['홈', '검색', '마이'].map((x, n) => (
              <Button
                key={x}
                variant={value === n ? 'contained' : 'outlined'}
                onClick={() => setValue(n)}
              >
                {x}
              </Button>
            ))}
          </ButtonGroup>
          <Typography sx={{ mt: 1 }}>{['홈', '검색', '마이'][value]} 화면</Typography>
        </Box>
      );
      break;
    case 29:
    case 49:
      demo = (
        <Box textAlign="center">
          <Typography fontSize={55}>{['🏞️', '🌅', '🌊'][value]}</Typography>
          <Button onClick={() => setValue((value + 2) % 3)}>이전</Button>
          {value + 1} / 3<Button onClick={() => setValue((value + 1) % 3)}>다음</Button>
        </Box>
      );
      break;
    case 30:
      demo = (
        <Box>
          <Button onClick={() => setOpen(!open)}>← 뒤로</Button>
          <Typography>{open ? '이전 목록' : '상세 화면'}</Typography>
        </Box>
      );
      break;
    case 31:
      demo = (
        <Paper sx={{ p: 2, width: 200 }}>
          <Typography fontSize={36}>🌿</Typography>
          <Typography variant="subtitle1">오늘의 추천</Typography>
          <Typography variant="body2">관련 정보를 한데 묶습니다.</Typography>
          <Button onClick={() => setSaved(!saved)}>{saved ? '저장됨' : '자세히'}</Button>
        </Paper>
      );
      break;
    case 32:
      demo = (
        <Paper sx={{ width: 220 }}>
          {['알림 설정', '화면 설정', '계정 관리'].map((x) => (
            <MenuItem key={x} onClick={() => setText(x)}>
              {x} ›
            </MenuItem>
          ))}
          <Typography variant="caption">{text}</Typography>
        </Paper>
      );
      break;
    case 33:
      demo = (
        <Box sx={{ width: 200 }}>
          <Typography>첫 번째 영역</Typography>
          <Divider sx={{ my: 2 }} />
          <Typography>두 번째 영역</Typography>
        </Box>
      );
      break;
    case 34:
      demo = (
        <Box sx={{ height: 130, overflow: 'auto', width: 220 }}>
          <Box sx={{ position: 'sticky', top: 0, bgcolor: 'primary.main', color: 'white', p: 1 }}>
            고정 헤더
          </Box>
          {Array.from({ length: 8 }, (_, n) => (
            <Box sx={{ p: 1 }} key={n}>
              목록 {n + 1}
            </Box>
          ))}
        </Box>
      );
      break;
    case 35:
      demo = (
        <Alert severity="info" onClose={() => setSaved(true)}>
          {saved ? '확인했습니다' : '새로운 기능을 확인하세요!'}
        </Alert>
      );
      break;
    case 36:
      demo = (
        <Alert
          severity={saved ? 'success' : 'warning'}
          action={<Button onClick={() => setSaved(!saved)}>전환</Button>}
        >
          {saved ? '저장되었습니다.' : '입력 내용을 확인해 주세요.'}
        </Alert>
      );
      break;
    case 38:
      demo = (
        <Box sx={{ width: 210 }}>
          <Paper sx={{ p: 2 }}>
            메시지 항목{' '}
            <Button onClick={() => setSaved(!saved)}>{saved ? '되돌리기' : '← 밀어 삭제'}</Button>
          </Paper>
          <Typography>{saved ? '삭제됨' : '옆으로 밀면 삭제가 나타납니다'}</Typography>
        </Box>
      );
      break;
    case 39:
      demo = (
        <Box>
          {items.map((x, n) => (
            <Paper
              key={x}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', String(n))}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                const from = Number(e.dataTransfer.getData('text/plain'));
                const next = [...items];
                const [item] = next.splice(from, 1);
                next.splice(n, 0, item);
                setItems(next);
              }}
              sx={{ p: 1, cursor: 'grab', mb: 0.5 }}
            >
              ☰ {x}
            </Paper>
          ))}
          <Typography variant="caption">항목을 끌어 순서를 바꿔 보세요</Typography>
        </Box>
      );
      break;
    case 40:
    case 55:
      demo = (
        <Box>
          {['전체', '여행', '맛집'].map((x) => (
            <Chip
              sx={{ m: 0.5 }}
              key={x}
              label={x}
              color={text === x ? 'primary' : 'default'}
              onClick={() => setText(x)}
              onDelete={index === 55 && text === x ? () => setText('') : undefined}
            />
          ))}
          <Typography>{text || '전체'} 항목</Typography>
        </Box>
      );
      break;
    case 41:
      demo = (
        <Box>
          <Button onClick={() => setSaved(!saved)}>가격 {saved ? '높은순' : '낮은순'} ⇅</Button>
          {(saved ? [9000, 5000, 1000] : [1000, 5000, 9000]).map((n) => (
            <Typography key={n}>{n.toLocaleString()}원</Typography>
          ))}
        </Box>
      );
      break;
    case 42:
    case 52:
      demo = (
        <Box textAlign="center">
          <Typography variant="subtitle1">
            {index === 42
              ? ['반가워요!', '기능을 살펴보세요', '준비 완료!'][value]
              : ['기본 정보', '연락처', '확인'][value]}
          </Typography>
          <LinearProgress variant="determinate" value={((value + 1) / 3) * 100} sx={{ my: 2 }} />
          <Button onClick={() => setValue((value + 1) % 3)}>다음 단계</Button>
        </Box>
      );
      break;
    case 43:
      demo = (
        <Button size="large" variant="contained" onClick={() => setSaved(true)}>
          {saved ? '시작했어요!' : '무료로 시작하기'}
        </Button>
      );
      break;
    case 44:
      demo = (
        <Box>
          <Button variant="outlined" onClick={() => setNotice('로그인 예시입니다')}>
            G로 계속하기
          </Button>
          <Typography variant="caption" display="block">
            {notice}
          </Typography>
        </Box>
      );
      break;
    case 45:
      demo = (
        <Box textAlign="center">
          <Typography variant="h4">00:{String(30 - value).padStart(2, '0')}</Typography>
          <Button onClick={() => setValue(Math.min(30, value + 1))}>1초 지남</Button>
          <Button onClick={() => setValue(0)}>초기화</Button>
        </Box>
      );
      break;
    case 46:
      demo = (
        <Box>
          <Typography variant="h4" color="primary">
            {value.toLocaleString()}
          </Typography>
          <Button
            onClick={() => {
              let n = 0;
              const timer = window.setInterval(() => {
                n += 20;
                setValue(n);
                if (n >= 1000) window.clearInterval(timer);
              }, 20);
            }}
          >
            숫자 올리기
          </Button>
        </Box>
      );
      break;
    case 47:
      demo = (
        <Box>
          <Button onClick={() => setSaved(true)}>삭제</Button>
          {saved && (
            <Alert action={<Button onClick={() => setSaved(false)}>실행 취소</Button>}>
              삭제했습니다
            </Alert>
          )}
        </Box>
      );
      break;
    case 50:
      demo = (
        <TextField
          label="이름"
          value={text}
          onChange={(e) => setText(e.target.value)}
          size="small"
        />
      );
      break;
    case 51:
      demo = (
        <Box>
          <Button onClick={() => setOpen(!open)}>고급 옵션 {open ? '▴' : '▾'}</Button>
          {open && <TextField label="추가 조건" size="small" />}
        </Box>
      );
      break;
    case 56:
      demo = (
        <Box>
          <Paper sx={{ p: 2, bgcolor: 'primary.lighter' }}>안녕하세요!</Paper>
          <Button size="small" onClick={() => setSaved(!saved)}>
            {saved ? '읽음 ✓✓' : '전송됨 ✓'}
          </Button>
        </Box>
      );
      break;
    case 57:
      demo = (
        <Box>
          <Avatar>김</Avatar>
          <Chip
            size="small"
            color={saved ? 'default' : 'success'}
            label={saved ? '자리 비움' : '온라인'}
            onClick={() => setSaved(!saved)}
          />
        </Box>
      );
      break;
    case 58:
      demo = (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Avatar>김</Avatar>
          <Avatar sx={{ bgcolor: 'primary.main' }}>UX</Avatar>
          <Avatar>👩</Avatar>
        </Box>
      );
      break;
    case 60:
      demo = (
        <ButtonGroup>
          {['왼쪽', '가운데', '오른쪽'].map((x, n) => (
            <Button
              key={x}
              variant={n === value ? 'contained' : 'outlined'}
              onClick={() => setValue(n)}
            >
              {x}
            </Button>
          ))}
        </ButtonGroup>
      );
      break;
    case 61:
      demo = (
        <Box>
          <ButtonGroup variant="contained">
            <Button onClick={() => setNotice('저장했습니다')}>저장</Button>
            <Button onClick={() => setOpen(!open)}>▾</Button>
          </ButtonGroup>
          {open && <Paper>{menu(['다른 이름으로 저장', '복사본 저장'])}</Paper>}
          <Typography>{notice || text}</Typography>
        </Box>
      );
      break;
    default:
      demo = (
        <Box>
          <Typography>색상을 선택하세요</Typography>
          <input
            aria-label="색상 선택"
            type="color"
            value={text || '#0088ff'}
            onChange={(e) => setText(e.target.value)}
          />
          <Box sx={{ width: 90, height: 50, borderRadius: 1, bgcolor: text || '#0088ff' }} />
        </Box>
      );
  }
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: 190,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 1,
        p: 2,
        bgcolor: 'action.hover',
        borderRadius: 3,
        overflow: 'hidden',
      }}
    >
      {demo}
    </Box>
  );
}
