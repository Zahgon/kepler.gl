// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Task, {taskCreator} from 'react-palm/tasks';
import {readFileInBatches, processFileData} from '@kepler.gl/processors';

export const LOAD_FILE_TASK = Task.fromPromise(
  ({file, fileCache, loaders, loadOptions}) =>
    { throw new Error("STUB"); },
  'LOAD_FILE_TASK'
);

export const PROCESS_FILE_DATA = Task.fromPromise(processFileData, 'PROCESS_FILE_CONTENT');

export const LOAD_MAP_STYLE_TASK = taskCreator(
  ({url, id}, success, error) =>
    { throw new Error("STUB"); },

  'LOAD_MAP_STYLE_TASK'
);

/**
 * task to upload file to cloud provider
 */
export const EXPORT_FILE_TO_CLOUD_TASK = Task.fromPromise(
  ({provider, payload}) => { throw new Error("STUB"); },

  'EXPORT_FILE_TO_CLOUD_TASK'
);

export const LOAD_CLOUD_MAP_TASK = Task.fromPromise(
  ({provider, payload}) => { throw new Error("STUB"); },

  'LOAD_CLOUD_MAP_TASK'
);

/**
 *  task to dispatch a function as a task
 */
export const ACTION_TASK = Task.fromCallback(
  (_, cb) => { throw new Error("STUB"); },

  'ACTION_TASK'
);

export const DELAY_TASK = Task.fromCallback(
  (delay, cb) => { throw new Error("STUB"); },

  'DELAY_TASK'
);

export const UNWRAP_TASK = Task.fromPromise(
  promise => { throw new Error("STUB"); },

  'UNWRAP'
);
