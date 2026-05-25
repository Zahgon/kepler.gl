// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useMemo, useRef, useCallback, useEffect} from 'react';

import {MapLegendControlSettings} from '@kepler.gl/types';

type Params = {
  legendContentRef: React.MutableRefObject<HTMLElement | null>;
  isSidePanelShown: boolean;
  settings?: MapLegendControlSettings;
  onChangeSettings: (settings: Partial<MapLegendControlSettings>) => void;
  theme: Record<string, any>;
  mapHeight?: number;
  mapWidth?: number;
};

type ReturnType = {
  positionStyles: Record<string, unknown>;
  updatePosition: () => void;
  contentHeight: number;
  maxContentHeight?: number;
  startResize: () => void;
  resize: (deltaY: number) => void;
};

const MARGIN = {
  left: 10,
  top: 10,
  right: 10,
  bottom: 30
};
const DEFAULT_POSITION: MapLegendControlSettings['position'] = {
  x: MARGIN.right,
  y: MARGIN.bottom,
  anchorX: 'right',
  anchorY: 'bottom'
};
const MIN_CONTENT_HEIGHT = 100;
const MAP_CONTROL_HEADER_FULL_HEIGHT = 34;

export type UseCalcLegendPositionProps = {
  legendContentRef: React.MutableRefObject<HTMLElement | null>;
  isSidePanelShown: boolean;
  sidePanelWidth: number;
};

export function useCalcLegendPosition({
  legendContentRef,
  isSidePanelShown,
  sidePanelWidth
}: UseCalcLegendPositionProps) {
  return useCallback((): MapLegendControlSettings['position'] => {
      throw new Error("STUB");
  }, [isSidePanelShown, sidePanelWidth]);
}

/**
 * Returns a function that calculates the anchored position of the map legend
 * that is being dragged.
 */
export default function useLegendPosition({
  legendContentRef,
  isSidePanelShown,
  settings,
  onChangeSettings,
  theme,
  mapHeight,
  mapWidth
}: Params): ReturnType {
  const pos = settings?.position ?? DEFAULT_POSITION;
  const contentHeight = settings?.contentHeight ?? -1;
  const positionStyles = useMemo(() => { throw new Error("STUB"); }, [pos]);
  const startHeightRef = useRef(0);
  const sidePanelWidth = theme.sidePanel?.width || 0;

  // Calculate dynamic max content height based on map root dimensions
  const maxContentHeight = useMemo(() => {
      throw new Error("STUB");
  }, [mapHeight]);

  const calcPosition = useCalcLegendPosition({
    legendContentRef,
    isSidePanelShown,
    sidePanelWidth
  });
  const updatePosition = useCallback(
    () => { throw new Error("STUB"); },
    [calcPosition, onChangeSettings]
  );

  const startResize = useCallback(() => {
      throw new Error("STUB");
  }, []);
  const resize = useCallback(
    deltaY => {
          throw new Error("STUB");
      },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [contentHeight, pos, onChangeSettings, maxContentHeight]
  );

  // Shift when side panel is shown/hidden
  const posRef = useRef(pos);
  posRef.current = pos;
  useEffect(() => {
      throw new Error("STUB");
  }, [isSidePanelShown, onChangeSettings, sidePanelWidth]);

  // Clamp contentHeight when map resizes to ensure legend stays within available space
  useEffect(() => {
      throw new Error("STUB");
  }, [mapWidth, mapHeight, contentHeight, onChangeSettings, maxContentHeight, legendContentRef]);

  return {positionStyles, updatePosition, contentHeight, maxContentHeight, startResize, resize};
}
