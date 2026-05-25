// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {UpdateParameters} from '@deck.gl/core';
import {SimpleMeshLayer, SimpleMeshLayerProps} from '@deck.gl/mesh-layers';
import {Geometry} from '@luma.gl/engine';
import {Model} from '@luma.gl/engine';

import {
  buildRasterMeshFragmentShader,
  buildRasterMeshVertexShader,
  rasterMeshUniforms
} from './raster-mesh-layer-shaders';
import {
  ensureRasterHooksRegistered,
  prepareLumaModules
} from '../raster-layer/raster-layer-shaders';
import {loadImages} from '../images';
import type {RasterLayerAddedProps, ImageState} from '../types';
import {modulesEqual, applyModuleUniforms} from '../util';
import {patchPipelineValidation} from '../pipeline-validation-patch';
import {rasterProcessingUniforms} from '../raster-processing-uniforms';
import {TOPOLOGY} from '@kepler.gl/constants';

type Mesh = SimpleMeshLayerProps['mesh'];

interface MeshData {
  attributes?: Record<string, unknown>;
  positions?: unknown;
  POSITION?: unknown;
  NORMAL?: unknown;
  normals?: unknown;
  [key: string]: unknown;
}

function validateGeometryAttributes(attributes: Record<string, unknown>) {
  if (!(attributes.positions || attributes.POSITION)) {
    throw new Error(
      'RasterMeshLayer requires "positions" or "POSITION" attribute in mesh property.'
    );
  }
}

/*
 * Convert mesh data into geometry
 * @returns geometry
 */
function getGeometry(data: MeshData | Geometry): Geometry {
  if ('attributes' in data && data.attributes) {
    validateGeometryAttributes(data.attributes);
    if (data instanceof Geometry) {
      return data;
    }
    return new Geometry(data as ConstructorParameters<typeof Geometry>[0]);
  } else if ('positions' in data || 'POSITION' in data) {
    validateGeometryAttributes(data as Record<string, unknown>);
    return new Geometry({
      attributes: data as Record<string, unknown>
    } as ConstructorParameters<typeof Geometry>[0]);
  }
  throw Error('Invalid mesh');
}

const defaultProps = {
  ...SimpleMeshLayer.defaultProps,
  modules: {type: 'array', value: [], compare: true},
  images: {type: 'object', value: {}, compare: true},
  moduleProps: {type: 'object', value: {}, compare: true},
  onRedrawNeeded: {type: 'function', value: null, compare: false}
};

export default class RasterMeshLayer extends SimpleMeshLayer<any, RasterLayerAddedProps> {
  declare state: SimpleMeshLayer<RasterLayerAddedProps>['state'] & {
    images: ImageState;
  };

  _redrawScheduled = false;

  initializeState(): void {
      throw new Error("STUB");
  }

  getShaders(): any {
      throw new Error("STUB");
  }

  // eslint-disable-next-line complexity
  updateState(params: UpdateParameters<SimpleMeshLayer<any, RasterLayerAddedProps>>): void {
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

  draw(_opts: Record<string, unknown>): void {
      throw new Error("STUB");
  }

  _scheduleRedraw(): void {
      throw new Error("STUB");
  }

  finalizeState(): void {
      throw new Error("STUB");
  }

  protected getModel(mesh: Mesh): Model {
      throw new Error("STUB");
  }
}

RasterMeshLayer.layerName = 'RasterMeshLayer';
RasterMeshLayer.defaultProps = defaultProps;
