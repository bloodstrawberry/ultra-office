'use client';

import { useState } from 'react';

import {
  Box,
  Chip,
  Alert,
  Paper,
  Button,
  Checkbox,
  TextField,
  Typography,
  LinearProgress,
} from '@mui/material';

/** Small, self-contained visual examples; no external account or data is changed. */
export function UiUxConceptVisual({ index, applied }: { index: number; applied: boolean }) {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  const [width, setWidth] = useState(230);
  const button = (label: string) => (
    <Button
      size="small"
      variant={applied ? 'contained' : 'text'}
      onClick={() => setActive(!active)}
    >
      {label}
    </Button>
  );
  const row = (labels: string[]) => (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.7 }}>
      {labels.map((x) => (
        <Chip key={x} size="small" label={x} />
      ))}
    </Box>
  );
  switch (index) {
    case 0:
      return (
        <Box sx={{ textAlign: 'center' }}>
          <Paper
            onClick={() => setActive(!active)}
            sx={{
              width: 100,
              height: 100,
              mx: 'auto',
              position: 'relative',
              bgcolor: '#deebf9',
              cursor: 'pointer',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                right: 14,
                top: 28,
                width: 7,
                height: 42,
                bgcolor: '#637d98',
                borderRadius: 2,
              }}
            />
          </Paper>
          {applied && <Chip size="small" label="← 당기세요" sx={{ mt: 1 }} />}
          {active && (
            <Typography variant="caption" display="block">
              문이 열렸습니다
            </Typography>
          )}
        </Box>
      );
    case 1:
      return (
        <Box>
          <Typography variant="body2">계정이 없으신가요?</Typography>
          <Button
            onClick={() => setActive(true)}
            sx={{
              p: 0,
              minWidth: 0,
              color: applied ? 'primary.main' : 'text.primary',
              textDecoration: applied ? 'underline' : 'none',
            }}
          >
            회원가입
          </Button>
          {active && <Alert severity="success">가입 화면으로 이동합니다</Alert>}
        </Box>
      );
    case 2:
    case 39:
      return (
        <Box>
          {button(index === 2 ? '파일 업로드' : '저장하기')}
          {active && applied && (
            <Box>
              <LinearProgress sx={{ mt: 1 }} />
              <Typography variant="caption">처리 중입니다</Typography>
            </Box>
          )}
        </Box>
      );
    case 3:
      return (
        <Box>
          <Typography>상품 1개 · 15,000원</Typography>
          {button(applied ? '주문하기' : '트랜잭션 커밋')}
          {active && <Alert severity="success">주문이 접수되었습니다</Alert>}
        </Box>
      );
    case 4:
      return (
        <Box>
          <Paper sx={{ p: 1 }}>{active ? '항목이 삭제되었습니다' : '📝 프로젝트 메모'}</Paper>
          {!active ? (
            <Button onClick={() => setActive(true)}>삭제</Button>
          ) : (
            applied && <Button onClick={() => setActive(false)}>실행 취소</Button>
          )}
        </Box>
      );
    case 5:
      return (
        <Box sx={{ display: 'flex', gap: 1 }}>
          {[1, 2].map((n) => (
            <Paper key={n} sx={{ p: 1, flex: 1 }}>
              <Typography variant="caption">편집 화면 {n}</Typography>
              <Box>{button(applied ? '저장' : n === 1 ? '확인' : '완료')}</Box>
            </Paper>
          ))}
        </Box>
      );
    case 6:
      return (
        <Box>
          <Typography variant="body2">예약일 선택</Typography>
          <TextField
            size="small"
            type="date"
            inputProps={{ min: applied ? new Date().toISOString().slice(0, 10) : undefined }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {button('예약')}
        </Box>
      );
    case 7:
      return (
        <Box>
          <TextField
            size="small"
            label="검색어"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {applied && (
            <Box sx={{ mt: 1 }}>
              {['카페', '여행'].map((x) => (
                <Chip key={x} label={x} size="small" onClick={() => setInput(x)} />
              ))}
            </Box>
          )}
        </Box>
      );
    case 8:
      return (
        <Box>
          {button('저장')}
          {applied && <Typography variant="caption"> 단축키 Ctrl / ⌘ + S</Typography>}
        </Box>
      );
    case 9:
    case 31:
      return (
        <Box>
          {!applied && row(['이벤트', '추천', '공지', '광고', '혜택', '설정'])}
          <Paper sx={{ p: 1, mt: 1 }}>
            <Typography>결제 금액 15,000원</Typography>
            {button('결제하기')}
          </Paper>
        </Box>
      );
    case 10:
    case 32:
      return (
        <Box>
          <TextField
            size="small"
            error
            label="이메일"
            defaultValue="hello@"
            helperText={applied ? '이메일 주소를 확인해 주세요' : '오류 코드 403'}
          />
          {applied && <Button size="small">도움말</Button>}
        </Box>
      );
    case 11:
      return (
        <Box>
          <TextField
            size="small"
            label="비밀번호"
            helperText={applied ? '8자 이상 입력해 주세요' : undefined}
          />
          {applied && (
            <Button size="small" onClick={() => setActive(!active)}>
              도움말 {active ? '닫기' : '보기'}
            </Button>
          )}
          {active && <Alert severity="info">영문과 숫자를 조합해 보세요.</Alert>}
        </Box>
      );
    case 12:
      return (
        <Box>
          <Typography sx={{ fontSize: applied ? 23 : 14, fontWeight: applied ? 800 : 400 }}>
            오늘의 추천
          </Typography>
          <Typography variant="body2">취향에 맞는 상품을 살펴보세요.</Typography>
          {button('자세히 보기')}
        </Box>
      );
    case 13:
      return (
        <Box sx={{ display: 'grid', gap: applied ? 2 : 0 }}>
          <Paper sx={{ p: applied ? 1 : 0 }}>제목 · 내용</Paper>
          <Paper sx={{ p: applied ? 1 : 0 }}>다른 카드 · 내용</Paper>
        </Box>
      );
    case 14:
      return (
        <Box sx={{ display: 'grid', gap: applied ? 2 : 0.1 }}>
          <Box>
            <Typography variant="caption">이름</Typography>
            <TextField size="small" placeholder="이름" />
          </Box>
          <Box>
            <Typography variant="caption">이메일</Typography>
            <TextField size="small" placeholder="이메일" />
          </Box>
        </Box>
      );
    case 15:
      return (
        <Box sx={{ display: 'flex', gap: 1 }}>
          {['저장', '저장', '저장'].map((x, n) => (
            <Button
              key={n}
              size="small"
              variant="contained"
              color={applied ? 'primary' : (['primary', 'error', 'success'] as const)[n]}
            >
              {x}
            </Button>
          ))}
        </Box>
      );
    case 16:
      return (
        <Box sx={{ bgcolor: 'white', p: 2 }}>
          <Typography sx={{ color: applied ? '#202c39' : '#d2d7db' }}>
            읽기 쉬운 본문 텍스트
          </Typography>
          <Button onClick={() => setActive(!active)}>비교하기</Button>
        </Box>
      );
    case 17:
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            alignItems: applied ? 'flex-start' : 'center',
          }}
        >
          <Button variant="outlined">이름 입력</Button>
          <Button variant="outlined" sx={{ ml: applied ? 0 : 6 }}>
            이메일 입력
          </Button>
          <Button variant="contained" sx={{ ml: applied ? 0 : -6 }}>
            확인
          </Button>
        </Box>
      );
    case 18:
      return (
        <Box>
          {row(
            applied
              ? ['색상: primary', '간격: spacing 2', '버튼: primary']
              : ['#0088ff', '16px', 'blue']
          )}
          <Button onClick={() => setActive(!active)}>토큰 사용 {active ? '확인' : '예시'}</Button>
        </Box>
      );
    case 19:
    case 20:
      return (
        <Box>
          <Typography variant="caption">{index === 19 ? '공통 컴포넌트' : '버튼 상태'}</Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <Button variant="contained">기본</Button>
            {applied && (
              <>
                <Button variant="contained" disabled>
                  비활성
                </Button>
                <Button variant="outlined" sx={{ outline: '2px solid #1485ef' }}>
                  포커스
                </Button>
              </>
            )}
          </Box>
        </Box>
      );
    case 21:
    case 22:
    case 23:
      return (
        <Box>
          <Button onClick={() => setWidth(width === 230 ? 120 : 230)}>화면 너비 변경</Button>
          <Box
            sx={{
              width,
              maxWidth: '100%',
              overflow: 'hidden',
              border: 1,
              borderColor: 'divider',
              display: 'grid',
              gridTemplateColumns: applied && width < 200 ? '1fr' : 'repeat(3, 1fr)',
              gap: 0.5,
              p: 0.5,
            }}
          >
            {['A', 'B', 'C'].map((x) => (
              <Paper key={x} sx={{ p: 1, textAlign: 'center', bgcolor: 'primary.lighter' }}>
                {x}
              </Paper>
            ))}
          </Box>
        </Box>
      );
    case 24:
      return (
        <Box>
          {row(
            applied ? ['여행 찾기', '예약 확인', '고객 지원'] : ['사업 1팀', '운영 2팀', '기술 3팀']
          )}
          {button('메뉴 선택')}
        </Box>
      );
    case 25:
    case 26:
      return (
        <Box>
          {row(
            index === 25
              ? applied
                ? ['가입 시작', '정보 입력', '완료']
                : ['가입']
              : applied
                ? ['검색', '예약', '여행', '후기']
                : ['결제']
          )}
          <Button onClick={() => setCount((count + 1) % 4)}>다음 단계 {count + 1}</Button>
        </Box>
      );
    case 27:
      return (
        <Paper sx={{ p: 1 }}>
          <Typography fontWeight="bold">
            👤 {applied ? '출퇴근 중 예약하는 직장인' : '모든 사용자'}
          </Typography>
          {applied && <Typography variant="body2">목표: 짧은 시간에 예약하기</Typography>}
        </Paper>
      );
    case 28:
      return (
        <Box>
          <Typography>과제: 원하는 날짜를 예약해 보세요</Typography>
          {button(applied ? '사용자 관찰 시작' : '화면 확인')}
          {active && (
            <Alert severity="info">
              {applied ? '수행 과정을 관찰합니다' : '화면을 확인했습니다'}
            </Alert>
          )}
        </Box>
      );
    case 29:
      return (
        <Paper sx={{ p: 1 }}>
          <Typography variant="subtitle2">사용성 점검표</Typography>
          {(applied
            ? ['상태가 보이나요?', '실수를 되돌릴 수 있나요?', '오류 해결법이 있나요?']
            : ['화면 확인']
          ).map((x) => (
            <Box key={x}>
              <Checkbox size="small" />
              {x}
            </Box>
          ))}
        </Paper>
      );
    case 30:
      return (
        <Box sx={{ display: 'flex', gap: 1 }}>
          {['A', 'B'].slice(0, applied ? 2 : 1).map((x) => (
            <Paper key={x} sx={{ p: 1 }}>
              <Typography>버전 {x}</Typography>
              <Button variant="contained" size="small" onClick={() => setActive(!active)}>
                {x === 'A' ? '시작하기' : '무료로 시작'}
              </Button>
            </Paper>
          ))}
        </Box>
      );
    case 33:
      return (
        <Box>
          <Button
            variant="contained"
            onClick={() => setCount(count + 1)}
            sx={{ minWidth: applied ? 48 : 20, minHeight: applied ? 48 : 20, p: applied ? 1 : 0 }}
          >
            ♥
          </Button>
          <Typography variant="caption" display="block">
            누른 횟수 {count}
          </Typography>
        </Box>
      );
    case 34:
      return (
        <Box>
          <Paper sx={{ p: 2, bgcolor: '#d9efff' }}>🌅 제주 바다</Paper>
          {applied && (
            <Typography variant="caption">대체 텍스트: 해 질 무렵의 제주 바다</Typography>
          )}
        </Box>
      );
    case 35:
      return (
        <Box>
          <Button aria-label={applied ? '검색' : undefined} onClick={() => setActive(!active)}>
            ⌕
          </Button>
          <Typography variant="body2">
            스크린 리더: {applied ? '검색, 버튼' : '이름 없는 버튼'}
          </Typography>
        </Box>
      );
    case 36:
      return (
        <Box>
          <Button onClick={() => setCount(count + 1)}>다시 재생</Button>
          <Box
            key={count}
            sx={{
              width: 30,
              height: 30,
              bgcolor: 'primary.main',
              animation: applied ? 'none' : 'conceptMove 1s infinite alternate',
              '@keyframes conceptMove': {
                from: { transform: 'translateX(0)' },
                to: { transform: 'translateX(130px)' },
              },
              '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
            }}
          />
        </Box>
      );
    case 37:
      return (
        <Box>
          {button('가입하기')}
          {applied && <Button onClick={() => setActive(!active)}>구독 해지</Button>}
          {active && <Alert severity="info">요청을 확인했습니다</Alert>}
        </Box>
      );
    case 38:
      return (
        <Box
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            setActive(true);
          }}
        >
          <TextField size="small" label="이메일" type="email" required />
          <Button type="submit">제출</Button>
          {applied && <Typography variant="caption"> 기본 양식 + 입력 도움말</Typography>}
          {active && <Alert severity="success">입력 완료</Alert>}
        </Box>
      );
    case 40:
      return (
        <Box sx={{ textAlign: 'center', maxWidth: 240 }}>
          <Typography fontSize={30}>⌕</Typography>
          <Typography variant="subtitle2">검색 결과가 없습니다</Typography>
          {applied && (
            <>
              <Typography variant="caption">
                맞춤법을 확인하거나 다른 검색어를 사용해 보세요.
              </Typography>
              <Box>
                {['가방', '신발'].map((x) => (
                  <Chip
                    key={x}
                    label={x}
                    size="small"
                    onClick={() => setInput(x)}
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Box>
              <Typography variant="caption">{input && `${input} 검색`}</Typography>
            </>
          )}
        </Box>
      );
    case 41:
      return (
        <Box sx={{ textAlign: 'center' }}>
          <Typography fontSize={32}>▤</Typography>
          <Typography variant="subtitle2">
            {active ? '새 프로젝트' : '프로젝트가 없습니다'}
          </Typography>
          {applied && !active && (
            <>
              <Typography variant="caption" display="block">
                첫 프로젝트를 만들어 시작하세요.
              </Typography>
              <Button variant="contained" size="small" onClick={() => setActive(true)}>
                프로젝트 만들기
              </Button>
            </>
          )}
        </Box>
      );
    case 42:
      return (
        <Box>
          <TextField
            label="이메일"
            size="small"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            error={active}
            helperText={active && applied ? '이메일 주소에 @를 포함해 주세요.' : ' '}
          />
          <Button size="small" onClick={() => setActive(!input.includes('@'))}>
            가입하기
          </Button>
          {active && !applied && <Alert severity="error">오류</Alert>}
        </Box>
      );
    case 43:
      return (
        <Paper variant="outlined" sx={{ p: 2, maxWidth: 250 }}>
          <Typography variant="subtitle2">{applied ? '프로젝트를 삭제할까요?' : '확인'}</Typography>
          {applied && (
            <Typography variant="caption">‘여름 여행’과 관련 데이터가 삭제됩니다.</Typography>
          )}
          <Box sx={{ mt: 1 }}>
            <Button size="small" onClick={() => setActive(false)}>
              취소
            </Button>
            <Button size="small" color="error" variant="contained" onClick={() => setActive(true)}>
              {applied ? '프로젝트 삭제' : '확인'}
            </Button>
          </Box>
          {active && <Typography variant="caption">삭제 예시가 실행됐습니다.</Typography>}
        </Paper>
      );
    case 44:
      return (
        <Box sx={{ maxWidth: 240 }}>
          {button('사진 첨부')}
          {active && (
            <Alert severity="info" sx={{ mt: 1 }}>
              {applied
                ? '사진을 첨부하려면 사진 선택이 필요합니다.'
                : '카메라 권한을 허용하시겠습니까?'}
              <Box>
                <Button size="small" onClick={() => setActive(false)}>
                  나중에
                </Button>
                <Button size="small" onClick={() => setActive(false)}>
                  계속
                </Button>
              </Box>
            </Alert>
          )}
        </Box>
      );
    case 45:
      return (
        <Box>
          <TextField
            label="문서 제목"
            size="small"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <Button onClick={() => setActive(true)}>← 뒤로</Button>
          {active &&
            (applied ? (
              <Alert severity="warning">
                변경 내용이 저장되지 않았습니다.
                <Box>
                  <Button size="small" onClick={() => setActive(false)}>
                    계속 편집
                  </Button>
                  <Button
                    size="small"
                    onClick={() => {
                      setInput('');
                      setActive(false);
                    }}
                  >
                    나가기
                  </Button>
                  <Button size="small" onClick={() => setActive(false)}>
                    저장
                  </Button>
                </Box>
              </Alert>
            ) : (
              <Typography variant="caption">이전 화면으로 이동</Typography>
            ))}
        </Box>
      );
    case 46:
      return (
        <Box sx={{ textAlign: 'center' }}>
          <Typography fontSize={28}>☁</Typography>
          <Typography variant="subtitle2">
            {active ? '다시 연결됐어요' : applied ? '연결할 수 없어요' : 'Error 503'}
          </Typography>
          {applied && !active && (
            <>
              <Typography variant="caption" display="block">
                인터넷 연결을 확인해 주세요.
              </Typography>
              <Button size="small" onClick={() => setActive(true)}>
                다시 시도
              </Button>
            </>
          )}
        </Box>
      );
    case 47:
      return (
        <Box sx={{ minWidth: 210 }}>
          <Typography variant="subtitle2">결제 금액</Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>상품</span>
            <span>20,000원</span>
          </Box>
          {applied && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>배송비</span>
              <span>3,000원</span>
            </Box>
          )}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, mt: 1 }}>
            <span>총액</span>
            <span>{applied ? '23,000원' : '20,000원'}</span>
          </Box>
          {button('결제하기')}
          {active && !applied && (
            <Typography variant="caption" display="block">
              추가 배송비 3,000원
            </Typography>
          )}
        </Box>
      );
    case 48:
      return (
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="subtitle2">
            {active ? '상품 12개' : '조건에 맞는 상품이 없습니다'}
          </Typography>
          {applied && !active && (
            <>
              <Chip size="small" label="무료 배송" onDelete={() => setActive(true)} sx={{ m: 1 }} />
              <Button size="small" onClick={() => setActive(true)}>
                필터 초기화
              </Button>
            </>
          )}
        </Box>
      );
    case 49:
      return (
        <Box>
          <Button
            variant="contained"
            disabled={applied && active}
            onClick={() => {
              setCount(count + 1);
              setActive(true);
            }}
          >
            {applied && active ? '처리 중…' : '결제 요청'}
          </Button>
          <Typography variant="caption" display="block">
            요청 횟수 {count}
          </Typography>
          {applied && active && (
            <Button size="small" onClick={() => setActive(false)}>
              예시 초기화
            </Button>
          )}
        </Box>
      );
    case 50:
      return (
        <Box>
          <TextField
            label="비밀번호"
            type="password"
            size="small"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            error={active && input.length < 8}
            helperText={
              applied
                ? `${input.length >= 8 ? '✓' : '○'} 8자 이상`
                : active && input.length < 8
                  ? '유효하지 않습니다'
                  : ' '
            }
          />
          <Button size="small" onClick={() => setActive(true)}>
            확인
          </Button>
        </Box>
      );
    case 51:
      return (
        <Box sx={{ display: 'grid', gap: 1 }}>
          {['일반 배송', '빠른 배송'].map((label, n) => (
            <Paper
              key={label}
              variant="outlined"
              onClick={() => setCount(n)}
              sx={{
                px: 2,
                py: 1,
                cursor: 'pointer',
                bgcolor: count === n ? 'primary.lighter' : 'background.paper',
                borderColor: count === n ? 'primary.main' : 'divider',
              }}
            >
              {applied && (count === n ? '✓ ' : '○ ')}
              {label}
              {applied && count === n && ' · 선택됨'}
            </Paper>
          ))}
        </Box>
      );
    default:
      return (
        <Box>
          {row(['현재 화면', '확인', '개선'])}
          <FormControlPreview applied={applied} />
        </Box>
      );
  }
}

function FormControlPreview({ applied }: { applied: boolean }) {
  return (
    <Box>
      <Checkbox defaultChecked={applied} /> 상태를 점검합니다.
    </Box>
  );
}
