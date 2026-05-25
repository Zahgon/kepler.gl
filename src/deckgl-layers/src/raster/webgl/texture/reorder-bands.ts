// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {ShaderModule, GetUniformsOutput} from '../types';

/**
 * Reorder image bands on GPU
 * Uses a permutation matrix to reorder a vec4
 */

const fs = `\
uniform reorder_bandsUniforms {
  mat4 ordering;
} reorder_bands;

vec4 reorder_image(vec4 image, mat4 ordering) {
  return image.rgba * ordering;
}
`;

function getUniforms(opts: {ordering?: number[]} = {}): GetUniformsOutput {
    throw new Error("STUB");
}

/**
 * Construct permutation matrix from vector
 *
 * @param vector  Vector describing how to reorder bands
 *
 * @return a mat4 permutation matrix representing how to reorder bands
 */
export function constructPermutationMatrix(vector: number[]): number[] {
    throw new Error("STUB");
}

export const reorderBands: ShaderModule = {
  name: 'reorder_bands',
  fs,
  uniformTypes: {
    ordering: 'mat4x4<f32>'
  },
  getUniforms,
  inject: {
    'fs:DECKGL_MUTATE_COLOR': `
    image = reorder_image(image, reorder_bands.ordering);
    `
  }
};
