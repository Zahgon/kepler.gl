// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

// deck.gl-community
// SPDX-License-Identifier: MIT
// Copyright (c) vis.gl contributors

import {isArrowVector} from '@kepler.gl/utils';
import * as arrow from 'apache-arrow';
import {assert} from './utils';

export function validateAccessors(props: Record<string, any>, table: arrow.Table): void {
    throw new Error("STUB");
}

/**
 * Provide validation for accessors provided
 *
 * - Assert that all vectors have the same number of chunks as the main table
 * - Assert that all chunks in each vector have the same number of rows as the
 *   relevant batch in the main table.
 *
 */
export function validateVectorAccessors(table: arrow.Table, vectorAccessors: arrow.Vector[]) {
    throw new Error("STUB");
}

export function validateColorVector(vector: arrow.Vector) {
    throw new Error("STUB");
}
