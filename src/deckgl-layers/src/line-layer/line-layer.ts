// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {LineLayer, LineLayerProps} from '@deck.gl/layers';
import type {Color, AttributeManager} from '@deck.gl/core';
import {editShader} from '../';

type RGBAColor = Color;

const elevationScaleUniforms = {
  name: 'elevationScale',
  vs: `uniform elevationScaleUniforms {
  float elevationScale;
} elevationScaleProps;
`,
  uniformTypes: {
    elevationScale: 'f32'
  }
};

const defaultProps = {
  ...LineLayer.defaultProps,
  getTargetColor: x => { throw new Error("STUB"); }
};

function addInstanceColorShader(vs) {
    throw new Error("STUB");
}

function addElevationScale(vs) {
    throw new Error("STUB");
}

export default class EnhancedLineLayer extends LineLayer<
  any,
  LineLayerProps<any> & {elevationScale: number; getTargetColor: RGBAColor}
> {
  getShaders() {
      throw new Error("STUB");
  }

  draw(opts) {
      throw new Error("STUB");
  }

  initializeState() {
      throw new Error("STUB");
  }
}

EnhancedLineLayer.layerName = 'EnhancedLineLayer';
EnhancedLineLayer.defaultProps = defaultProps;
