import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Tracks which card/section inside `.screen-scroll-container` is currently
 * closest to the vertical focus zone as the user scrolls — or explicitly tapped.
 * Designed to stay lightweight and smooth on low-end Android devices.
 */
export const useScrollFocus = (initialId, itemIds = []) => {
  const [focusedId, setFocusedId] = useState(initialId);
  const itemRefs = useRef({});
  const manualLockUntil = useRef(0);

  const registerItem = useCallback((id) => (el) => {
    if (el) {
      itemRefs.current[id] = el;
    } else {
      delete itemRefs.current[id];
    }
  }, []);

  const focusItem = useCallback((id) => {
    manualLockUntil.current = Date.now() + 550;
    setFocusedId(id);
  }, []);

  useEffect(() => {
    if (!itemIds.length || typeof window === 'undefined') return;

    const scrollContainer = document.querySelector('.screen-scroll-container');
    if (!scrollContainer) return;

    let rafId = null;

    const updateClosestToFocus = () => {
      rafId = null;
      if (Date.now() < manualLockUntil.current) return;

      const containerRect = scrollContainer.getBoundingClientRect();
      // Aim slightly above exact center (42% down) so the card the user is reading is focused
      const focusLineY = containerRect.top + containerRect.height * 0.44;

      // If scrolled near the very top, always focus the first item
      if (scrollContainer.scrollTop < 24) {
        setFocusedId((prev) => (prev !== itemIds[0] ? itemIds[0] : prev));
        return;
      }

      // If scrolled to the very bottom, focus the last item
      const nearBottom =
        scrollContainer.scrollTop + scrollContainer.clientHeight >= scrollContainer.scrollHeight - 28;
      if (nearBottom) {
        const lastId = itemIds[itemIds.length - 1];
        setFocusedId((prev) => (prev !== lastId ? lastId : prev));
        return;
      }

      let closestId = null;
      let smallestDist = Infinity;

      for (const id of itemIds) {
        const el = itemRefs.current[id];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // Skip items completely outside viewport
        if (rect.bottom < containerRect.top || rect.top > containerRect.bottom) continue;
        const itemCenterY = rect.top + rect.height * 0.5;
        const dist = Math.abs(itemCenterY - focusLineY);
        if (dist < smallestDist) {
          smallestDist = dist;
          closestId = id;
        }
      }

      if (closestId !== null) {
        setFocusedId((prev) => (prev !== closestId ? closestId : prev));
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateClosestToFocus);
      }
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [itemIds.join('|')]);

  return { focusedId, setFocusedId: focusItem, registerItem };
};
