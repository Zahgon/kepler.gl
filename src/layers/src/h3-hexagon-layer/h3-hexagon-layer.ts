// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Layer, {
  LayerBaseConfig,
  LayerBaseConfigPartial,
  LayerColorConfig,
  LayerCoverageConfig,
  LayerSizeConfig
} from '../base-layer';
import {BrushingExtension} from '@deck.gl/extensions';
import {GeoJsonLayer} from '@deck.gl/layers';
import {H3HexagonLayer} from '@deck.gl/geo-layers';
import type {Feature} from 'geojson';
import {EnhancedColumnLayer} from '@kepler.gl/deckgl-layers';
import {
  getCentroid,
  idToPolygonGeo,
  h3IsValid,
  getHexFields,
  Centroid
} from '@kepler.gl/common-utils';
import {findDefaultColorField, DataContainerInterface, createDataContainer} from '@kepler.gl/utils';
import H3HexagonLayerIcon from './h3-hexagon-layer-icon';
import {
  ALL_FIELD_TYPES,
  CHANNEL_SCALES,
  HIGHLIGH_COLOR_3D,
  DEFAULT_COLOR_UI,
  DEFAULT_TEXT_LABEL,
  LAYER_VIS_CONFIGS
} from '@kepler.gl/constants';

import {
  ColorRange,
  VisConfigBoolean,
  VisConfigColorRange,
  VisConfigNumber,
  VisConfigRange,
  Merge,
  LayerColumn
} from '@kepler.gl/types';
import {Datasets, KeplerTable} from '@kepler.gl/table';

import {getTextOffsetByRadius, formatTextLabelData} from '../layer-text-label';

export type HexagonIdLayerColumnsConfig = {
  hex_id: LayerColumn;
};

export type HexagonIdLayerVisConfigSettings = {
  opacity: VisConfigNumber;
  strokeOpacity: VisConfigNumber;
  colorRange: VisConfigColorRange;
  coverage: VisConfigNumber;
  enable3d: VisConfigBoolean;
  sizeRange: VisConfigRange;
  coverageRange: VisConfigRange;
  elevationScale: VisConfigNumber;
  enableElevationZoomFactor: VisConfigBoolean;
  filled: VisConfigBoolean;
  outline: VisConfigBoolean;
  thickness: VisConfigNumber;
};

export type HexagonIdLayerVisConfig = {
  opacity: number;
  strokeOpacity: number;
  colorRange: ColorRange;
  coverage: number;
  enable3d: boolean;
  sizeRange: [number, number];
  coverageRange: [number, number];
  elevationScale: number;
  enableElevationZoomFactor: boolean;
  filled: boolean;
  outline: boolean;
  thickness: number;
};

export type HexagonIdLayerVisualChannelConfig = LayerColorConfig &
  LayerSizeConfig &
  LayerCoverageConfig;
export type HexagonIdLayerConfig = Merge<
  LayerBaseConfig,
  {columns: HexagonIdLayerColumnsConfig; visConfig: HexagonIdLayerVisConfig}
> &
  HexagonIdLayerVisualChannelConfig;

export type HexagonIdLayerData = {index: number; id; centroid: Centroid};

const DEFAULT_LINE_SCALE_VALUE = 8;

export const hexIdRequiredColumns: ['hex_id'] = ['hex_id'];
export const hexIdAccessor =
  ({hex_id}: HexagonIdLayerColumnsConfig) =>
  { throw new Error("STUB"); };

/** Accessor that tries to convert h3 indicies in decimal form to hex form */
export const hexIdExAccessor =
  ({hex_id}: HexagonIdLayerColumnsConfig) =>
  { throw new Error("STUB"); };

export const defaultElevation = 500;
export const defaultCoverage = 1;

export const HexagonIdVisConfigs: {
  opacity: VisConfigNumber;
  strokeOpacity: VisConfigNumber;
  colorRange: 'colorRange';
  filled: VisConfigBoolean;
  outline: 'outline';
  strokeColor: 'strokeColor';
  strokeColorRange: 'strokeColorRange';
  thickness: 'thickness';
  coverage: 'coverage';
  enable3d: 'enable3d';
  sizeRange: 'elevationRange';
  coverageRange: 'coverageRange';
  elevationScale: 'elevationScale';
  enableElevationZoomFactor: 'enableElevationZoomFactor';
  fixedHeight: 'fixedHeight';
} = {
  colorRange: 'colorRange',
  filled: {
    ...LAYER_VIS_CONFIGS.filled,
    defaultValue: true
  },
  opacity: {
    ...LAYER_VIS_CONFIGS.opacity,
    label: 'Fill Opacity',
    range: [0, 1],
    property: 'opacity'
  },
  outline: 'outline',
  strokeColor: 'strokeColor',
  strokeColorRange: 'strokeColorRange',
  strokeOpacity: {
    ...LAYER_VIS_CONFIGS.opacity,
    label: 'Stroke Opacity',
    range: [0, 1],
    property: 'strokeOpacity'
  },
  thickness: 'thickness',
  coverage: 'coverage',
  enable3d: 'enable3d',
  sizeRange: 'elevationRange',
  coverageRange: 'coverageRange',
  elevationScale: 'elevationScale',
  enableElevationZoomFactor: 'enableElevationZoomFactor',
  fixedHeight: 'fixedHeight'
};

