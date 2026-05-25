// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

const rasterMeshUniformBlock = `\
uniform rasterMeshUniforms {
  float meshOpacity;
  float meshFlatShading;
} rasterMesh;
`;

export const rasterMeshUniforms = {
  name: 'rasterMesh',
  vs: rasterMeshUniformBlock,
  fs: rasterMeshUniformBlock,
  uniformTypes: {
    meshOpacity: 'f32',
    meshFlatShading: 'f32'
  }
};

/**
 * Build the vertex shader for the raster mesh layer.
 */
export function buildRasterMeshVertexShader(): string {
    throw new Error("STUB");
}

/**
 * Build the fragment shader for the raster mesh layer.
 * Uses DECKGL_CREATE_COLOR and DECKGL_MUTATE_COLOR hooks registered with
 * the ShaderAssembler. Module inject code is assembled by luma.gl.
 */
export function buildRasterMeshFragmentShader(): string {
    throw new Error("STUB");
}
