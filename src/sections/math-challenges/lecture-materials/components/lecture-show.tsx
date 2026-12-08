import type { LectureDeck } from '../utils/deck';

import { useState } from 'react';

import Dialog from '@mui/material/Dialog';

import { LectureStage } from './lecture-stage';

export function LectureShow({
  deck,
  startIndex,
  onClose,
}: {
  deck: LectureDeck;
  startIndex: number;
  onClose: () => void;
}) {
  const [position, setPosition] = useState({ slideIndex: startIndex, step: 0 });
  const slide = deck.slides[position.slideIndex];
  const stepCount = slide.objects.filter(({ effect }) => effect !== 'none').length;
  const last = position.step === stepCount && position.slideIndex === deck.slides.length - 1;

  function next() {
    if (position.step < stepCount) {
      setPosition({ ...position, step: position.step + 1 });
    } else if (!last) {
      setPosition({ slideIndex: position.slideIndex + 1, step: 0 });
    }
  }

  function previous() {
    if (position.step > 0) {
      setPosition({ ...position, step: position.step - 1 });
    } else if (position.slideIndex > 0) {
      const slideIndex = position.slideIndex - 1;
      setPosition({
        slideIndex,
        step: deck.slides[slideIndex].objects.filter(({ effect }) => effect !== 'none').length,
      });
    }
  }

  return (
    <Dialog
      fullScreen
      open
      onClose={onClose}
      aria-labelledby="lecture-show-title"
      className="lecture-show"
    >
      <div
        className="lecture-show-body"
        onKeyDown={(event) => {
          if (
            event.key === 'ArrowRight' ||
            (event.code === 'Space' && (event.target as HTMLElement).tagName !== 'BUTTON')
          ) {
            event.preventDefault();
            next();
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            previous();
          }
        }}
      >
        <header className="lecture-row lecture-show-header">
          <h2 id="lecture-show-title">{deck.title || '강의 자료'}</h2>
          <button type="button" autoFocus onClick={onClose}>
            발표 닫기
          </button>
        </header>
        <div className="lecture-show-stage" onClick={next}>
          <LectureStage key={slide.id} slide={slide} ratio={deck.ratio} step={position.step} />
        </div>
        <footer className="lecture-row lecture-show-footer">
          <button
            type="button"
            disabled={position.slideIndex === 0 && position.step === 0}
            onClick={previous}
          >
            이전
          </button>
          <span aria-live="polite">
            {position.slideIndex + 1} / {deck.slides.length}장 · 효과 {position.step} / {stepCount}
          </span>
          <button type="button" disabled={last} onClick={next}>
            다음
          </button>
        </footer>
      </div>
    </Dialog>
  );
}
