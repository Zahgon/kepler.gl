// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/* eslint-disable complexity */
import {FormattedMessage} from '@kepler.gl/localization';
import React, {Component, Fragment} from 'react';
import styled from 'styled-components';

import ItemSelector from '../../common/item-selector/item-selector';
import {Input, PanelLabel, PanelLabelWrapper, SidePanelSection} from '../../common/styled-components';

import SourceDataSelectorFactory from '../common/source-data-selector';
import AggrScaleSelectorFactory from './aggr-scale-selector';
import ChannelByValueSelectorFactory from './channel-by-value-selector';
import HowToButton from './how-to-button';
import {
  ArcLayerColorSelectorFactory,
  LayerColorRangeSelectorFactory,
  LayerColorSelectorFactory
} from './layer-color-selector';
import LayerColumnModeConfigFactory from './layer-column-mode-config';
import LayerConfigGroupFactory, {ConfigGroupCollapsibleContent} from './layer-config-group';
import LayerErrorMessage from './layer-error-message';
import LayerTypeSelectorFactory from './layer-type-selector';
import TextLabelPanelFactory from './text-label-panel';
import VisConfigSliderFactory from './vis-config-slider';
import VisConfigSwitchFactory from './vis-config-switch';
import ScenegraphModelSelectorFactory, {
  ScenegraphCustomModelUrlInput
} from './scenegraph-model-selector';

import RasterTileLayerConfiguratorFactory from './raster-tile-layer-configurator';
import VectorTileLayerConfiguratorFactory from './vector-tile-layer-configurator';

import {ActionHandler, toggleModal} from '@kepler.gl/actions';
import {
  AGGREGATION_TYPE_OPTIONS,
  LAYER_TYPES,
  CUSTOM_SCENEGRAPH_MODEL_ID
} from '@kepler.gl/constants';
import {AggregationLayer, Layer, LayerBaseConfig, VisualChannel, COLUMN_MODE_GEOJSON} from '@kepler.gl/layers';

import {matchDatasetType, Datasets} from '@kepler.gl/table';
import {ColorUI, LayerVisConfig, NestedPartial} from '@kepler.gl/types';
import {capitalizeFirstLetter} from '@kepler.gl/utils';

const FLOW_RENDERING_MODE_LABELS: Record<string, string> = {
  straight: 'Straight',
  curved: 'Curved',
  'animated-straight': 'Animated'
};

type LayerConfiguratorProps = {
  layer: Layer;
  datasets: Datasets;
  layerTypeOptions: {
    id: string;
    label: string;
    icon: React.ElementType;
    requireData: boolean;
  }[];
  openModal: ActionHandler<typeof toggleModal>;
  updateLayerConfig: (newConfig: Partial<LayerBaseConfig>) => void;
  updateLayerType: (newType: string) => void;
  updateLayerVisConfig: (newVisConfig: Partial<LayerVisConfig>) => void;
  updateLayerVisualChannelConfig: (
    newConfig: Partial<LayerBaseConfig>,
    channel: string,
    newVisConfig?: Partial<LayerVisConfig>
  ) => void;
  updateLayerColorUI: (prop: string, newConfig: NestedPartial<ColorUI>) => void;
  updateLayerTextLabel: (idx: number | 'all', prop: string, value: any) => void;
  disableTypeSelect?: boolean;
};

type AggregationSelectorProps = {
  channel: VisualChannel;
  layer: AggregationLayer;
  onChange: (
    val: Record<
      string,
      string | number | boolean | object | readonly (string | number | boolean | object)[] | null
    >,
    key: string
  ) => void;
};

const StyledLayerConfigurator = styled.div.attrs({
  className: 'layer-panel__config'
})`
  position: relative;
  margin-top: ${props => { throw new Error("STUB"); }};
  padding: ${props => { throw new Error("STUB"); }};
  border-left: ${props => { throw new Error("STUB"); }} dashed
    ${props => { throw new Error("STUB"); }};
`;

