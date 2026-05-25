// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import * as arrow from 'apache-arrow';

import Layer, {
  LayerBaseConfig,
  LayerColorConfig,
  LayerSizeConfig,
  LayerBounds,
  LayerBaseConfigPartial,
  VisualChannel
} from '../base-layer';
import {BrushingExtension} from '@deck.gl/extensions';
import {GeoArrowArcLayer} from '@kepler.gl/deckgl-arrow-layers';
import {FilterArrowExtension} from '@kepler.gl/deckgl-layers';
import {ArcLayer as DeckArcLayer} from '@deck.gl/layers';

import {
  hexToRgb,
  DataContainerInterface,
  maybeHexToGeo,
  ArrowDataContainer
} from '@kepler.gl/utils';
import ArcLayerIcon from './arc-layer-icon';
import {isLayerHoveredFromArrow, createGeoArrowPointVector, getFilteredIndex} from '../layer-utils';
import {
  DEFAULT_LAYER_COLOR,
  PROJECTED_PIXEL_SIZE_MULTIPLIER,
  ALL_FIELD_TYPES
} from '@kepler.gl/constants';

import {
  ColorRange,
  RGBColor,
  Merge,
  VisConfigColorRange,
  VisConfigColorSelect,
  VisConfigNumber,
  VisConfigRange,
  LayerColumn,
  Field,
  AnimationConfig
} from '@kepler.gl/types';
import {KeplerTable} from '@kepler.gl/table';

export type ArcLayerVisConfigSettings = {
  opacity: VisConfigNumber;
  thickness: VisConfigNumber;
  colorRange: VisConfigColorRange;
  sizeRange: VisConfigRange;
  targetColor: VisConfigColorSelect;
};

export type ArcLayerColumnsConfig = {
  // COLUMN_MODE_POINTS required columns
  lat0: LayerColumn;
  lat1: LayerColumn;
  lng0: LayerColumn;
  lng1: LayerColumn;

  // COLUMN_MODE_NEIGHBORS required columns
  lat: LayerColumn;
  lng: LayerColumn;
  neighbors: LayerColumn;

  // COLUMN_MODE_GEOARROW
  geoarrow0: LayerColumn;
  geoarrow1: LayerColumn;
};

export type ArcLayerVisConfig = {
  colorRange: ColorRange;
  opacity: number;
  sizeRange: [number, number];
  targetColor: RGBColor;
  thickness: number;
};

export type ArcLayerVisualChannelConfig = LayerColorConfig & LayerSizeConfig;
export type ArcLayerConfig = Merge<
  LayerBaseConfig,
  {columns: ArcLayerColumnsConfig; visConfig: ArcLayerVisConfig}
> &
  ArcLayerVisualChannelConfig;

export type ArcLayerData = {
  index: number;
  sourcePosition: [number, number, number];
  targetPosition: [number, number, number];
};

export type ArcLayerMeta = {
  bounds: LayerBounds;
};

export const arcRequiredColumns = ['lat0', 'lng0', 'lat1', 'lng1'];
export const neighborRequiredColumns = ['lat', 'lng', 'neighbors'];
export const geoarrowRequiredColumns = ['geoarrow0', 'geoarrow1'];

export const arcColumnLabels = {
  lat0: 'arc.lat0',
  lng0: 'arc.lng0',
  lat1: 'arc.lat1',
  lng1: 'arc.lng1',
  neighbors: 'neighbors'
};

export const arcVisConfigs: {
  opacity: 'opacity';
  thickness: 'thickness';
  colorRange: 'colorRange';
  sizeRange: 'strokeWidthRange';
  targetColor: 'targetColor';
} = {
  opacity: 'opacity',
  thickness: 'thickness',
  colorRange: 'colorRange',
  sizeRange: 'strokeWidthRange',
  targetColor: 'targetColor'
};

export const COLUMN_MODE_POINTS = 'points';
export const COLUMN_MODE_NEIGHBORS = 'neighbors';
export const COLUMN_MODE_GEOARROW = 'geoarrow';
const SUPPORTED_COLUMN_MODES = [
  {
    key: COLUMN_MODE_POINTS,
    label: 'Points',
    requiredColumns: arcRequiredColumns
  },
  {
    key: COLUMN_MODE_NEIGHBORS,
    label: 'Point and Neighbors',
    requiredColumns: neighborRequiredColumns
  },
  {
    key: COLUMN_MODE_GEOARROW,
    label: 'Geoarrow Points',
    requiredColumns: geoarrowRequiredColumns
  }
];
const DEFAULT_COLUMN_MODE = COLUMN_MODE_POINTS;

const brushingExtension = new BrushingExtension();
const arrowCPUFilterExtension = new FilterArrowExtension();

function isH3Field(columns, allFields, key) {
    throw new Error("STUB");
}

export const arcPosAccessor =
  ({lat0, lng0, lat1, lng1, lat, lng, geoarrow0, geoarrow1}: ArcLayerColumnsConfig, columnMode) =>
  { throw new Error("STUB"); };
