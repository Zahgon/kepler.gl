// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {CompositeLayer, CompositeLayerProps, Layer, Position} from '@deck.gl/core';

import {RGBColor, RGBAColor} from '@kepler.gl/types';
import ScatterplotIconLayer from './scatterplot-icon-layer';

// default icon geometry is a square
const DEFAULT_ICON_GEOMETRY = [1, 1, 0, 1, -1, 0, -1, -1, 0, -1, -1, 0, -1, 1, 0, 1, 1, 0];

interface SvgIconData {
  id: string;
  data: unknown[];
  geometry: number[];
}

const defaultProps = {
  getIconGeometry: () => { throw new Error("STUB"); },
  getIcon: (d: {icon: string}) => { throw new Error("STUB"); }
};

export interface SvgIconLayerProps extends CompositeLayerProps {
  getIconGeometry: (i: string) => number[];
  getIcon: (d: {icon: string}) => string;
  getPosition: (d: any) => Position;
  getRadius: ((d: any) => number) | number;
  getFillColor: RGBColor | RGBAColor;
}

export default class SvgIconLayer extends CompositeLayer<SvgIconLayerProps> {
  // Must be defined
  initializeState() {
      throw new Error("STUB");
  }

  updateState({changeFlags}) {
      throw new Error("STUB");
  }

  _extractSublayers() {
      throw new Error("STUB");
  }

  _updateAutoHighlight(info) {
      throw new Error("STUB");
  }

  renderLayers(): Layer[] | null {
      throw new Error("STUB");
  }
}

SvgIconLayer.layerName = 'SvgIconLayer';
SvgIconLayer.defaultProps = defaultProps;
