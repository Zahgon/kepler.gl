// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Window from 'global/window';
import {BrushingExtension} from '@deck.gl/extensions';

import {SvgIconLayer} from '@kepler.gl/deckgl-layers';
import IconLayerIcon from './icon-layer-icon';
import {ICON_FIELDS, CULL_MODE, GEOCODER_LAYER_ID} from '@kepler.gl/constants';
import IconInfoModalFactory from './icon-info-modal';
import Layer, {LayerBaseConfig, LayerBaseConfigPartial} from '../base-layer';
import {assignPointPairToLayerColumn, FindDefaultLayerPropsReturnValue} from '../layer-utils';
import {isTest} from '@kepler.gl/utils';
import {getTextOffsetByRadius, formatTextLabelData} from '../layer-text-label';
import {default as KeplerTable} from '@kepler.gl/table';
import {getApplicationConfig, DataContainerInterface} from '@kepler.gl/utils';
import {
  ColorRange,
  VisConfigBoolean,
  VisConfigColorRange,
  VisConfigNumber,
  VisConfigRange,
  Merge,
  LayerColumn,
  BindedLayerCallbacks
} from '@kepler.gl/types';

export type IconLayerColumnsConfig = {
  lat: LayerColumn;
  lng: LayerColumn;
  altitude: LayerColumn;
  icon: LayerColumn;
};

type IconGeometry = object | null;

export type IconLayerVisConfigSettings = {
  radius: VisConfigNumber;
  fixedRadius: VisConfigBoolean;
  opacity: VisConfigNumber;
  colorRange: VisConfigColorRange;
  radiusRange: VisConfigRange;
};

export type IconLayerVisConfig = {
  radius: number;
  fixedRadius: boolean;
  opacity: number;
  colorRange: ColorRange;
  radiusRange: [number, number];
  billboard: boolean;
};

export type IconLayerConfig = Merge<
  LayerBaseConfig,
  {columns: IconLayerColumnsConfig; visConfig: IconLayerVisConfig}
>;

export type IconLayerData = {index: number; icon: string};

const brushingExtension = new BrushingExtension();

export const iconPosAccessor =
  ({lat, lng, altitude}: IconLayerColumnsConfig) =>
  { throw new Error("STUB"); };

export const iconAccessor =
  ({icon}: IconLayerColumnsConfig) =>
  { throw new Error("STUB"); };

export const iconRequiredColumns: ['lat', 'lng', 'icon'] = ['lat', 'lng', 'icon'];
export const iconOptionalColumns: ['altitude'] = ['altitude'];

export const pointVisConfigs: {
  radius: 'radius';
  fixedRadius: 'fixedRadius';
  opacity: 'opacity';
  colorRange: 'colorRange';
  radiusRange: 'radiusRange';
  billboard: 'billboard';
} = {
  radius: 'radius',
  fixedRadius: 'fixedRadius',
  opacity: 'opacity',
  colorRange: 'colorRange',
  radiusRange: 'radiusRange',
  billboard: 'billboard'
};

const BOTTOM_ANCHOR_ICONS = ['place'];

function flatterIconPositions(icon) {
    throw new Error("STUB");
}

/**
 * Anchors icon geometry at its bottom tip and normalizes it to fit within the
 * ScatterplotLayer unit circle (radius ≤ 1). After shifting the tip to y=0,
 * computes a uniform scale so the farthest vertex stays within the unit disk.
 * GEOCODER_ICON_SIZE must compensate for this scale (original_size / scale).
 */
function anchorIconAtBottom(positions: number[]): number[] {
    throw new Error("STUB");
}

export default class IconLayer extends Layer {
  getIconAccessor: (dataContainer: DataContainerInterface) => (d: any) => any;
  _layerInfoModal: () => JSX.Element;
  iconGeometry: IconGeometry;
  iconGeometryVersion: number;

  onRedrawNeeded: BindedLayerCallbacks['onRedrawNeeded'];

  declare visConfigSettings: IconLayerVisConfigSettings;
  declare config: IconLayerConfig;

  constructor(
    props: {
      id?: string;
      iconGeometry?: IconGeometry;
      svgIcons?: any[];
    } & LayerBaseConfigPartial
  ) {
      throw new Error("STUB");
  }

  get svgIconUrl() {
      throw new Error("STUB");
  }

  get type(): 'icon' {
      throw new Error("STUB");
  }

  get requiredLayerColumns() {
      throw new Error("STUB");
  }

  get optionalColumns() {
      throw new Error("STUB");
  }

  get columnPairs() {
      throw new Error("STUB");
  }

  get layerIcon() {
      throw new Error("STUB");
  }

  get visualChannels() {
      throw new Error("STUB");
  }

  get layerInfoModal() {
      throw new Error("STUB");
  }

  getZoomFactor({zoom, zoomOffset = 0}: {zoom: number; zoomOffset?: number}) {
    return Math.pow(2, 14 - zoom + zoomOffset);
  }

  getSvgIcons() {
      throw new Error("STUB");
  }

  setSvgIcons(svgIcons: any[] = []) {
      throw new Error("STUB");
  }

  static findDefaultLayerProps({
    fieldPairs = [],
    fields = []
  }: KeplerTable): FindDefaultLayerPropsReturnValue {
    const notFound: FindDefaultLayerPropsReturnValue = {props: []};
    if (!fieldPairs.length || !fields.length) {
      return notFound;
    }

    const iconFields = fields.filter(({name}) =>
      { throw new Error("STUB"); }
    );

    if (!iconFields.length) {
      return notFound;
    }

    // create icon layers for first point pair
    const ptPair = fieldPairs[0];
    const columns = assignPointPairToLayerColumn(ptPair, true);

    const props = iconFields.map(iconField => { throw new Error("STUB"); });

    return {props};
  }

  getFilteredItemCount() {
      throw new Error("STUB");
  }

  calculateDataAttribute({dataContainer, filteredIndex}: KeplerTable, getPosition) {
    const getIcon = this.getIconAccessor(dataContainer);
    const data: IconLayerData[] = [];

    for (let i = 0; i < filteredIndex.length; i++) {
      const index = filteredIndex[i];
      const rowIndex = {index};
      const pos = getPosition(rowIndex);
      const icon = getIcon(rowIndex);

      // if doesn't have point lat or lng, do not add the point
      // deck.gl can't handle position = null
      if (pos.every(Number.isFinite) && typeof icon === 'string') {
        data.push({
          index,
          icon
        });
      }
    }

    return data;
  }

  formatLayerData(datasets, oldLayerData) {
    if (this.config.dataId === null) {
      return {};
    }
    const {textLabel} = this.config;
    const {gpuFilter, dataContainer} = datasets[this.config.dataId];

    const getPosition = this.getPositionAccessor(dataContainer);

    const {data, triggerChanged} = this.updateData(datasets, oldLayerData);

    // get all distinct characters in the text labels
    const textLabels = formatTextLabelData({
      textLabel,
      triggerChanged,
      oldLayerData,
      data,
      dataContainer
    });

    const accessors = this.getAttributeAccessors({dataContainer});

    return {
      data,
      getPosition,
      getFilterValue: gpuFilter.filterValueAccessor(dataContainer)(),
      textLabels,
      ...accessors
    };
  }

  updateLayerMeta(dataset: KeplerTable, getPosition) {
    const {dataContainer} = dataset;
    const bounds = this.getPointsBounds(dataContainer, getPosition);
    this.updateMeta({bounds});
  }

  renderLayer(opts) {
      throw new Error("STUB");
  }
}
