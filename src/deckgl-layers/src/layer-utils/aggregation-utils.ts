// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import type {AggregatedBin, ColorMap} from '@kepler.gl/types';

/**
 * Build a Record<index, AggregatedBin> from the raw Float32Array of per-bin
 * aggregated values returned by deck.gl 9's CPUAggregator/WebGLAggregator.
 * The resulting map is compatible with the format kepler.gl expects for
 * histogram rendering and color-scale selector.
 */
export function buildAggregatedBinMap(
  binValues: ArrayLike<number>,
  binCount: number,
  aggregator?: any
): Record<number, AggregatedBin> {
    throw new Error("STUB");
}

/**
 * Classify raw per-bin aggregated values into break indices according to
 * a custom colorMap, and patch the deck.gl internal `state.colors` so the
 * GPU shader renders the correct color for each bin.
 *
 * Custom breaks define thresholds [t0, t1, …, t_{N-2}] for N colors:
 *   color 0: value < t0
 *   color i: t_{i-1} <= value < t_i
 *   color N-1: value >= t_{N-2}
 *
 * We replace the values in `state.colors.attribute` / `state.colors.input`
 * with integer break indices [0 … N-1].  Combined with `colorScaleType: 'quantize'`
 * and `colorDomain: [0, N-1]`, the shader's linear interpolation maps each index
 * to the correct color texture pixel.
 *
 * `rawValues` must be the original aggregated values (not previously classified).
 */
export function classifyBinsByCustomBreaks(
  stateColors: any,
  binCount: number,
  colorMap: ColorMap,
  rawValues: Float32Array
): void {
    throw new Error("STUB");
}

// ---------------------------------------------------------------------------
// Shared _onAggregationUpdate / renderLayers logic for ScaleEnhanced* layers
// ---------------------------------------------------------------------------
//
// deck.gl 9's _onAggregationUpdate is private and its onSetColorDomain
// callback only provides [min, max].  That is sufficient for quantize/linear
// scales but d3.scaleQuantile needs the *full sorted array* of bin values to
// compute correct break points — without it the legend labels are wrong
// (see https://github.com/keplergl/kepler.gl/issues/3381).
//
// deck.gl does not expose a public hook for post-aggregation data, and props
// are Object.freeze()'d so we cannot suppress the parent's callback.  Instead
// we let the parent fire its [min, max] call, then immediately fire a second
// enriched call with per-bin values (aggregatedBins) and, for quantile scale,
// the full sorted domain.  The second call overwrites the first downstream in
// _onLayerSetDomain.
//
// This can be removed once deck.gl exposes a richer post-aggregation callback
// or makes _onAggregationUpdate / AttributeWithScale part of the public API.

/**
 * Enriched _onAggregationUpdate implementation shared by ScaleEnhancedHexagonLayer
 * and ScaleEnhancedGridLayer.
 *
 * @param layer       The enhanced layer instance (`this`)
 * @param ParentClass The deck.gl parent class (HexagonLayer or GridLayer)
 * @param channel     The aggregation channel index passed by deck.gl
 */
export function enrichedAggregationUpdate(layer: any, ParentClass: any, channel: number): void {
    throw new Error("STUB");
}

/**
 * Shared renderLayers() wrapper that re-classifies bins when custom colorMap
 * changes between renders without triggering a full re-aggregation.
 *
 * @param layer       The enhanced layer instance (`this`)
 * @param ParentClass The deck.gl parent class (HexagonLayer or GridLayer)
 * @returns The sublayers returned by the parent's renderLayers()
 */
export function enrichedRenderLayers(layer: any, ParentClass: any): any {
    throw new Error("STUB");
}
