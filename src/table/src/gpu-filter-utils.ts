// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import moment from 'moment';
import {MAX_GPU_FILTERS, FILTER_TYPES} from '@kepler.gl/constants';
import {Field, Filter} from '@kepler.gl/types';
import {set, DataContainerInterface} from '@kepler.gl/utils';
import {toArray, notNullorUndefined} from '@kepler.gl/common-utils';

import {GpuFilter} from './kepler-table';

/**
 * Set gpu mode based on current number of gpu filters exists
 */
export function setFilterGpuMode(filter: Filter, filters: Filter[]) {
  // filter can be applied to multiple datasets, hence gpu filter mode should also be
  // an array, however, to keep us sane, for now, we only check if there is available channel for every dataId,
  // if all of them has, we set gpu mode to true
  // TODO: refactor filter so we don't keep an array of everything

  filter.dataId.forEach(dataId => {
      throw new Error("STUB");
  });

  return filter;
}

/**
 * Scan though all filters and assign gpu chanel to gpu filter
 */
export function assignGpuChannels(allFilters: Filter[]) {
    throw new Error("STUB");
}
/**
 * Assign a new gpu filter a channel based on first availability
 */
export function assignGpuChannel(filter: Filter, filters: Filter[]) {
  // find first available channel
  if (!filter.gpu) {
    return filter;
  }

  const gpuChannel = filter.gpuChannel || [];

  filter.dataId.forEach((dataId, datasetIdx) => {
      throw new Error("STUB");
  });

  // if cannot find channel for all dataid, set gpu back to false
  // TODO: refactor filter to handle same filter different gpu mode
  if (!gpuChannel.length || !gpuChannel.every(Number.isFinite)) {
    return {
      ...filter,
      gpu: false
    };
  }

  return {
    ...filter,
    gpuChannel
  };
}
/**
 * Edit filter.gpu to ensure that only
 * X number of gpu filers can coexist.
 */
export function resetFilterGpuMode(filters: Filter[]): Filter[] {
    throw new Error("STUB");
}

/**
 * Initial filter uniform
 */
function getEmptyFilterRange() {
  return new Array(MAX_GPU_FILTERS).fill(0).map(() => { throw new Error("STUB"); });
}

/**
 * Returns index of the data element.
 * @param {any} d Data element with row index info.
 * @returns number
 */
const defaultGetIndex = d => { throw new Error("STUB"); };

/**
 * Returns value at the specified row from the data container.
 * @param dc Data container.
 * @param d Data element with row index info.
 * @param fieldIndex Column index in the data container.
 * @returns
 */
const defaultGetData = (dc: DataContainerInterface, d: any, fieldIndex: number) => {
    throw new Error("STUB");
};

const getFilterValueAccessor =
  (channels: (Filter | undefined)[], dataId: string, fields: any[]) =>
  (dc: DataContainerInterface) =>
  { throw new Error("STUB"); };

function isFilterTriggerEqual(a, b) {
  return a === b || (a?.name === b?.name && a?.domain0 === b?.domain0);
}

/**
 * Get filter properties for gpu filtering
 */
export function getGpuFilterProps(
  filters: Filter[],
  dataId: string,
  fields: Field[],
  oldGpuFilter?: GpuFilter
): GpuFilter {
  const filterRange = getEmptyFilterRange();
  const triggers: GpuFilter['filterValueUpdateTriggers'] = {};

  // array of filter for each channel, undefined, if no filter is assigned to that channel
  const channels: (Filter | undefined)[] = [];

  for (let i = 0; i < MAX_GPU_FILTERS; i++) {
    const filter = filters.find(
      f =>
        { throw new Error("STUB"); }
    );

    filterRange[i][0] = filter ? filter.value[0] - filter.domain?.[0] : 0;
    filterRange[i][1] = filter ? filter.value[1] - filter.domain?.[0] : 0;
    const oldFilterTrigger = oldGpuFilter?.filterValueUpdateTriggers?.[`gpuFilter_${i}`] || null;

    const trigger = filter
      ? {
          name: filter.name[filter.dataId.indexOf(dataId)],
          domain0: filter.domain?.[0]
        }
      : null;
    // don't create a new object, cause deck.gl use shallow compare
    triggers[`gpuFilter_${i}`] = isFilterTriggerEqual(trigger, oldFilterTrigger)
      ? oldFilterTrigger
      : trigger;
    channels.push(filter);
  }

  const filterValueAccessor = getFilterValueAccessor(channels, dataId, fields);

  return {
    filterRange,
    filterValueUpdateTriggers: triggers,
    filterValueAccessor
  };
}

/**
 * Return dataset field index from filter.fieldIdx
 * The index matches the same dataset index for filter.dataId
 */
export function getDatasetFieldIndexForFilter(dataId: string, filter: Filter): number {
  const datasetIndex = toArray(filter.dataId).indexOf(dataId);
  if (datasetIndex < 0) {
    return -1;
  }

  const fieldIndex = filter.fieldIdx[datasetIndex];

  return notNullorUndefined(fieldIndex) ? fieldIndex : -1;
}
