'use client';

import 'katex/dist/katex.min.css';
import '../lecture-materials/lecture-materials.css';

import type { ChangeEvent } from 'react';
import type { LectureDeck, LectureSlide, LectureObject } from '../lecture-materials/utils/deck';

import { toast } from 'sonner';
import { useRef, useState, useEffect } from 'react';

import { DashboardContent } from 'src/layouts/dashboard';

import { LectureShow } from '../lecture-materials/components/lecture-show';
import { LectureStage } from '../lecture-materials/components/lecture-stage';
import { LectureInspector } from '../lecture-materials/components/lecture-inspector';
import {
  parseDeck,
  SLIDE_SIZES,
  createObject,
  EXAMPLE_DECK,
  OBJECT_LABELS,
  EFFECT_LABELS,
} from '../lecture-materials/utils/deck';
import {
  EULER_IDENTITY_DECK,
  restoreEulerIdentityExample,
} from '../lecture-materials/utils/euler-identity-deck';

const STORAGE_KEY = 'ultra-office.lecture-materials.v1';
const EULER_EXAMPLE = 'euler-identity';

export function MathChallengesLectureMaterialsView() {
  const [deck, setDeck] = useState(EXAMPLE_DECK);
  const [slideId, setSlideId] = useState(EXAMPLE_DECK.slides[0].id);
  const [storageKey, setStorageKey] = useState(STORAGE_KEY);
  const [selectedId, setSelectedId] = useState<string>();
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const slideIndex = Math.max(
    0,
    deck.slides.findIndex(({ id }) => id === slideId)
  );
  const slide = deck.slides[slideIndex];
  const selected = slide.objects.find(({ id }) => id === selectedId);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(async () => {
      const isEulerExample =
        new URLSearchParams(window.location.search).get('example') === EULER_EXAMPLE;
      const key = isEulerExample ? `${STORAGE_KEY}.${EULER_EXAMPLE}` : STORAGE_KEY;
      let project = isEulerExample ? EULER_IDENTITY_DECK : EXAMPLE_DECK;
      try {
        const json = localStorage.getItem(key);
        if (json) {
          project = parseDeck(json);
          if (isEulerExample) project = await restoreEulerIdentityExample(project);
        }
      } catch {
        toast.error('저장된 강의 자료를 불러오지 못했습니다.');
      }
      if (!active) return;
      setStorageKey(key);
      setDeck(project);
      setSlideId(project.slides[0].id);
      setReady(true);
    }, 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(deck));
        setSaveFailed(false);
      } catch {
        setSaveFailed(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [deck, ready, storageKey]);

  function editSlide(update: (current: LectureSlide) => LectureSlide) {
    setDeck((current) => ({
      ...current,
      slides: current.slides.map((item) => (item.id === slide.id ? update(item) : item)),
    }));
  }

  function updateObject(id: string, updates: Partial<LectureObject>) {
    editSlide((current) => ({
      ...current,
      objects: current.objects.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, ...updates };
        return {
          ...next,
          moveX: Math.max(-next.x, Math.min(100 - next.x - next.w, next.moveX)),
          moveY: Math.max(-next.y, Math.min(100 - next.y - next.h, next.moveY)),
        };
      }),
    }));
  }

  function selectSlide(id: string) {
    setSlideId(id);
    setSelectedId(undefined);
  }

  function addSlide(copy = false) {
    const id = crypto.randomUUID();
    const newSlide = {
      id,
      background: slide.background,
      objects: copy ? slide.objects.map((item) => ({ ...item, id: crypto.randomUUID() })) : [],
    };
    setDeck((current) => ({
      ...current,
      slides: [
        ...current.slides.slice(0, slideIndex + 1),
        newSlide,
        ...current.slides.slice(slideIndex + 1),
      ],
    }));
    selectSlide(id);
  }

  function deleteSlide() {
    if (deck.slides.length < 2) return;
    const slides = deck.slides.filter(({ id }) => id !== slide.id);
    setDeck({ ...deck, slides });
    selectSlide(slides[Math.min(slideIndex, slides.length - 1)].id);
  }

  function addObject(kind: LectureObject['kind']) {
    const object = createObject(kind, crypto.randomUUID());
    editSlide((current) => ({ ...current, objects: [...current.objects, object] }));
    setSelectedId(object.id);
  }

  function moveObject(index: number, offset: number) {
    editSlide((current) => {
      const objects = [...current.objects];
      [objects[index], objects[index + offset]] = [objects[index + offset], objects[index]];
      return { ...current, objects };
    });
  }

  async function openProject(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const project = parseDeck(await file.text());
      setDeck(project);
      selectSlide(project.slides[0].id);
    } catch {
      toast.error('올바른 강의 자료 JSON 파일을 선택하세요.');
    } finally {
      input.value = '';
    }
  }

  function saveProject() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(deck, null, 2)], { type: 'application/json' })
    );
    const link = document.createElement('a');
    link.href = url;
    link.download = `${deck.title.trim() || '강의 자료'}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  async function downloadPptx() {
    setExporting(true);
    try {
      const { exportLecturePptx } = await import('../lecture-materials/utils/export-pptx');
      await exportLecturePptx(deck);
    } catch (error) {
      console.error(error);
      toast.error('PPTX를 만들지 못했습니다. 잠시 후 다시 시도하세요.');
    } finally {
      setExporting(false);
    }
  }

  let effectNumber = 0;

  return (
    <DashboardContent sx={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', pt: 1, pb: 0 }}>
      <main className="lecture-workbench" aria-busy={!ready}>
        <header className="lecture-toolbar">
          <h1>강의 자료</h1>
          <div className="lecture-wrap">
            {ready && storageKey === STORAGE_KEY && (
              <a
                className="lecture-example-link"
                href={`?example=${EULER_EXAMPLE}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="오일러 항등식 예제 (새 탭)"
              >
                오일러 항등식 예제 <span aria-hidden="true">↗</span>
              </a>
            )}
            <button type="button" disabled={!ready} onClick={() => fileInput.current?.click()}>
              프로젝트 열기
            </button>
            <input
              hidden
              ref={fileInput}
              type="file"
              accept=".json,application/json"
              onChange={openProject}
            />
            <button type="button" disabled={!ready} onClick={saveProject}>
              프로젝트 저장
            </button>
            <button type="button" disabled={!ready} onClick={() => setPresenting(true)}>
              발표
            </button>
            <button
              type="button"
              className="lecture-primary"
              disabled={!ready || exporting}
              onClick={downloadPptx}
            >
              {exporting ? '내보내는 중…' : 'PPTX 다운로드'}
            </button>
          </div>
        </header>

        {ready && (
          <div className="lecture-editor">
            <aside className="lecture-panel lecture-slides" aria-label="슬라이드 목록">
              <label>
                자료 제목
                <input
                  value={deck.title}
                  maxLength={120}
                  onChange={(event) => setDeck({ ...deck, title: event.target.value })}
                  onBlur={() => {
                    if (!deck.title.trim()) setDeck({ ...deck, title: '강의 자료' });
                  }}
                />
              </label>
              <label>
                슬라이드 비율
                <select
                  value={deck.ratio}
                  onChange={(event) =>
                    setDeck({ ...deck, ratio: event.target.value as LectureDeck['ratio'] })
                  }
                >
                  {Object.entries(SLIDE_SIZES).map(([ratio, { label }]) => (
                    <option key={ratio} value={ratio}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <div className="lecture-row lecture-heading">
                <h2>슬라이드</h2>
                <button
                  type="button"
                  disabled={deck.slides.length >= 100}
                  onClick={() => addSlide()}
                >
                  + 추가
                </button>
              </div>
              <ol>
                {deck.slides.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="lecture-slide-link"
                      aria-current={item.id === slide.id ? 'true' : undefined}
                      onClick={() => selectSlide(item.id)}
                    >
                      <span
                        className="lecture-slide-swatch"
                        style={{ background: item.background }}
                      >
                        {index + 1}
                      </span>
                      <span>
                        {item.objects.find(({ kind }) => kind === 'text')?.content.split('\n')[0] ||
                          `슬라이드 ${index + 1}`}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
              <div className="lecture-wrap">
                <button
                  type="button"
                  disabled={deck.slides.length >= 100}
                  onClick={() => addSlide(true)}
                >
                  복제
                </button>
                <button
                  type="button"
                  className="lecture-danger"
                  disabled={deck.slides.length <= 1}
                  onClick={deleteSlide}
                >
                  삭제
                </button>
              </div>
              <small role="status">
                {saveFailed
                  ? '자동 저장 실패 · 프로젝트 파일로 저장하세요.'
                  : '이 브라우저에 자동 저장'}
              </small>
            </aside>

            <div className="lecture-center">
              <div className="lecture-canvas-panel">
                <div className="lecture-wrap lecture-add-objects" aria-label="슬라이드 요소 추가">
                  {Object.entries(OBJECT_LABELS).map(([kind, label]) => (
                    <button
                      type="button"
                      key={kind}
                      disabled={slide.objects.length >= 50}
                      onClick={() => addObject(kind as LectureObject['kind'])}
                    >
                      + {label}
                    </button>
                  ))}
                </div>
                <LectureStage
                  slide={slide}
                  ratio={deck.ratio}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onMove={(id, x, y) => updateObject(id, { x, y })}
                />
              </div>
              <section className="lecture-panel lecture-sequence" aria-label="요소 및 재생 순서">
                <div className="lecture-row lecture-heading">
                  <h2>요소 및 재생 순서</h2>
                </div>
                {slide.objects.length === 0 ? (
                  <small>슬라이드에 요소를 추가하세요.</small>
                ) : (
                  <ol>
                    {slide.objects.map((item, index) => (
                      <li className="lecture-row" key={item.id}>
                        <button
                          type="button"
                          className="lecture-object-link"
                          aria-pressed={selectedId === item.id}
                          onClick={() => setSelectedId(item.id)}
                        >
                          <span>{OBJECT_LABELS[item.kind]}</span>
                          <span>{item.content.replace(/\s+/g, ' ')}</span>
                          {item.effect !== 'none' && (
                            <span>
                              {++effectNumber}. {EFFECT_LABELS[item.effect]}
                            </span>
                          )}
                        </button>
                        <button
                          type="button"
                          aria-label={`요소 ${index + 1} 위로`}
                          disabled={index === 0}
                          onClick={() => moveObject(index, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          aria-label={`요소 ${index + 1} 아래로`}
                          disabled={index === slide.objects.length - 1}
                          onClick={() => moveObject(index, 1)}
                        >
                          ↓
                        </button>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            </div>

            <LectureInspector
              slide={slide}
              object={selected}
              onBackground={(background) => editSlide((current) => ({ ...current, background }))}
              onChange={(updates) => {
                if (selected) updateObject(selected.id, updates);
              }}
              onDelete={() => {
                editSlide((current) => ({
                  ...current,
                  objects: current.objects.filter(({ id }) => id !== selectedId),
                }));
                setSelectedId(undefined);
              }}
            />
          </div>
        )}
      </main>
      {presenting && (
        <LectureShow deck={deck} startIndex={slideIndex} onClose={() => setPresenting(false)} />
      )}
    </DashboardContent>
  );
}
