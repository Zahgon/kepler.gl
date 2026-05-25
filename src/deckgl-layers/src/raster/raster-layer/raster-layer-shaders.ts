// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {ShaderAssembler} from '@luma.gl/shadertools';
import type {ShaderModule as LumaShaderModule} from '../webgl/types';
import {UNIFORM_NAME_MAP} from '../raster-processing-uniforms';

/**
 * UBO-based shader module for raster layer uniforms.
 * Replaces the old standalone `uniform float desaturate` etc.
 */
const rasterUniformBlock = `\
uniform rasterUniforms {
  vec4 bounds;
  float coordinateConversion;
  float desaturate;
  float opacity;
  vec3 tintColor;
  vec4 transparentColor;
} raster;
`;

export const rasterUniforms = {
  name: 'raster',
  vs: rasterUniformBlock,
  fs: rasterUniformBlock,
  uniformTypes: {
    bounds: 'vec4<f32>',
    coordinateConversion: 'f32',
    desaturate: 'f32',
    opacity: 'f32',
    tintColor: 'vec3<f32>',
    transparentColor: 'vec4<f32>'
  }
};

/**
 * Register custom DECKGL_CREATE_COLOR and DECKGL_MUTATE_COLOR shader hooks
 * with the default ShaderAssembler. These hooks are used by the raster layer's
 * custom shader modules (rgbaImage, combineBands, colormap, etc.).
 *
 * In luma.gl 8.x these were registered via ProgramManager; in luma.gl 9.x
 * we register them with the ShaderAssembler singleton.
 *
 * NOTE: We must check the assembler's hook list every time rather than using
 * a module-level boolean guard, because deck.gl's getShaderAssembler() clears
 * _hookFunctions when a new Deck instance is created (e.g. during image export).
 */
export function ensureRasterHooksRegistered(): void {
    throw new Error("STUB");
}

/**
 * Convert kepler.gl's custom raster shader modules into luma.gl 9 compatible
 * format. Ensures fs2 (WebGL2) shaders are used and texture2D -> texture.
 */
interface LumaModuleOutput {
  name: string;
  fs: string;
  vs?: string;
  defines?: Record<string, string>;
  getUniforms?: (opts: object) => Record<string, unknown> | null;
  uniforms?: Record<string, unknown>;
  uniformTypes?: Record<string, string>;
  inject?: Record<string, string>;
  dependencies?: unknown[];
  deprecations?: unknown[];
}

export function prepareLumaModules(modules: LumaShaderModule[]): LumaModuleOutput[] {
    throw new Error("STUB");
}

/**
 * Build the vertex shader for the raster layer.
 * References raster.coordinateConversion from the UBO.
 */
export function buildRasterVertexShader(): string {
    throw new Error("STUB");
}

/**
 * Build the fragment shader for the raster layer.
 * Uses DECKGL_CREATE_COLOR and DECKGL_MUTATE_COLOR hooks which are now
 * registered with the ShaderAssembler and populated by module injections.
 */
export function buildRasterFragmentShader(): string {
    throw new Error("STUB");
}