export default class ArcLayer extends Layer {
  declare visConfigSettings: ArcLayerVisConfigSettings;
  declare config: ArcLayerConfig;
  declare meta: ArcLayerMeta;

  dataContainer: DataContainerInterface | null = null;
  geoArrowVector0: arrow.Vector | undefined = undefined;
  geoArrowVector1: arrow.Vector | undefined = undefined;

  /*
   * CPU filtering an arrow table by values and assembling a partial copy of the raw table is expensive
   * so we will use filteredIndex to create an attribute e.g. filteredIndex [0|1] for GPU filtering
   * in deck.gl layer, see: FilterArrowExtension in @kepler.gl/deckgl-layers.
   * Note that this approach can create visible lags in case of a lot of discarted geometry.
   */
  filteredIndex: Uint8ClampedArray | null = null;
  filteredIndexTrigger: number[] = [];

  constructor(props) {
      throw new Error("STUB");
  }

  get type() {
      throw new Error("STUB");
  }

  get isAggregated() {
      throw new Error("STUB");
  }

  get layerIcon() {
      throw new Error("STUB");
  }

  get columnLabels(): Record<string, string> {
      throw new Error("STUB");
  }

  get columnPairs() {
      throw new Error("STUB");
  }

  get supportedColumnModes() {
      throw new Error("STUB");
  }

  get visualChannels() {
      throw new Error("STUB");
  }

  get columnValidators() {
      throw new Error("STUB");
  }

  hasAllColumns() {
    const {columns} = this.config;
    if (this.config.columnMode === COLUMN_MODE_GEOARROW) {
      return this.hasColumnValue(columns.geoarrow0) && this.hasColumnValue(columns.geoarrow1);
    }
    if (this.config.columnMode === COLUMN_MODE_POINTS) {
      // TODO - this does not have access to allFields...
      // So we can't do the same validation as for the field errors
      const hasStart = this.hasColumnValue(columns.lat0) || this.hasColumnValue(columns.lng0);
      const hasEnd = this.hasColumnValue(columns.lat1) || this.hasColumnValue(columns.lng1);
      return hasStart && hasEnd;
    }
    const hasStart = this.hasColumnValue(columns.lat) || this.hasColumnValue(columns.lng);
    const hasNeibors = this.hasColumnValue(columns.neighbors);
    return hasStart && hasNeibors;
  }

  static findDefaultLayerProps({fieldPairs = []}: KeplerTable): {
    props: {color?: RGBColor; columns: ArcLayerColumnsConfig; label: string}[];
  } {
    if (fieldPairs.length < 2) {
      return {props: []};
    }

    const props: {
      color: RGBColor;
      columns: ArcLayerColumnsConfig;
      label: string;
    } = {
      color: hexToRgb(DEFAULT_LAYER_COLOR.tripArc),
      // connect the first two point layer with arc
      // @ts-expect-error separate types for point / neighbor columns
      columns: {
        lat0: fieldPairs[0].pair.lat,
        lng0: fieldPairs[0].pair.lng,
        lat1: fieldPairs[1].pair.lat,
        lng1: fieldPairs[1].pair.lng
      },
      label: `${fieldPairs[0].defaultName} -> ${fieldPairs[1].defaultName} arc`
    };

    return {props: [props]};
  }

  getDefaultLayerConfig(props: LayerBaseConfigPartial) {
    const defaultLayerConfig = super.getDefaultLayerConfig(props);

    return {
      ...defaultLayerConfig,
      columnMode: props?.columnMode ?? DEFAULT_COLUMN_MODE
    };
  }

  calculateDataAttributeForGeoArrow(
    {dataContainer, filteredIndex}: {dataContainer: ArrowDataContainer; filteredIndex: number[]},
    getPosition
  ) {
    this.filteredIndex = getFilteredIndex(
      dataContainer.numRows(),
      filteredIndex,
      this.filteredIndex
    );
    this.filteredIndexTrigger = filteredIndex;

    if (this.config.columnMode === COLUMN_MODE_GEOARROW) {
      this.geoArrowVector0 = dataContainer.getColumn(this.config.columns.geoarrow0.fieldIdx);
      this.geoArrowVector1 = dataContainer.getColumn(this.config.columns.geoarrow1.fieldIdx);
    } else {
      // generate columns compatible with geoarrow point extension
      // TODO remove excessive intermediate allocations
      this.geoArrowVector0 = createGeoArrowPointVector(dataContainer, d => {
          throw new Error("STUB");
      });
      this.geoArrowVector1 = createGeoArrowPointVector(dataContainer, d => {
          throw new Error("STUB");
      });
    }

    return dataContainer.getTable();
  }

