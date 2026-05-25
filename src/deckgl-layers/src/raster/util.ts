// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {ShaderModule} from './webgl/types';
import {UNIFORM_NAME_MAP} from './raster-processing-uniforms';

/**
 * Test if two lists of modules are equal
 *
 * @param modules     Modules list
 * @param oldModules  Modules list
 *
 * @return true if both lists are equal
 */
export function modulesEqual(modules: ShaderModule[], oldModules: ShaderModule[]): boolean {
    throw new Error("STUB");
}

function isUniformValue(value: unknown): boolean {
    throw new Error("STUB");
}

/**
 * Apply module uniforms/bindings to shaderInputs, calling each module's
 * getUniforms exactly once and writing the result directly — avoiding the
 * double-getUniforms bug where shaderInputs.setProps() would re-invoke
 * getUniforms on already-transformed values.
 *
 * For modules whose uniforms have been consolidated into the shared
 * rasterProcessing UBO, the uniform values are remapped (prefixed) and
 * written to the rasterProcessing slot instead of the individual module slot.
 */
export function applyModuleUniforms(
  shaderInputs: {
    moduleUniforms: Record<string, Record<string, unknown>>;
    moduleBindings: Record<string, Record<string, unknown>>;
    setProps?: (props: any) => void;
  },
  modules: ShaderModule[],
  allModuleProps: Record<string, unknown>
): void {
    throw new Error("STUB");
}
