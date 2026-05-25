// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useEffect, useMemo, useRef} from 'react';
import {SURFACE_FOG_TYPE} from '@kepler.gl/constants';
import {Effect} from '@kepler.gl/types';

type FogAnimState = {
  active: boolean;
  range: [number, number];
  originalHeight: number;
  linear: boolean;
};

/**
 * Drives the surface fog elevation animation during Hubble video export.
 *
 * Patches DeckSurfaceFogEffect.postRender to interpolate height per-frame
 * using the Hubble adapter's videoCapture.timeMs for precise sync.
 */
export function useFogHeightAnimation(
  videoEffects: Effect[],
  hubbleContainerRef: React.RefObject<any>
): void {
  const surfaceFogEffect = useMemo(
    () => { throw new Error("STUB"); },
    [videoEffects]
  );

  const fogHeightAnim = useMemo(() => {
      throw new Error("STUB");
  }, [surfaceFogEffect]);

  const fogAnimRef = useRef<FogAnimState>({
    active: false,
    range: [0, 100],
    originalHeight: 50,
    linear: false
  });

  // Sync fogAnimRef config with effect parameters (don't start playing yet)
  useEffect(() => {
      throw new Error("STUB");
  }, [fogHeightAnim, surfaceFogEffect]);

  // Patch DeckSurfaceFogEffect.postRender to drive height animation per-frame.
  // Reads the Hubble adapter's videoCapture.timeMs to derive progress,
  // so our animation stays perfectly in sync with Hubble's own timeline.
  useEffect(() => {
      throw new Error("STUB");
  }, [surfaceFogEffect, hubbleContainerRef]);
}
