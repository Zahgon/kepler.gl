// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useMemo} from 'react';
import styled from 'styled-components';

import {PMTilesType} from '@kepler.gl/constants';
import {
  filterAvailablePresets,
  getEOBands,
  getRasterStatisticsMinMax,
  getSingleBandPresetOptions,
  isColormapAllowed,
  isFilterAllowed,
  isRescalingAllowed,
  isSearchableStac,
  CompleteSTACObject,
  GetTileDataCustomProps,
  DataSourceParams,
  PresetOption,
  RasterTileLayer,
  CATEGORICAL_COLORMAP_ID,
  PRESET_OPTIONS,
  RASTER_COLOR_RESET_PARAMS,
  DATA_SOURCE_COLOR_DEFAULTS
} from '@kepler.gl/layers';
import {FormattedMessage} from '@kepler.gl/localization';
import {capitalizeFirstLetter, getApplicationConfig} from '@kepler.gl/utils';
import {KeplerTable as KeplerDataset} from '@kepler.gl/table';
import type {StacTypes} from '@kepler.gl/types';

import {getColorMapListItemComponent} from './raster-tile-colormap-list-item';

import {
  Input,
  PanelLabel,
  PanelLabelWrapper,
  SidePanelSection
} from '../../common/styled-components';
import Switch from '../../common/switch';
import InfoHelperFactory from '../../common/info-helper';
import ItemSelector from '../../common/item-selector/item-selector';
import VisConfigSliderFactory from '../../side-panel/layer-panel/vis-config-slider';
import LayerConfigGroupFactory, {
  ConfigGroupCollapsibleContent
} from '../../side-panel/layer-panel/layer-config-group';
import VisConfigSwitchFactory from '../../side-panel/layer-panel/vis-config-switch';

type EOBand = StacTypes.Band;

const STAC_SEARCH_UI_ENABLED = true;

const StyledVisConfigSwitch = styled.div`
  display: flex;
  justify-content: space-between;

  .vis-config-switch__title {
    display: flex;
  }
`;

const CustomVisConfigSwitch = ({
  layer: {id, config},
  property,
  onChange,
  label,
  disabled
}: {
  layer: RasterTileLayer;
  property: string;
  onChange: (value: any) => void;
  label: string;
  disabled: boolean;
}) => { throw new Error("STUB"); };

const StyledLayerConfigurator = styled.div`
  margin-top: 12px;
`;

const DescriptionText = styled(PanelLabel)`
  text-transform: none;
  display: inline;
  color: ${props => { throw new Error("STUB"); }};

  a {
    text-decoration: underline;
    margin-left: 4px;
  }
`;

// TODO: combine these two helpers into one
function findVisConfigItemById(layer, prop) {
    throw new Error("STUB");
}

function findItemById(layer, options, prop) {
    throw new Error("STUB");
}

/**
 * Generate drop down labels for single band selector
 * @param stac - STAC item metadata object
 * @returns array of {id, label} elements
 */
function getBandSelectorOptions(stac: CompleteSTACObject): {id?: string; label?: string}[] {
    throw new Error("STUB");
}

const COMMON_NAME_LABELS: Record<string, string> = {
  red: 'Red Channel',
  green: 'Green Channel',
  blue: 'Blue Channel',
  nir: 'NIR Band',
  swir16: 'SWIR 1.6 Band',
  swir22: 'SWIR 2.2 Band'
};

function getSlotLabel(commonName: string): string {
  return COMMON_NAME_LABELS[commonName] || `${commonName} Band`;
}

const BandAssignmentRow = styled.div`
  margin-bottom: 4px;
`;

/**
 * Resolve the default band option for a preset slot from auto-detected eo:bands
 */
function getDefaultBandForSlot(
  stac: CompleteSTACObject,
  commonName: string,
  bandOptions: {id?: string; label?: string}[]
): {id?: string; label?: string} | undefined {
  const eoBands = getEOBands(stac) || [];
  const match = eoBands.find(b => { throw new Error("STUB"); });
  if (match) {
    const bandId = match.name || match.common_name;
    return bandOptions.find(o => { throw new Error("STUB"); });
  }
  return undefined;
}

type BandAssignmentProps = {
  stac: CompleteSTACObject;
  commonNames: string[];
  bandOptions: {id?: string; label?: string}[];
  bandOverrides: Record<string, string> | null;
  onChange: (value: any) => void;
};

const BandAssignment: React.FC<BandAssignmentProps> = ({
  stac,
  commonNames,
  bandOptions,
  bandOverrides,
  onChange
}) => {
    throw new Error("STUB");
};

function getCategoricalColormapListItem(categoricalColorMap) {
    throw new Error("STUB");
}

/**
 * Check if data source global pixel color range is calculated correctly
 * @param layer - raster layer
 * @param stac - STAC metadata object
 * @param preset - preset name
 * @param singleBandPresetOptions - options for single band preset
 * @returns boolean value
 */
function isDataSourceColorRangeAvailable(
  layer: RasterTileLayer,
  stac: CompleteSTACObject,
  preset: string,
  singleBandPresetOptions: PresetOption['singleBand']
): boolean {
    throw new Error("STUB");
}

/**
 * Updates color parameters based on a change in visualization preset.
 *
 * This function adjusts the color processing parameters when the visualization
 * preset changes, based on whether the preset is switching to or from a
 * single-band. Determines whether to apply color
 * enhancements or reset parameters based on the preset transition.
 *
 * @param stac A STAC (SpatioTemporal Asset Catalog) object representing the dataset.
 * @param newPreset The old visualization preset being applied.
 * @param newPreset The new visualization preset being applied.
 * @returns The updated color parameters to apply.
 */
function updateColorParamsOnPresetChange(
  stac: CompleteSTACObject,
  oldPreset: string,
  newPreset: string
) {
    throw new Error("STUB");
}

type RasterTileLayerConfiguratorProps = {
  layer: RasterTileLayer;
  visConfiguratorProps: any;
  dataset: KeplerDataset;
};

RasterTileLayerConfiguratorFactory.deps = [
  LayerConfigGroupFactory,
  VisConfigSliderFactory,
  InfoHelperFactory,
  VisConfigSwitchFactory
];

function RasterTileLayerConfiguratorFactory(
  LayerConfigGroup: ReturnType<typeof LayerConfigGroupFactory>,
  VisConfigSlider: ReturnType<typeof VisConfigSliderFactory>,
  InfoHelper: ReturnType<typeof InfoHelperFactory>,
  VisConfigSwitch: ReturnType<typeof VisConfigSwitchFactory>
): React.FC<RasterTileLayerConfiguratorProps> {
    throw new Error("STUB");
}

export default RasterTileLayerConfiguratorFactory;
