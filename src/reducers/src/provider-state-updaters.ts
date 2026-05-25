// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Task, {withTask} from 'react-palm/tasks';
import Console from 'global/console';
import {getApplicationConfig, getError, isPlainObject} from '@kepler.gl/utils';
import {generateHashId, toArray} from '@kepler.gl/common-utils';
import {
  EXPORT_FILE_TO_CLOUD_TASK,
  ACTION_TASK,
  DELAY_TASK,
  LOAD_CLOUD_MAP_TASK
} from '@kepler.gl/tasks';
import {
  exportFileSuccess,
  exportFileError,
  postSaveLoadSuccess,
  loadCloudMapSuccess,
  loadCloudMapSuccess2,
  loadCloudMapError,
  resetProviderStatus,
  removeNotification,
  toggleModal,
  addNotification,
  addDataToMap,
  ProviderActions
} from '@kepler.gl/actions';
import {
  DEFAULT_NOTIFICATION_TYPES,
  DEFAULT_NOTIFICATION_TOPICS,
  DATASET_FORMATS,
  OVERWRITE_MAP_ID
} from '@kepler.gl/constants';
import {AddDataToMapPayload, ExportFileToCloudPayload} from '@kepler.gl/types';

import {FILE_CONFLICT_MSG, MapListItem} from '@kepler.gl/cloud-providers';
import {DATASET_HANDLERS} from '@kepler.gl/processors';
import {KeplerTable} from '@kepler.gl/table';

type ActionPayload<P> = {
  type?: string;
  payload: P;
};

export type ProviderState = {
  isProviderLoading: boolean;
  isCloudMapLoading: boolean;
  providerError: any;
  currentProvider: string | null;
  successInfo: any;
  mapSaved: null | string;
  savedMapId: null | string;
  initialState?: any;
  visualizations: MapListItem[];
};

export const INITIAL_PROVIDER_STATE: ProviderState = {
  isProviderLoading: false,
  isCloudMapLoading: false,
  providerError: null,
  currentProvider: null,
  successInfo: {},
  mapSaved: null,
  savedMapId: null,
  visualizations: []
};

function createActionTask(action, payload) {
  if (typeof action === 'function') {
    return ACTION_TASK().map(() => { throw new Error("STUB"); });
  }

  return null;
}

function _validateProvider(provider, method) {
  if (!provider) {
    Console.error(`provider is not defined`);
    return false;
  }

  if (typeof provider[method] !== 'function') {
    Console.error(`${method} is not a function of Cloud provider: ${provider.name}`);
    return false;
  }

  return true;
}

function createGlobalNotificationTasks({
  type,
  message,
  delayClose = true
}: {
  type?: string;
  message: string;
  delayClose?: boolean;
}) {
  const id = generateHashId();
  const successNote = {
    id,
    type: DEFAULT_NOTIFICATION_TYPES[type || ''] || DEFAULT_NOTIFICATION_TYPES.success,
    topic: DEFAULT_NOTIFICATION_TOPICS.global,
    message
  };
  const task = ACTION_TASK().map(() => { throw new Error("STUB"); });
  return delayClose ? [task, DELAY_TASK(3000).map(() => { throw new Error("STUB"); })] : [task];
}

/**
 * This method will export the current kepler config file to the chosen cloud proder
 * add returns a share URL
 *
 */
export const exportFileToCloudUpdater = (
  state: ProviderState,
  action: ActionPayload<ExportFileToCloudPayload>
): ProviderState => {
    throw new Error("STUB");
};

export const exportFileSuccessUpdater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.ExportFileSuccessPayload>
): ProviderState => {
    throw new Error("STUB");
};

/**
 * Close modal on success and display notification
 */
export const postSaveLoadSuccessUpdater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.PostSaveLoadSuccessPayload>
): ProviderState => {
    throw new Error("STUB");
};

export const exportFileErrorUpdater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.ExportFileErrorPayload>
): ProviderState => {
  const {error, provider, onError} = action.payload;

  const newState = {
    ...state,
    isProviderLoading: false
  };

  if (isFileConflict(error)) {
    newState.mapSaved = provider.name;
    return withTask(newState, [ACTION_TASK().map(() => { throw new Error("STUB"); })]);
  }

  newState.providerError = getError(error);
  const task = createActionTask(onError, {error, provider});

  return task ? withTask(newState, task) : newState;
};

export const loadCloudMapUpdater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.LoadCloudMapPayload>
): ProviderState => {
    throw new Error("STUB");
};

function isFileConflict(error) {
  return error && error.message === FILE_CONFLICT_MSG;
}

function checkLoadMapResponseError(response) {
  if (!response || !isPlainObject(response)) {
    return new Error('Load map response is empty');
  }
  if (!isPlainObject(response.map)) {
    return new Error(`Load map response should be an object property "map"`);
  }
  if (!response.map.datasets || !response.map.config) {
    return new Error(`Load map response.map should be an object with property datasets or config`);
  }

  return null;
}

function getDatasetHandler(format) {
    throw new Error("STUB");
}

/**
 * A task to handle async processorMethod
 * @param param0
 * @returns
 */
async function parseLoadMapResponseTask({
  response,
  loadParams,
  provider
}: {
  response: ProviderActions.LoadCloudMapSuccessPayload['response'];
  loadParams: ProviderActions.LoadCloudMapSuccessPayload['loadParams'];
  provider: ProviderActions.LoadCloudMapSuccessPayload['provider'];
}) {
    throw new Error("STUB");
}

const PARSE_LOAD_MAP_RESPONSE_TASK = Task.fromPromise(
  parseLoadMapResponseTask,
  'PARSE_LOAD_MAP_RESPONSE_TASK'
);

/**
 * Used to load resources stored in a private storage.
 */
export const loadCloudMapSuccessUpdater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.LoadCloudMapSuccessPayload>
): ProviderState => {
    throw new Error("STUB");
};

export const loadCloudMapSuccess2Updater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.LoadCloudMapSuccess2Payload>
): ProviderState => {
    throw new Error("STUB");
};

export const loadCloudMapErrorUpdater = (
  state: ProviderState,
  action: ActionPayload<ProviderActions.LoadCloudMapErrorPayload>
): ProviderState => {
    throw new Error("STUB");
};

export const resetProviderStatusUpdater = (state: ProviderState): ProviderState => { throw new Error("STUB"); };
