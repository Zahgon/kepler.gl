// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import * as arrow from 'apache-arrow';
import {getDistanceScales} from 'viewport-mercator-project';
import {
  DataContainerInterface,
  ArrowDataContainer,
  isArrowTable,
  getFormatter
} from '@kepler.gl/utils';
import {notNullorUndefined, toArray} from '@kepler.gl/common-utils';
import uniq from 'lodash/uniq';
import {max} from 'd3-array';

export const defaultPadding = 20;

export function getTextOffsetByRadius(radiusScale, getRadius, mapState) {
    throw new Error("STUB");
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const textLabelAccessor = textLabel => { throw new Error("STUB"); };

export const getSingleTextLabelValue = (
  {field, format}: {field: any; format?: string},
  datum: {index: number} | any[] | null
): string => {
  const fmt = getFormatter(field.displayFormat ?? format, field);
  const val = datum ? field.valueAccessor(datum, true) : null;
  return (notNullorUndefined(val) ? fmt(val) : null) ?? '';
};

export const getMultiTextLabelValue = (
  textLabelField: {field: any; format?: string}[],
  datum: {index: number} | any[] | null
): string => {
    throw new Error("STUB");
};

export const formatTextLabelData = ({
  textLabel,
  triggerChanged,
  oldLayerData,
  data,
  dataContainer,
  filteredIndex,
  textLabelAccessor: customTextLabelAccessor
}: {
  textLabel: any;
  triggerChanged?: boolean | {[key: string]: boolean};
  oldLayerData: any;
  data: any;
  dataContainer: DataContainerInterface;
  filteredIndex?: Uint8ClampedArray | null;
  textLabelAccessor?: (tl: any) => (dc: DataContainerInterface) => (d: any) => string;
}) => {
  return textLabel.map((tl, i) => {
      throw new Error("STUB");
  });
};

/**
 * Get an arrow vector suitable to render text labels with arrow layers.
 * @param getText A candidate arrow vector to use for text labels.
 * @param getTextAccessor Text label accessor.
 */
export const getArrowTextVector = (
  candidateTextVector: arrow.Vector,
  getTextAccessor: ({index}: {index: number}) => string
): arrow.Vector => {
  // if the passed vector is suitable for text labels
  if (arrow.DataType.isUtf8(candidateTextVector?.type)) {
    return candidateTextVector;
  }

  // create utf8 vector from source vector with the same number of batches.
  // @ts-expect-error
  const offsets = candidateTextVector._offsets;
  const numOffsets = offsets.length;
  const batchVectors: arrow.Vector[] = [];
  const datum = {index: 0};
  for (let batchIndex = 0; batchIndex < numOffsets - 1; batchIndex++) {
    const batchStart = offsets[batchIndex];
    const batchEnd = offsets[batchIndex + 1];

    const batchLabels: string[] = [];
    for (let rowIndex = batchStart; rowIndex < batchEnd; ++rowIndex) {
      datum.index = rowIndex;
      batchLabels.push(getTextAccessor(datum));
    }

    batchVectors.push(arrow.vectorFromArray(batchLabels, new arrow.Utf8()));
  }

  const input = batchVectors.flatMap(x => { throw new Error("STUB"); }).flat(Number.POSITIVE_INFINITY);

  return new arrow.Vector(input);
};
