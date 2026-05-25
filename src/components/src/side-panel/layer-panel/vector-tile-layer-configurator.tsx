// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {connect} from 'react-redux';
import styled from 'styled-components';

import {VectorTileLayer} from '@kepler.gl/layers';
import {KeplerTable as KeplerDataset} from '@kepler.gl/table';

import SourceDataSelectorFactory from '../common/source-data-selector';
import FieldSelectorFactory from '../../common/field-selector';
import ChannelByValueSelectorFactory from './channel-by-value-selector';
import LayerConfigGroupFactory, {ConfigGroupCollapsibleContent} from './layer-config-group';
import {LayerColorRangeSelectorFactory, LayerColorSelectorFactory} from './layer-color-selector';
import VisConfigByZoomInput from './radius-by-zoom-input';
import VisConfigSliderFactory from './vis-config-slider';
import VisConfigSwitchFactory from './vis-config-switch';

const StyledLayerConfigurator = styled.div`
  margin-top: 12px;
`;

type GetProps<T extends (...args: any[]) => React.FC<any>> = Parameters<ReturnType<T>>[0];

type Props = {
  layer: VectorTileLayer;
  dataset?: KeplerDataset;
  visConfiguratorProps: any;
  layerChannelConfigProps: GetProps<typeof ChannelByValueSelectorFactory>;
  layerConfiguratorProps: any;
};

VectorTileLayerConfiguratorFactory.deps = [
  ChannelByValueSelectorFactory,
  LayerColorRangeSelectorFactory,
  LayerColorSelectorFactory,
  LayerConfigGroupFactory,
  VisConfigSliderFactory,
  VisConfigSwitchFactory,
  SourceDataSelectorFactory,
  FieldSelectorFactory
];

function VectorTileLayerConfiguratorFactory(
  ChannelByValueSelector: ReturnType<typeof ChannelByValueSelectorFactory>,
  LayerColorRangeSelector: ReturnType<typeof LayerColorRangeSelectorFactory>,
  LayerColorSelector: ReturnType<typeof LayerColorSelectorFactory>,
  LayerConfigGroup: ReturnType<typeof LayerConfigGroupFactory>,
  VisConfigSlider: ReturnType<typeof VisConfigSliderFactory>,
  VisConfigSwitch: ReturnType<typeof VisConfigSwitchFactory>,
  _SourceDataSelector: ReturnType<typeof SourceDataSelectorFactory>,
  FieldSelector: ReturnType<typeof FieldSelectorFactory>
): React.FC<Props> {
    throw new Error("STUB");
}

export default VectorTileLayerConfiguratorFactory;