  calculateDataAttributeForPoints(
    {filteredIndex}: {dataContainer: DataContainerInterface; filteredIndex: number[]},
    getPosition
  ) {
    const data: ArcLayerData[] = [];
    for (let i = 0; i < filteredIndex.length; i++) {
      const index = filteredIndex[i];
      const pos = getPosition({index});

      // if doesn't have point lat or lng, do not add the point
      // deck.gl can't handle position = null
      if (pos.every(Number.isFinite)) {
        data.push({
          index,
          sourcePosition: [pos[0], pos[1], pos[2]],
          targetPosition: [pos[3], pos[4], pos[5]]
        });
      }
    }
    return data;
  }

  calculateDataAttributeForPointNNeighbors(
    {
      dataContainer,
      filteredIndex
    }: {dataContainer: DataContainerInterface; filteredIndex: number[]},
    getPosition
  ) {
    const data: {index: number; sourcePosition: number[]; targetPosition: number[]}[] = [];
    for (let i = 0; i < filteredIndex.length; i++) {
      const index = filteredIndex[i];
      const pos = getPosition({index});
      // if doesn't have point lat or lng, do not add the point
      // deck.gl can't handle position = null
      if (pos.every(Number.isFinite)) {
        // push all neibors
        const neighborIdx = this.config.columns.neighbors.value
          ? dataContainer.valueAt(index, this.config.columns.neighbors.fieldIdx)
          : [];
        if (Array.isArray(neighborIdx)) {
          neighborIdx.forEach(idx => {
              throw new Error("STUB");
          });
        }
      }
    }

    return data;
  }

  calculateDataAttribute({dataContainer, filteredIndex}: KeplerTable, getPosition) {
    const {columnMode} = this.config;

    // 1) COLUMN_MODE_GEOARROW - when we have a geoarrow point column
    // 2) COLUMN_MODE_POINTS + ArrowDataContainer > create geoarrow point column on the fly
    if (
      dataContainer instanceof ArrowDataContainer &&
      (columnMode === COLUMN_MODE_GEOARROW || columnMode === COLUMN_MODE_POINTS)
    ) {
      return this.calculateDataAttributeForGeoArrow({dataContainer, filteredIndex}, getPosition);
    }

    // we don't need these in non-Arrow modes atm.
    this.geoArrowVector0 = undefined;
    this.geoArrowVector1 = undefined;
    this.filteredIndex = null;

    if (this.config.columnMode === COLUMN_MODE_POINTS) {
      return this.calculateDataAttributeForPoints({dataContainer, filteredIndex}, getPosition);
    }
    return this.calculateDataAttributeForPointNNeighbors(
      {dataContainer, filteredIndex},
      getPosition
    );
  }

  formatLayerData(datasets, oldLayerData) {
    if (this.config.dataId === null) {
      return {};
    }
    const {gpuFilter, dataContainer} = datasets[this.config.dataId];
    const {data} = this.updateData(datasets, oldLayerData);
    const accessors = this.getAttributeAccessors({dataContainer});
    const isFilteredAccessor = (data: {index: number}) => {
        throw new Error("STUB");
    };

    return {
      data,
      getFilterValue: gpuFilter.filterValueAccessor(dataContainer)(),
      getFiltered: isFilteredAccessor,
      ...accessors
    };
  }
  /* eslint-enable complexity */

  updateLayerMeta(dataset: KeplerTable) {
    const {dataContainer} = dataset;

    this.dataContainer = dataContainer;

    // get bounds from arcs
    const getPosition = this.getPositionAccessor(dataContainer);

    const sBounds = this.getPointsBounds(dataContainer, d => {
        throw new Error("STUB");
    });

    let tBounds: number[] | null = [];
    if (this.config.columnMode === COLUMN_MODE_POINTS) {
      tBounds = this.getPointsBounds(dataContainer, d => {
          throw new Error("STUB");
      });
    } else {
      // when columnMode is neighbors, it reference the same collection of points
      tBounds = sBounds;
    }

    const bounds =
      tBounds && sBounds
        ? [
            Math.min(sBounds[0], tBounds[0]),
            Math.min(sBounds[1], tBounds[1]),
            Math.max(sBounds[2], tBounds[2]),
            Math.max(sBounds[3], tBounds[3])
          ]
        : sBounds || tBounds;

    this.updateMeta({bounds});
  }

  renderLayer(opts) {
      throw new Error("STUB");
  }

  hasHoveredObject(objectInfo: {index: number}) {
      throw new Error("STUB");
  }

  getHoverData(
    object: {index: number} | arrow.StructRow | undefined,
    dataContainer: DataContainerInterface,
    fields: Field[],
    animationConfig: AnimationConfig,
    hoverInfo: {index: number}
  ) {
    // for arrow format, `object` is the Arrow row object Proxy,
    // and index is passed in `hoverInfo`.
    const index = this.geoArrowVector0 ? hoverInfo?.index : (object as {index: number}).index;
    if (index >= 0) {
      return dataContainer.row(index);
    }
    return null;
  }

  getLegendVisualChannels() {
      throw new Error("STUB");
  }
}