const brushingExtension = new BrushingExtension();
export default class HexagonIdLayer extends Layer {
  dataToFeature: {centroids: Centroid[]};

  declare config: HexagonIdLayerConfig;
  declare visConfigSettings: HexagonIdLayerVisConfigSettings;
  constructor(props) {
      throw new Error("STUB");
  }

  get type(): 'hexagonId' {
      throw new Error("STUB");
  }

  get name(): 'H3' {
      throw new Error("STUB");
  }

  get requiredLayerColumns() {
      throw new Error("STUB");
  }

  get layerIcon() {
      throw new Error("STUB");
  }

  get visualChannels() {
      throw new Error("STUB");
  }

  setInitialLayerConfig(dataset) {
    if (!dataset.dataContainer.numRows()) {
      return this;
    }
    const defaultColorField = findDefaultColorField(dataset);

    if (defaultColorField) {
      this.updateLayerConfig<HexagonIdLayerConfig>({
        colorField: defaultColorField
      });
      this.updateLayerVisualChannel(dataset, 'color');
    }

    return this;
  }

  static findDefaultLayerProps({fields = [], dataContainer, label}: KeplerTable) {
    const hexFields = getHexFields(fields, dataContainer);
    if (!hexFields.length) {
      return {props: []};
    }

    return {
      props: hexFields.map(f => { throw new Error("STUB"); })
    };
  }

  getDefaultLayerConfig(props: LayerBaseConfigPartial) {
    const defaultLayerConfig = super.getDefaultLayerConfig(props);

    return {
      ...defaultLayerConfig,

      // add stroke color visual channel
      strokeColorField: null,
      strokeColorDomain: [0, 1],
      strokeColorScale: 'quantile',
      colorUI: {
        ...defaultLayerConfig.colorUI,
        strokeColorRange: DEFAULT_COLOR_UI
      },

      // add radius visual channel
      coverageField: null,
      coverageDomain: [0, 1],
      coverageScale: 'linear',

      // modify default textLabel anchor position to be appropriate for a hexagon shape
      textLabel: [
        {
          ...DEFAULT_TEXT_LABEL,
          anchor: 'middle'
        }
      ]
    };
  }

  calculateDataAttribute({filteredIndex}: KeplerTable, getHexId) {
    const data: HexagonIdLayerData[] = [];

    for (let i = 0; i < filteredIndex.length; i++) {
      const index = filteredIndex[i];
      const id = getHexId({index});
      const centroid = this.dataToFeature.centroids[index];

      if (centroid) {
        data.push({
          index,
          id,
          centroid
        });
      }
    }
    return data;
  }

  // TODO: fix complexity
  /* eslint-disable complexity */
  formatLayerData(datasets: Datasets, oldLayerData) {
    if (this.config.dataId === null) {
      return {};
    }

    const dataset = datasets[this.config.dataId];
    const {gpuFilter, dataContainer} = dataset;
    const getHexId = this.getPositionAccessor(dataContainer, dataset);
    const {data, triggerChanged} = this.updateData(datasets, oldLayerData);
    const accessors = this.getAttributeAccessors({dataContainer});
    const {textLabel} = this.config;

    // get all distinct characters in the text labels
    const textLabels = formatTextLabelData({
      textLabel,
      triggerChanged,
      oldLayerData,
      data,
      dataContainer
    });

    return {
      data,
      getHexId,
      getFilterValue: gpuFilter.filterValueAccessor(dataContainer)(),
      textLabels,
      getPosition: d => { throw new Error("STUB"); },
      ...accessors
    };
  }
  /* eslint-enable complexity */

  updateLayerMeta(dataset: KeplerTable, getHexId) {
    const {dataContainer} = dataset;

    const centroids = dataContainer.map((d, index) => {
        throw new Error("STUB");
    }, true);

    const centroidsDataContainer = createDataContainer(centroids);

    const bounds = this.getPointsBounds(
      centroidsDataContainer,
      (d: any, dc: DataContainerInterface) => {
          throw new Error("STUB");
      }
    );
    this.dataToFeature = {centroids};
    this.updateMeta({bounds});
  }

  renderLayer(opts) {
      throw new Error("STUB");
  }
}
