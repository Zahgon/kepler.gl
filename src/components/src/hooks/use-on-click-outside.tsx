// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import document from 'global/document';
import {useCallback, useEffect, useRef, MutableRefObject} from 'react';
export default function useOnClickOutside<T extends HTMLElement>(
  onClose: (e) => void,
  disabled = false
): MutableRefObject<T | null> {
  const containerRef = useRef<T>(null);
  const handleClickOutside = useCallback(
    e => {
          throw new Error("STUB");
      },
    [onClose]
  );

  useEffect(() => {
      throw new Error("STUB");
  }, [handleClickOutside, disabled]);

  return containerRef;
}