const StyledLayerVisualConfigurator = styled.div.attrs({
  className: 'layer-panel__config__visualC-config'
})`
  margin-top: 12px;
`;

export const getLayerFields = (datasets: Datasets, layer: Layer) =>
  datasets[layer.config?.dataId || ''] ? datasets[layer.config.dataId].fields : [];

/** Return any to be able to customize the Dataset entity */
export const getLayerDataset = (datasets: Datasets, layer: Layer): any =>
  datasets[layer.config?.dataId || ''];

export const getLayerConfiguratorProps = (props: LayerConfiguratorProps) => ({
  layer: props.layer,
  fields: getLayerFields(props.datasets, props.layer),
  onChange: props.updateLayerConfig,
  setColorUI: props.updateLayerColorUI,
  setLayerTextLabel: props.updateLayerTextLabel
});

export const getVisConfiguratorProps = (props: LayerConfiguratorProps) => ({
  layer: props.layer,
  fields: getLayerFields(props.datasets, props.layer),
  onChange: props.updateLayerVisConfig,
  setColorUI: props.updateLayerColorUI
});

export const getLayerChannelConfigProps = (props: LayerConfiguratorProps) => ({
  layer: props.layer,
  dataset: getLayerDataset(props.datasets, props.layer),
  fields: getLayerFields(props.datasets, props.layer),
  onChange: props.updateLayerVisualChannelConfig,
  setColorUI: props.updateLayerColorUI
});

LayerConfiguratorFactory.deps = [
  SourceDataSelectorFactory,
  VisConfigSliderFactory,
  TextLabelPanelFactory,
  LayerConfigGroupFactory,
  ChannelByValueSelectorFactory,
  LayerColumnModeConfigFactory,
  LayerTypeSelectorFactory,
  VisConfigSwitchFactory,
  LayerColorSelectorFactory,
  LayerColorRangeSelectorFactory,
  ArcLayerColorSelectorFactory,
  AggrScaleSelectorFactory,
  VectorTileLayerConfiguratorFactory,
  RasterTileLayerConfiguratorFactory,
  ScenegraphModelSelectorFactory
];

export default function LayerConfiguratorFactory(
  SourceDataSelector: ReturnType<typeof SourceDataSelectorFactory>,
  VisConfigSlider: ReturnType<typeof VisConfigSliderFactory>,
  TextLabelPanel: ReturnType<typeof TextLabelPanelFactory>,
  LayerConfigGroup: ReturnType<typeof LayerConfigGroupFactory>,
  ChannelByValueSelector: ReturnType<typeof ChannelByValueSelectorFactory>,
  LayerColumnModeConfig: ReturnType<typeof LayerColumnModeConfigFactory>,
  LayerTypeSelector: ReturnType<typeof LayerTypeSelectorFactory>,
  VisConfigSwitch: ReturnType<typeof VisConfigSwitchFactory>,
  LayerColorSelector: ReturnType<typeof LayerColorSelectorFactory>,
  LayerColorRangeSelector: ReturnType<typeof LayerColorRangeSelectorFactory>,
  ArcLayerColorSelector: ReturnType<typeof ArcLayerColorSelectorFactory>,
  AggrScaleSelector: ReturnType<typeof AggrScaleSelectorFactory>,
  VectorTileLayerConfigurator: ReturnType<typeof VectorTileLayerConfiguratorFactory>,
  RasterTileLayerConfigurator: ReturnType<typeof RasterTileLayerConfiguratorFactory>,
  ScenegraphModelSelector: ReturnType<typeof ScenegraphModelSelectorFactory>
): React.ComponentType<LayerConfiguratorProps> {
    throw new Error("STUB");
}

export const AggregationTypeSelector = ({channel, layer, onChange}: AggregationSelectorProps) => {
    throw new Error("STUB");
};
/* eslint-enable max-params */
