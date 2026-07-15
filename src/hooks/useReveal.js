import { useEffect, useRef } from 'react';

/**
 * Custom hook that uses IntersectionObserver to add a '.revealed' class
 * to elements as they scroll into viewport, enabling CSS reveal animations.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // only animate once
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px', ...options }
    );

    // Initial check
    const targets = node.querySelectorAll('.reveal');
    targets.forEach((t) => observer.observe(t));

    // Observe future elements using MutationObserver
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((addedNode) => {
          if (addedNode.nodeType === 1) { // ELEMENT_NODE
            if (addedNode.classList.contains('reveal')) {
              observer.observe(addedNode);
            }
            const childTargets = addedNode.querySelectorAll('.reveal');
            childTargets.forEach((t) => observer.observe(t));
          }
        });
      });
    });

    mutationObserver.observe(node, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [options]);

  return ref;
}
