// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component} from 'react';
import {css} from 'styled-components';
import get from 'lodash/get';
import document from 'global/document';

import {ALL_FIELD_TYPES} from '@kepler.gl/constants';
import {
  exportData,
  getFileFormatNames,
  getFileExtensions,
  MapStyle,
  ProviderState
} from '@kepler.gl/reducers';
import {exportHtml, exportMap, exportJson, exportImage} from '@kepler.gl/utils';

import ModalDialogFactory from './modals/modal-dialog';

// modals
import DeleteDatasetModalFactory from './modals/delete-data-modal';
import OverWriteMapModalFactory from './modals/overwrite-map-modal';
import DataTableModalFactory from './modals/data-table-modal';
import LoadDataModalFactory from './modals/load-data-modal';
import ExportImageModalFactory from './modals/export-image-modal';
import ExportDataModalFactory from './modals/export-data-modal';
import ExportMapModalFactory from './modals/export-map-modal/export-map-modal';
import ExportVideoModalFactory from './modals/export-video-modal';
import AddMapStyleModalFactory from './modals/add-map-style-modal';
import SaveMapModalFactory from './modals/save-map-modal';
import ShareMapModalFactory from './modals/share-map-modal';

// Breakpoints
import {media} from '@kepler.gl/styles';

// Template
import {
  EXPORT_DATA_TYPE_OPTIONS,
  EXPORT_MAP_FORMATS,
  KeyEvent,
  ADD_DATA_ID,
  DATA_TABLE_ID,
  DELETE_DATA_ID,
  EXPORT_DATA_ID,
  EXPORT_IMAGE_ID,
  EXPORT_MAP_ID,
  EXPORT_VIDEO_ID,
  ADD_MAP_STYLE_ID,
  SAVE_MAP_ID,
  SHARE_MAP_ID,
  OVERWRITE_MAP_ID
} from '@kepler.gl/constants';

import {MapState, UiState, OnSuccessCallBack, OnErrorCallBack} from '@kepler.gl/types';

import {
  VisStateActions,
  UIStateActions,
  MapStyleActions,
  ProviderActions
} from '@kepler.gl/actions';
import {ModalDialogProps} from './common/modal';
import {Provider} from '@kepler.gl/cloud-providers';
import {VisState} from '@kepler.gl/schemas';

const DataTableModalStyle = css`
  top: 70px;
  padding: 0;
  width: 90vw;
  max-width: 90vw;

  ${media.portable`
    padding: 0;
  `} ${media.palm`
    padding: 0;
    margin: 0 auto;
  `};
`;
const smallModalCss = css`
  width: 40%;
  padding: 40px 40px 32px 40px;
`;

const LoadDataModalStyle = css`
  top: 60px;
`;

const ExportVideoModalStyle = css`
  max-width: 960px;
`;

const DefaultStyle = css`
  max-width: 960px;
`;

export type ModalContainerProps = {
  appName: string;
  rootNode: React.ReactInstance | null | undefined;
  containerW: number;
  containerH: number;
  mapboxApiAccessToken: string;
  mapboxApiUrl?: string;
  mapState: MapState;
  mapStyle: MapStyle;
  uiState: UiState;
  visState: VisState;
  providerState: ProviderState;
  visStateActions: typeof VisStateActions;
  uiStateActions: typeof UIStateActions;
  mapStyleActions: typeof MapStyleActions;
  providerActions: typeof ProviderActions;
  onSaveToStorage?: () => void;
  cloudProviders: Provider[];
  onLoadCloudMapSuccess?: OnSuccessCallBack;
  onLoadCloudMapError?: OnErrorCallBack;
  onExportToCloudSuccess?: OnSuccessCallBack;
  onExportToCloudError?: OnErrorCallBack;
};

ModalContainerFactory.deps = [
  DeleteDatasetModalFactory,
  OverWriteMapModalFactory,
  DataTableModalFactory,
  LoadDataModalFactory,
  ExportImageModalFactory,
  ExportDataModalFactory,
  ExportMapModalFactory,
  ExportVideoModalFactory,
  AddMapStyleModalFactory,
  ModalDialogFactory,
  SaveMapModalFactory,
  ShareMapModalFactory
];

export default function ModalContainerFactory(
  DeleteDatasetModal: ReturnType<typeof DeleteDatasetModalFactory>,
  OverWriteMapModal: ReturnType<typeof OverWriteMapModalFactory>,
  DataTableModal: ReturnType<typeof DataTableModalFactory>,
  LoadDataModal: ReturnType<typeof LoadDataModalFactory>,
  ExportImageModal: ReturnType<typeof ExportImageModalFactory>,
  ExportDataModal: ReturnType<typeof ExportDataModalFactory>,
  ExportMapModal: ReturnType<typeof ExportMapModalFactory>,
  ExportVideoModal: ReturnType<typeof ExportVideoModalFactory>,
  AddMapStyleModal: ReturnType<typeof AddMapStyleModalFactory>,
  ModalDialog: ReturnType<typeof ModalDialogFactory>,
  SaveMapModal: ReturnType<typeof SaveMapModalFactory>,
  ShareMapModal: ReturnType<typeof ShareMapModalFactory>
): React.ElementType<ModalContainerProps> {
    throw new Error("STUB");
}
