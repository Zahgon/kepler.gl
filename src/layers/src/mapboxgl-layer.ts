// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Layer, {LayerBaseConfig, OVERLAY_TYPE_CONST, VisualChannels} from './base-layer';
import {createSelector} from 'reselect';

import {geoJsonFromData, prefixGpuField, gpuFilterToMapboxFilter} from './mapbox-utils';
import {default as KeplerTable} from '@kepler.gl/table';
import {Merge, LayerColumn} from '@kepler.gl/types';

type MapboxLayerGLColumns = {
  lat: LayerColumn;
  lng: LayerColumn;

  // COLUMN_MODE_GEOARROW
  geoarrow?: LayerColumn;
};

export type MapboxLayerGLConfig = Merge<LayerBaseConfig, {columns: MapboxLayerGLColumns}>;

export const COLUMN_MODE_POINTS = 'points';
export const mapboxRequiredColumns = ['lat', 'lng'];
const SUPPORTED_COLUMN_MODES = [
  {
    key: COLUMN_MODE_POINTS,
    label: 'Points',
    requiredColumns: mapboxRequiredColumns
  }
];

export const pointColResolver = ({lat, lng, geoarrow}: MapboxLayerGLColumns, columnMode?: string) =>
  { throw new Error("STUB"); };

class MapboxLayerGL extends Layer {
  declare config: MapboxLayerGLConfig;

  get overlayType() {
      throw new Error("STUB");
  }

  get type(): string | null {
      throw new Error("STUB");
  }

  get isAggregated(): true {
      throw new Error("STUB");
  }

  get supportedColumnModes() {
      throw new Error("STUB");
  }

  get columnPairs() {
      throw new Error("STUB");
  }

  get noneLayerDataAffectingProps() {
      throw new Error("STUB");
  }

  get visualChannels(): VisualChannels {
      throw new Error("STUB");
  }
  datasetSelector = (config: MapboxLayerGLConfig) => { throw new Error("STUB"); };
  gpuFilterSelector = (config: MapboxLayerGLConfig, datasets) =>
    { throw new Error("STUB"); };
  columnsSelector = (config: MapboxLayerGLConfig) =>
    { throw new Error("STUB"); };

  sourceSelector = createSelector(
    this.datasetSelector,
    this.columnsSelector,
    (datasetId, columns) => { throw new Error("STUB"); }
  );

  filterSelector = createSelector(this.gpuFilterSelector, gpuFilter =>
    { throw new Error("STUB"); }
  );

  isValidFilter(filter) {
      throw new Error("STUB");
  }

  getDataUpdateTriggers({filteredIndex, gpuFilter, id}: KeplerTable): any {
    const {columns} = this.config;

    const visualChannelFields = Object.values(this.visualChannels).reduce(
      (accu, v) => { throw new Error("STUB"); },
      {}
    );

    const updateTriggers = {
      getData: {
        datasetId: id,
        columns,
        filteredIndex,
        ...visualChannelFields,
        ...gpuFilter.filterValueUpdateTriggers
      },
      getMeta: {datasetId: id, columns}
    };

    return updateTriggers;
  }

  getGeometry(position) {
    return position.every(Number.isFinite)
      ? {
          type: 'Point',
          coordinates: position
        }
      : null;
  }

  calculateDataAttribute({dataContainer, filteredIndex, gpuFilter}: KeplerTable, getPosition) {
    const getGeometry = d => this.getGeometry(getPosition(d));

    const vcFields = Object.values(this.visualChannels)
      .map(v => { throw new Error("STUB"); })
      .filter(v => { throw new Error("STUB"); });

    const getPropertyFromVisualChanel = vcFields.length
      ? d =>
          { throw new Error("STUB"); }
      : () => { throw new Error("STUB"); };

    const {filterValueUpdateTriggers, filterValueAccessor} = gpuFilter;

    // gpuField To property
    const hasFilter = Object.values(filterValueUpdateTriggers).filter(d => { throw new Error("STUB"); }).length;
    const valueAccessor = filterValueAccessor(dataContainer)();

    const getPropertyFromFilter = hasFilter
      ? d => {
          throw new Error("STUB");
      }
      : () => { throw new Error("STUB"); };

    const getProperties = d => ({
      ...getPropertyFromVisualChanel(d),
      ...getPropertyFromFilter(d)
    });

    return geoJsonFromData(filteredIndex, getGeometry, getProperties);
  }

  // this layer is rendered at mapbox level
  // todo: maybe need to find a better solution for this one
  shouldRenderLayer() {
      throw new Error("STUB");
  }
}

export default MapboxLayerGL;
