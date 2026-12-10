'use client';

import { useState } from 'react';
import { Box, Button, Checkbox, Chip, CircularProgress, LinearProgress, Radio, Rating, Skeleton, Switch, TextField, Typography } from '@mui/material';

export function UiUxDemo({ index }: { index: number }) {
  const [on, setOn] = useState(false);
  const [value, setValue] = useState(2);
  const [count, setCount] = useState(4);
  const [message, setMessage] = useState('');
  const [items, setItems] = useState(4);
  const [loading, setLoading] = useState(false);
  const action = (text: string) => { setMessage(text); window.setTimeout(() => setMessage(''), 2500); };
  const dots = <Box sx={{ display: 'flex', gap: 1 }}>{[0, 1, 2].map((n) => <Box key={n} sx={{ width: 12, height: 12, bgcolor: 'primary.main', borderRadius: '50%', animation: `uxBounce 1s ${n * 0.15}s infinite` }} />)}</Box>;
  const row = <Box sx={{ width: 180 }}>{[0, 1, 2].map((n) => <Skeleton key={n} animation={index === 2 ? 'wave' : false} height={25} />)}</Box>;
  let demo: React.ReactNode;
  switch (index) {
    case 0: demo = <CircularProgress />; break;
    case 1: case 2: demo = row; break;
    case 3: demo = <Box sx={{ width: 40, height: 40, borderRadius: '50%', bgcolor: 'primary.main', animation: 'uxPulse 1.3s infinite' }} />; break;
    case 4: demo = <Button variant="outlined" onClick={() => action('새로고침 완료!')}>↓ 새로고침 체험</Button>; break;
    case 5: demo = <Box onScroll={(e) => { const el = e.currentTarget; if (el.scrollHeight - el.scrollTop - el.clientHeight < 10 && items < 16) setItems(items + 4); }} sx={{ height: 115, overflowY: 'auto', width: 190, border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>{Array.from({ length: items }, (_, i) => <Box key={i} sx={{ p: 1, borderBottom: '1px solid', borderColor: 'divider' }}>목록 항목 {i + 1}</Box>)}<Typography variant="caption">아래로 스크롤하세요</Typography></Box>; break;
    case 6: demo = <Box sx={{ bgcolor: 'background.paper', p: 2, borderRadius: 4 }}>{dots}</Box>; break;
    case 7: demo = dots; break;
    case 8: demo = <Box sx={{ display: 'flex', gap: 1 }}>{[0, 1, 2].map((n) => <Button key={n} aria-label={`${n + 1}페이지`} onClick={() => setValue(n)} sx={{ minWidth: 12, p: 0, width: value === n ? 25 : 12, height: 12, borderRadius: 8, bgcolor: value === n ? 'primary.main' : 'grey.400' }} />)}</Box>; break;
    case 9: demo = <Button onClick={() => setCount(count + 1)} sx={{ fontSize: 36 }}>🔔<Chip label={count} color="error" size="small" /></Button>; break;
    case 10: demo = <Button onClick={() => setOn(!on)} sx={{ fontSize: 36 }}>💬{!on && <Box sx={{ width: 10, height: 10, bgcolor: 'error.main', borderRadius: '50%' }} />}</Button>; break;
    case 11: demo = <Chip label="● LIVE" color="error" />; break;
    case 12: demo = <Box sx={{ width: 200 }}><LinearProgress variant="determinate" value={count * 10} /><Button onClick={() => setCount((count + 2) % 12)}>진행 {Math.min(count * 10, 100)}%</Button></Box>; break;
    case 13: demo = <Box sx={{ width: 200 }}><LinearProgress /></Box>; break;
    case 14: demo = <Box sx={{ display: 'flex', gap: 1 }}>{[1, 2, 3].map((n) => <Button key={n} variant={n <= value ? 'contained' : 'outlined'} onClick={() => setValue(n)}>{n}</Button>)}</Box>; break;
    case 15: demo = <Box sx={{ position: 'relative', display: 'inline-flex' }}><CircularProgress variant="determinate" value={count * 10} size={80} /><Button onClick={() => setCount((count + 2) % 12)} sx={{ position: 'absolute', inset: 0 }}>{Math.min(count * 10, 100)}%</Button></Box>; break;
    case 16: demo = <Box sx={{ width: 200 }}><LinearProgress variant="determinate" value={value * 20} /><Box onScroll={(e) => { const el = e.currentTarget; setValue((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 5); }} sx={{ height: 100, overflow: 'auto', p: 1 }}>{Array.from({ length: 8 }, (_, i) => <Typography key={i}>스크롤하여 읽어보세요 {i + 1}</Typography>)}</Box></Box>; break;
    case 17: demo = <Button variant="contained" disabled={loading} onClick={() => { setLoading(true); window.setTimeout(() => setLoading(false), 1800); }}>{loading ? <CircularProgress size={20} /> : '저장하기'}</Button>; break;
    case 18: demo = <Button onClick={() => setOn(!on)} sx={{ fontSize: 48, color: 'success.main', animation: on ? 'uxPulse .5s' : 'none' }}>✓</Button>; break;
    case 19: demo = <Checkbox checked={on} onChange={(e) => setOn(e.target.checked)} inputProps={{ 'aria-label': '선택 예제' }} />; break;
    case 20: demo = <Button variant="contained" onClick={() => action('🎉 ✨ 🎊 축하합니다! 🎊 ✨ 🎉')}>축하하기</Button>; break;
    case 21: demo = <Button variant="contained" onClick={() => action('복사했습니다')}>토스트 띄우기</Button>; break;
    case 22: demo = <Button variant="contained" onClick={() => setMessage('삭제했어요')}>삭제하기</Button>; break;
    case 23: demo = <Box key={count} sx={{ animation: on ? 'uxShake .35s' : 'none' }}><TextField size="small" error={on} label="비밀번호" helperText={on ? '비밀번호가 달라요' : '오류를 확인해 보세요'} /><Button onClick={() => { setOn(true); setCount(count + 1); }}>확인</Button></Box>; break;
    case 24: demo = <Button aria-label="좋아요" onClick={() => setOn(!on)} sx={{ fontSize: 48, color: on ? 'error.main' : 'grey.400' }}>♥</Button>; break;
    case 25: demo = <Box onDoubleClick={() => setOn(true)} sx={{ p: 4, borderRadius: 2, bgcolor: 'info.lighter', cursor: 'pointer', userSelect: 'none', textAlign: 'center' }}>🏞️ {on ? '❤️' : ''}<Typography variant="caption" display="block">두 번 눌러보세요</Typography></Box>; break;
    case 26: demo = <Button onClick={() => setOn(!on)} sx={{ fontSize: 44 }}>{on ? '🔖' : '♧'}</Button>; break;
    case 27: demo = <Rating value={value} onChange={(_, v) => setValue(v ?? 0)} />; break;
    case 28: demo = <Button onClick={() => setCount(count + 137)} sx={{ fontSize: 36, fontWeight: 800 }}>{count.toLocaleString()}</Button>; break;
    case 29: demo = <Button variant={on ? 'contained' : 'outlined'} onClick={() => setOn(!on)}>{on ? '♥ 찜했어요' : '♡ 찜하기'}</Button>; break;
    case 30: demo = <Switch checked={on} onChange={(e) => setOn(e.target.checked)} inputProps={{ 'aria-label': '설정 전환' }} />; break;
    case 31: demo = <Box>{['일', '주', '월'].map((label, n) => <Button key={label} variant={value === n ? 'contained' : 'text'} onClick={() => setValue(n)}>{label}</Button>)}</Box>; break;
    case 32: demo = <Box>{['옵션 1', '옵션 2', '옵션 3'].map((label, n) => <Box key={label}><Radio checked={value === n} onChange={() => setValue(n)} inputProps={{ 'aria-label': label }} />{label}</Box>)}</Box>; break;
    case 33: demo = <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'center' }}>{['여행', '맛집', '숙소', '쇼핑'].map((label, n) => <Chip key={label} label={label} color={value === n ? 'primary' : 'default'} onClick={() => setValue(n)} />)}</Box>; break;
    case 34: demo = <Box sx={{ display: 'flex', borderBottom: 1, borderColor: 'divider' }}>{['홈', '찜', '마이'].map((label, n) => <Button key={label} onClick={() => setValue(n)} sx={{ borderRadius: 0, borderBottom: value === n ? '3px solid' : '3px solid transparent' }}>{label}</Button>)}</Box>; break;
    default: demo = <Box><Button onClick={() => setCount(Math.max(0, count - 1))}>−</Button>{count}<Button onClick={() => setCount(count + 1)}>＋</Button></Box>;
  }
  return <Box sx={{ minHeight: 190, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 2, p: 2, bgcolor: 'action.hover', borderRadius: 3, '@keyframes uxBounce': { '0%, 80%, 100%': { transform: 'translateY(0)', opacity: .4 }, '40%': { transform: 'translateY(-9px)', opacity: 1 } }, '@keyframes uxPulse': { '50%': { transform: 'scale(1.25)', opacity: .55 } }, '@keyframes uxShake': { '25%, 75%': { transform: 'translateX(-7px)' }, '50%': { transform: 'translateX(7px)' } }, '@media (prefers-reduced-motion: reduce)': { '*': { animation: 'none !important' } } }}>
    {demo}{message && <Box role="status" sx={{ bgcolor: 'grey.800', color: 'white', px: 2, py: 1, borderRadius: 1 }}>{message} {index === 22 && <Button size="small" onClick={() => setMessage('실행을 취소했어요')}>되돌리기</Button>}</Box>}
  </Box>;
}
