// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/**
 * Patch luma.gl 9's pipeline validation to tolerate mixed-sampler-type
 * validation errors in _getLinkStatus().
 *
 * WebGL2's validateProgram checks that sampler uniforms of different types
 * (sampler2D, usampler2D, isampler2D) are not assigned to the same texture
 * unit. Programs that mix sampler types (e.g. raster band data as usampler2D +
 * shadow maps as sampler2D) may fail validation even though they linked
 * successfully and work correctly once texture units are assigned at draw time.
 *
 * In luma.gl ≥9.3 the _getLinkStatus method moved from WEBGLRenderPipeline to
 * WEBGLSharedRenderPipeline and now calls _initializeSamplerUniforms() before
 * validateProgram, which fixes most false positives. However, some WebGL
 * drivers still report errors even with unique units, so we keep suppressing
 * the known false-positive about mixed sampler types. We patch _getLinkStatus
 * on whichever pipeline class owns it.
 */

// @ts-ignore resolution depends on moduleResolution setting
import {WEBGLRenderPipeline, WebGLDevice} from '@luma.gl/webgl';

const MIXED_SAMPLER_RE = /different type[s]? use the same sampler location/i;

let _patched = false;

function createPatchedLinkStatus(_original: (...args: unknown[]) => unknown) {
    throw new Error("STUB");
}

export function patchPipelineValidation(): void {
    throw new Error("STUB");
}
