// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {UpdateParameters} from '@deck.gl/core';
import {BitmapLayer} from '@deck.gl/layers';

import {
  buildRasterFragmentShader,
  buildRasterVertexShader,
  rasterUniforms,
  ensureRasterHooksRegistered,
  prepareLumaModules
} from './raster-layer-shaders';
import {loadImages} from '../images';
import type {RasterLayerAddedProps, ImageState} from '../types';
import {modulesEqual, applyModuleUniforms} from '../util';
import {patchPipelineValidation} from '../pipeline-validation-patch';
import {rasterProcessingUniforms} from '../raster-processing-uniforms';

const defaultProps = {
  ...BitmapLayer.defaultProps,
  modules: {type: 'array', value: [], compare: true},
  images: {type: 'object', value: {}, compare: true},
  moduleProps: {type: 'object', value: {}, compare: true},
  onRedrawNeeded: {type: 'function', value: null, compare: false}
};

export default class RasterLayer extends BitmapLayer<RasterLayerAddedProps> {
  declare state: BitmapLayer<RasterLayerAddedProps>['state'] & {
    images: ImageState;
  };

  _redrawScheduled = false;

  initializeState(): void {
      throw new Error("STUB");
  }

  draw(_opts: {shaderModuleProps: Record<string, unknown>}): void {
      throw new Error("STUB");
  }

  _scheduleRedraw(): void {
      throw new Error("STUB");
  }

  getShaders(): any {
      throw new Error("STUB");
  }

  // eslint-disable-next-line complexity
  updateState(params: UpdateParameters<BitmapLayer<RasterLayerAddedProps>>): void {
      throw new Error("STUB");
  }

  updateImages({
    props,
    oldProps
  }: {
    props: RasterLayerAddedProps;
    oldProps: RasterLayerAddedProps;
  }): void {
      throw new Error("STUB");
  }

  finalizeState(): void {
      throw new Error("STUB");
  }
}

RasterLayer.defaultProps = defaultProps;
RasterLayer.layerName = 'RasterLayer';
