import {useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject} from 'react';

const idleDelay = 2000;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function useOverlay(full: boolean, stage: RefObject<HTMLDivElement | null>) {
  const [idle, setIdle] = useState(false);
  const [position, setPosition] = useState({x: 0.5, y: 1});
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const latestActivity = useRef(0);
  const engaged = useRef(new Set<number>());
  const drag = useRef<{id: number; offsetX: number; offsetY: number} | null>(null);

  const wake = useCallback(() => {
    if (!full) return;
    latestActivity.current = performance.now();
    setIdle(false);
    if (timer.current !== undefined) return;
    function checkIdle() {
      timer.current = undefined;
      const remaining = idleDelay - (performance.now() - latestActivity.current);
      if (remaining > 0) {
        timer.current = window.setTimeout(checkIdle, remaining);
        return;
      }
      if (engaged.current.size || panel.current?.matches(':hover') ||
        panel.current?.querySelector(':focus-visible')) return;
      setIdle(true);
    }
    timer.current = window.setTimeout(checkIdle, idleDelay);
  }, [full]);

  useEffect(() => {
    if (!full) {
      setIdle(false);
      return;
    }
    wake();
    return () => {
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
  }, [full, wake]);

  const release = useCallback((event: globalThis.PointerEvent) => {
    if (drag.current?.id === event.pointerId) drag.current = null;
    if (engaged.current.delete(event.pointerId)) wake();
  }, [wake]);

  useEffect(() => {
    function reset() {
      engaged.current.clear();
      drag.current = null;
      wake();
    }
    function onTab(event: KeyboardEvent) {
      if (event.key === 'Tab' && document.fullscreenElement === stage.current) wake();
    }
    window.addEventListener('pointerup', release, true);
    window.addEventListener('pointercancel', release, true);
    window.addEventListener('blur', reset);
    window.addEventListener('keydown', onTab, true);
    return () => {
      window.removeEventListener('pointerup', release, true);
      window.removeEventListener('pointercancel', release, true);
      window.removeEventListener('blur', reset);
      window.removeEventListener('keydown', onTab, true);
    };
  }, [release, stage, wake]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current || !panel.current) return;
    const bounds = panel.current.getBoundingClientRect();
    drag.current = {id: event.pointerId, offsetX: event.clientX - bounds.left, offsetY: event.clientY - bounds.top};
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current;
    const element = panel.current;
    if (!active || active.id !== event.pointerId || !element?.parentElement) return;
    const area = element.parentElement.getBoundingClientRect();
    const xRoom = area.width - element.offsetWidth;
    const yRoom = area.height - element.offsetHeight;
    setPosition({
      x: xRoom > 0 ? clamp((event.clientX - area.left - active.offsetX) / xRoom) : 0,
      y: yRoom > 0 ? clamp((event.clientY - area.top - active.offsetY) / yRoom) : 0,
    });
  }

  return {
    idle,
    wake,
    positionStyle: {'--panel-x': `${position.x * 100}%`, '--panel-y': `${position.y * 100}%`} as CSSProperties,
    stageEvents: {onPointerMove: wake, onPointerDown: wake},
    panelEvents: {
      ref: panel,
      onFocus: wake,
      onBlur: wake,
      onPointerLeave: wake,
      onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
        engaged.current.add(event.pointerId);
        wake();
      },
      onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) => release(event.nativeEvent),
    },
    dragEvents: {onPointerDown: startDrag, onPointerMove: moveDrag},
  };
}
