// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classnames from 'classnames';
import {createPortal} from 'react-dom';
import React, {
  ComponentType,
  FC,
  forwardRef,
  useCallback,
  useContext,
  useRef,
  PropsWithChildren
} from 'react';
import styled, {withTheme} from 'styled-components';

import {DndContext, useDraggable} from '@dnd-kit/core';
import {CSS} from '@dnd-kit/utilities';
import {useMergeRefs} from '@floating-ui/react';

import {ActionHandler, setMapControlSettings, toggleSplitMapViewport} from '@kepler.gl/actions';
import {Layer} from '@kepler.gl/layers';
import {breakPointValues} from '@kepler.gl/styles';
import {LayerVisConfig, MapControlMapLegend, MapControls, MapState} from '@kepler.gl/types';
import {hasPortableWidth} from '@kepler.gl/utils';
import {MapLegendControlSettings} from '@kepler.gl/types';

import {Legend, DraggableDots, HorizontalResizeHandle} from '../common/icons';
import {MapControlButton} from '../common/styled-components';
import {RootContext} from '../context';
import useLegendPosition from '../hooks/use-legend-position';
import MapControlPanelFactory from './map-control-panel';
import MapControlTooltipFactory from './map-control-tooltip';
import MapLegendFactory from './map-legend';
import {restrictToWindowEdges} from '@dnd-kit/modifiers';

const DRAG_RESIZE_ID = 'map-legend-resize';
const DRAG_MOVE_ID = 'map-legend-move';

const StyledDraggableLegendContent = styled.div<{
  $contentHeight?: number;
  $maxContentHeight?: number;
}>`
  position: absolute;
  outline: none;
  transition: border-color 0.2s ease-in-out;
  border: 1px solid transparent;
  .legend-input-block {
    display: none;
  }
  &.is-dragging .legend-input-block {
    display: block;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: transparent;
  }
  &:hover,
  &.is-dragging {
    .legend-move-handle {
      opacity: 1;
      pointer-events: auto;
    }
    .legend-resize-handle {
      opacity: 1;
      pointer-events: auto;
    }
    border-color: ${props => { throw new Error("STUB"); }};
  }
  .map-control__panel-content {
    max-height: ${props =>
      { throw new Error("STUB"); }};
    ${props => { throw new Error("STUB"); }};
  }
  border-radius: 4px;
  z-index: 2;
  .map-control-panel {
    margin-bottom: 0 !important;
  }
`;

const StyledMoveHandle = styled.div`
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  z-index: 2;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 16px;
  border-radius: 4px;
  cursor: move;
  background-color: ${props => { throw new Error("STUB"); }};
`;

const StyledResizeHandle = styled.div`
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease-in-out;
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #f7f8fa;
  z-index: 2;
  bottom: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 16px;
  border-radius: 4px;
  cursor: ns-resize;
`;

const StyledFixedLegendContent = styled.div<{$contentHeight?: number}>`
  .map-control__panel-content {
    max-height: calc(100vh - 100px);
    ${props => { throw new Error("STUB"); }};
  }

  /* Hide scrollbars in export to avoid OS default styling differences */
  .styled-color-legend {
    -ms-overflow-style: none; /* IE and old Edge */
    scrollbar-width: none; /* Firefox */
  }
  .styled-color-legend::-webkit-scrollbar {
    width: 0 !important; /* Chrome, Safari, new Edge */
    height: 0 !important;
  }
`;

export type MapLegendPanelFactoryDeps = [
  typeof MapControlTooltipFactory,
  typeof MapControlPanelFactory,
  typeof MapLegendFactory
];

type DraggableLegendContentProps = {
  contentHeight?: number;
  maxContentHeight?: number;
  positionStyles: Record<string, unknown>;
  children: React.ReactNode;
};

const DraggableLegendContent = forwardRef((props: DraggableLegendContentProps, ref) => {
    throw new Error("STUB");
});

type DraggableLegendProps = PropsWithChildren<{
  isSidePanelShown: boolean;
  mapControls: MapControls;
  setMapControlSettings: typeof setMapControlSettings;
  mapState?: MapState;
}>;

const DraggableLegend = withTheme(
  ({
    isSidePanelShown,
    children,
    mapControls,
    setMapControlSettings,
    mapState,
    theme
  }: DraggableLegendProps & {theme: any}) => {
        throw new Error("STUB");
    }
) as FC<DraggableLegendProps>;

type ImageExportLegendProps = {
  settings?: MapLegendControlSettings;
  isSidePanelShown: boolean;
  children: React.ReactNode;
};

const ImageExportLegend = withTheme(({settings, isSidePanelShown, theme, children}) => {
    throw new Error("STUB");
}) as React.FC<ImageExportLegendProps>;

MapLegendPanelFactory.deps = [MapControlTooltipFactory, MapControlPanelFactory, MapLegendFactory];

interface MapLegendPanelIcons {
  legend: ComponentType<any>;
}

export type MapLegendPanelProps = {
  theme: any;
  layers: ReadonlyArray<Layer>;
  scale: number;
  onToggleMapControl: (control: string) => void;
  isExport: boolean;
  logoComponent: Element;
  actionIcons: MapLegendPanelIcons;
  mapControls: MapControls;
  mapState?: MapState;
  onLayerVisConfigChange?: (oldLayer: Layer, newVisConfig: Partial<LayerVisConfig>) => void;
  onToggleLayerVisibility?: (layer: Layer) => void;
  onToggleSplitMapViewport?: ActionHandler<typeof toggleSplitMapViewport>;
  isViewportUnsyncAllowed?: boolean;
  onClickControlBtn?: (e?: MouseEvent) => void;
  className: string;
  settings: MapLegendControlSettings;
  isSidePanelShown: boolean;
  activeSidePanel: string | null;
  setMapControlSettings: any;
};

type MapLegendPanelComponents = {
  MapControlTooltip: ReturnType<typeof MapControlTooltipFactory>;
  MapControlPanel: ReturnType<typeof MapControlPanelFactory>;
  MapLegend: ReturnType<typeof MapLegendFactory>;
};

type MapLegendPanelComponentType = React.FC<MapLegendPanelProps>;

const defaultActionIcons = {
  legend: props => { throw new Error("STUB"); }
};

const MapLegendPanelComponent = ({
  layers,
  mapControls,
  scale,
  onToggleMapControl,
  isExport,
  logoComponent,
  actionIcons = defaultActionIcons,
  mapState,
  onLayerVisConfigChange,
  onToggleLayerVisibility,
  onToggleSplitMapViewport,
  onClickControlBtn,
  activeSidePanel,
  setMapControlSettings,
  isViewportUnsyncAllowed = true,
  className,
  MapControlTooltip,
  MapControlPanel,
  MapLegend
}: MapLegendPanelProps & MapLegendPanelComponents) => {
    throw new Error("STUB");
};

function MapLegendPanelFactory(
  MapControlTooltip: ReturnType<typeof MapControlTooltipFactory>,
  MapControlPanel: ReturnType<typeof MapControlPanelFactory>,
  MapLegend: ReturnType<typeof MapLegendFactory>
): MapLegendPanelComponentType {
    throw new Error("STUB");
}

export default MapLegendPanelFactory;
