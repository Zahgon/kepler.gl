// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

// deck.gl-community
// SPDX-License-Identifier: MIT
// Copyright (c) vis.gl contributors

import {
  CompositeLayer,
  CompositeLayerProps,
  DefaultProps,
  GetPickingInfoParams,
  Layer,
  LayersList
} from '@deck.gl/core';
import {TextLayer} from '@deck.gl/layers';
import type {TextLayerProps} from '@deck.gl/layers';
import * as arrow from 'apache-arrow';
import * as ga from '@geoarrow/geoarrow-js';

import {GEOARROW_EXTENSIONS} from '@kepler.gl/constants';

import {
  assignAccessor,
  expandArrayToCoords,
  extractAccessorsFromProps,
  getGeometryVector
} from '../utils/utils';
import {GeoArrowExtraPickingProps, computeChunkOffsets, getPickingInfo} from '../utils/picking';
import {ColorAccessor, FloatAccessor, GeoArrowPickingInfo} from '../types';
import {assert} from '../utils/utils';
import {validateAccessors} from '../utils/validate';

/** All properties supported by GeoArrowTextLayer */
export type GeoArrowTextLayerProps = Omit<
  TextLayerProps<arrow.Table>,
  // We remove background for now because there are special requirements for
  // using binary attributes with background
  // https://deck.gl/docs/api-reference/layers/text-layer#use-binary-attributes-with-background
  | 'background'
  | 'data'
  | 'getBackgroundColor'
  | 'getBorderColor'
  | 'getBorderWidth'
  | 'getText'
  | 'getPosition'
  | 'getColor'
  | 'getSize'
  | 'getAngle'
  | 'getTextAnchor'
  | 'getAlignmentBaseline'
  | 'getPixelOffset'
> &
  _GeoArrowTextLayerProps &
  CompositeLayerProps;

/** Properties added by GeoArrowTextLayer */
type _GeoArrowTextLayerProps = {
  data: arrow.Table;

  /** Background color accessor.
   * @default [255, 255, 255, 255]
   */
  getBackgroundColor?: ColorAccessor;
  /** Border color accessor.
   * @default [0, 0, 0, 255]
   */
  getBorderColor?: ColorAccessor;
  /** Border width accessor.
   * @default 0
   */
  getBorderWidth?: FloatAccessor;
  /**
   * Label text accessor
   */
  getText: arrow.Vector<arrow.Utf8>;
  /**
   * Anchor position accessor
   */
  getPosition?: ga.vector.PointVector;
  /**
   * Label color accessor
   * @default [0, 0, 0, 255]
   */
  getColor?: ColorAccessor;
  /**
   * Label size accessor
   * @default 32
   */
  getSize?: FloatAccessor;
  /**
   * Label rotation accessor, in degrees
   * @default 0
   */
  getAngle?: FloatAccessor;
  /**
   * Horizontal alignment accessor
   * @default 'middle'
   */
  getTextAnchor?: arrow.Vector<arrow.Utf8> | 'start' | 'middle' | 'end';
  /**
   * Vertical alignment accessor
   * @default 'center'
   */
  getAlignmentBaseline?: arrow.Vector<arrow.Utf8> | 'top' | 'center' | 'bottom';
  /**
   * Label offset from the anchor position, [x, y] in pixels
   * @default [0, 0]
   */
  getPixelOffset?: arrow.Vector<arrow.FixedSizeList<arrow.Int>> | [number, number];

  /**
   * If `true`, validate the arrays provided (e.g. chunk lengths)
   * @default true
   */
  _validate?: boolean;
};

// Remove data and getPosition from the upstream default props
const {
  data: _data,
  getPosition: _getPosition,
  getText: _getText,
  getTextAnchor: _getTextAnchor,
  getAlignmentBaseline: _getAlignmentBaseline,
  getPixelOffset: _getPixelOffset,
  ..._defaultProps
} = TextLayer.defaultProps;

// Default props added by us
const ourDefaultProps: Pick<
  GeoArrowTextLayerProps,
  'getTextAnchor' | 'getAlignmentBaseline' | 'getPixelOffset' | '_validate'
> = {
  getTextAnchor: 'middle',
  getAlignmentBaseline: 'center',
  getPixelOffset: [0, 0],
  _validate: true
};

// @ts-expect-error Type 'Uint8Array' is not assignable to type 'RGBAColor'
const defaultProps: DefaultProps<GeoArrowTextLayerProps> = {
  ..._defaultProps,
  ...ourDefaultProps
};

export class GeoArrowTextLayer<ExtraProps extends object = object> extends CompositeLayer<
  GeoArrowTextLayerProps & ExtraProps
> {
  static defaultProps = defaultProps;
  static layerName = 'GeoArrowTextLayer';

  getPickingInfo(
    params: GetPickingInfoParams & {
      sourceLayer: {props: GeoArrowExtraPickingProps};
    }
  ): GeoArrowPickingInfo {
      throw new Error("STUB");
  }

  renderLayers(): Layer<object> | LayersList | null {
      throw new Error("STUB");
  }

  _renderLayersPoint(geometryColumn: ga.vector.PointVector): Layer<object> | LayersList | null {
      throw new Error("STUB");
  }
}
