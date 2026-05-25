// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {FC, useCallback, useState, ComponentType} from 'react';
import styled from 'styled-components';
import {rgb} from 'd3-color';
import {format as d3Format} from 'd3-format';
import {useIntl} from 'react-intl';
import ColorLegendFactory, {LegendRowFactory} from '../common/color-legend';
import RadiusLegend from '../common/radius-legend';
import {CHANNEL_SCALES, DIMENSIONS} from '@kepler.gl/constants';
import {FormattedMessage} from '@kepler.gl/localization';
import {Layer, LayerBaseConfig, VisualChannel, VisualChannelDescription} from '@kepler.gl/layers';
import {LayerVisConfig, MapState, RGBColor} from '@kepler.gl/types';
import {getDistanceScales} from 'viewport-mercator-project';
import {ArrowDown, ArrowRight, EyeSeen, EyeUnseen} from '../common/icons';
import PanelHeaderActionFactory from '../side-panel/panel-header-action';

interface StyledMapControlLegendProps {
  width?: number;
  $last?: boolean;
}

export const StyledMapControlLegend = styled.div<StyledMapControlLegendProps>`
  padding: 10px ${props => { throw new Error("STUB"); }}px 10px
    ${props => { throw new Error("STUB"); }}px;
  font-size: 11px;
  font-family: ${props => { throw new Error("STUB"); }};
  border-bottom-color: ${props => { throw new Error("STUB"); }};
  border-bottom-style: solid;
  border-bottom-width: ${props => { throw new Error("STUB"); }};
  width: ${props => { throw new Error("STUB"); }}px;
  box-sizing: border-box;

  .legend--layer_name {
    font-size: 12px;
    padding-right: ${props => { throw new Error("STUB"); }}px;
    color: ${props => { throw new Error("STUB"); }};
    font-weight: 500;
  }
  .legend--layer_type {
    color: ${props => { throw new Error("STUB"); }};
    font-weight: 500;
    font-size: 11px;
    padding-right: ${props => { throw new Error("STUB"); }}px;
  }

  .legend--layer_size-title-row {
    display: flex;
    margin-top: 4px;
    padding-right: ${props => { throw new Error("STUB"); }}px;
    align-items: center;
  }

  .legend--layer__title {
  }

  .legend--layer__item {
    padding-bottom: 4px;
  }
  .legend--layer_by {
    color: ${props => { throw new Error("STUB"); }};
    margin-top: 4px;
  }

  .legend--layer_color_field {
    color: ${props => { throw new Error("STUB"); }};
    font-weight: 500;
  }

  .legend--layer_color-legend {
    margin-top: 6px;
  }
`;

const StyledLegendHeaderRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StyledVisibilityToggle = styled.div<{$isVisible: boolean}>`
  cursor: pointer;
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  align-items: center;
  margin-left: 8px;
  opacity: ${props => { throw new Error("STUB"); }};

  &:hover {
    color: ${props => { throw new Error("STUB"); }};
    opacity: 1;
  }
`;

export const VisualChannelMetric = ({name}) => {
    throw new Error("STUB");
};

export type LayerSizeLegendProps = {
  label: string;
  name: string | undefined;
};

export const LayerDefaultLegend: React.FC<LayerSizeLegendProps> = ({label, name}) =>
  { throw new Error("STUB"); };

export type SingleColorLegendProps = {
  color: RGBColor;
  label?: string;
};

SingleColorLegendFactory.deps = [LegendRowFactory];

export function SingleColorLegendFactory(LegendRow: ReturnType<typeof LegendRowFactory>) {
    throw new Error("STUB");
}

export type LayerColorLegendProps = {
  description: VisualChannelDescription;
  config: LayerBaseConfig;
  colorChannel: VisualChannel;
  onLayerVisConfigChange?: (oldLayer: Layer, newVisConfig: Partial<LayerVisConfig>) => void;
  layer: Layer;
  disableEdit?: boolean;
  isExport?: boolean;
  mapState?: MapState;
  actionIcons: MapLegendIcons;
};

LayerColorLegendFactory.deps = [
  ColorLegendFactory,
  SingleColorLegendFactory,
  PanelHeaderActionFactory
];
export function LayerColorLegendFactory(
  ColorLegend: ReturnType<typeof ColorLegendFactory>,
  SingleColorLegend: ReturnType<typeof SingleColorLegendFactory>,
  PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>
) {
    throw new Error("STUB");
}

function getLayerRadiusScaleMetersToPixelsMultiplier(layer, mapState) {
  // @ts-ignore this actually exist
  const {metersPerPixel} = getDistanceScales(mapState);
  // if no field size is defined we need to pass fixed radius = false
  const fixedRadius = layer.config.visConfig.fixedRadius && Boolean(layer.config.sizeField);
  return layer.getRadiusScaleByZoom(mapState, fixedRadius) / metersPerPixel[0];
}

export type MapLegendIcons = {
  expanded: ComponentType<any>;
  collapsed: ComponentType<any>;
};

export type LayerRadiusLegendProps = {
  layer: Layer;
  mapState?: MapState;
  width: number;
  isExport?: boolean;
  visualChannel: VisualChannel;
};

export const LayerRadiusLegend: FC<LayerRadiusLegendProps> = React.memo(
  ({layer, width, visualChannel, mapState}) => {
        throw new Error("STUB");
    }
);

const isColorChannel = visualChannel =>
  { throw new Error("STUB"); };

export type LayerLegendHeaderProps = {
  layer: Layer;
  options?: {
    showLayerName?: boolean;
  };
  isExport?: boolean;
  onToggleLayerVisibility?: (layer: Layer) => void;
};

const isRadiusChannel = visualChannel =>
  { throw new Error("STUB"); };

export function LayerLegendHeaderFactory() {
    throw new Error("STUB");
}

const defaultActionIcons = {
  expanded: ArrowDown,
  collapsed: ArrowRight
};

export type LayerLegendContentProps = {
  layer: Layer;
  containerW: number;
  mapState?: MapState;
  disableEdit?: boolean;
  isExport?: boolean;
  onLayerVisConfigChange?: (oldLayer: Layer, newVisConfig: Partial<LayerVisConfig>) => void;
  actionIcons: MapLegendIcons;
};

LayerLegendContentFactory.deps = [LayerColorLegendFactory];

export function LayerLegendContentFactory(
  LayerColorLegend: ReturnType<typeof LayerColorLegendFactory>
) {
    throw new Error("STUB");
}

export type MapLegendProps = {
  layers?: ReadonlyArray<Layer>;
  width?: number;
  mapState?: MapState;
  options?: {
    showLayerName?: boolean;
  };
  disableEdit?: boolean;
  isExport?: boolean;
  onLayerVisConfigChange?: (oldLayer: Layer, newVisConfig: Partial<LayerVisConfig>) => void;
  onToggleLayerVisibility?: (layer: Layer) => void;
  actionIcons?: MapLegendIcons;
};

MapLegendFactory.deps = [LayerLegendHeaderFactory, LayerLegendContentFactory];

function MapLegendFactory(
  LayerLegendHeader: ReturnType<typeof LayerLegendHeaderFactory>,
  LayerLegendContent: ReturnType<typeof LayerLegendContentFactory>
) {
    throw new Error("STUB");
}

export default MapLegendFactory;
