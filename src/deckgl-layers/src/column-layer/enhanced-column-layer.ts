// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {ColumnLayer, ColumnLayerProps} from '@deck.gl/layers';
import {UNIT} from '@deck.gl/core';

import {editShader} from '../';

function addInstanceCoverage(vs: string) {
    throw new Error("STUB");
}

type EnhancedColumnLayerProps = ColumnLayerProps<any> & {
  strokeOpacity: number;
};

class EnhancedColumnLayer extends ColumnLayer<any, EnhancedColumnLayerProps> {
  getShaders() {
      throw new Error("STUB");
  }

  initializeState() {
      throw new Error("STUB");
  }

  draw({uniforms: _uniforms}) {
      throw new Error("STUB");
  }
}

EnhancedColumnLayer.layerName = 'EnhancedColumnLayer';

export default EnhancedColumnLayer;
