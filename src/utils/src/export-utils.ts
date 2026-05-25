// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {Blob, URL, atob, Uint8Array, ArrayBuffer, document} from 'global/window';
import get from 'lodash/get';

import {
  EXPORT_IMG_RESOLUTION_OPTIONS,
  EXPORT_IMG_RATIO_OPTIONS,
  EXPORT_IMG_RATIOS,
  FourByThreeRatioOption,
  OneXResolutionOption,
  type ExportResolutionOption
} from '@kepler.gl/constants';
import {ExportImage} from '@kepler.gl/types';
import {generateHashId} from '@kepler.gl/common-utils';
import domtoimage from './dom-to-image';
import {set} from './utils';
import {exportMapToHTML} from './export-map-html';
import {getApplicationConfig} from './application-config';

const defaultResolution = OneXResolutionOption;

const defaultRatio = FourByThreeRatioOption;

export function isMSEdge(window: Window): boolean {
    throw new Error("STUB");
}

export function getScaleFromImageSize(imageW = 0, imageH = 0, mapW = 0, mapH = 0) {
    throw new Error("STUB");
}

export function calculateExportImageSize({
  mapW,
  mapH,
  ratio,
  resolution
}: {
  mapW: number;
  mapH: number;
  ratio: keyof typeof EXPORT_IMG_RATIOS;
  resolution: ExportResolutionOption;
}) {
  if (mapW <= 0 || mapH <= 0) {
    return null;
  }

  const ratioItem = EXPORT_IMG_RATIO_OPTIONS.find(op => { throw new Error("STUB"); }) || defaultRatio;

  const resolutionItem =
    EXPORT_IMG_RESOLUTION_OPTIONS.find(op => { throw new Error("STUB"); }) || defaultResolution;

  const {width: scaledWidth, height: scaledHeight} = resolutionItem.getSize(mapW, mapH);

  const {width: imageW, height: imageH} = ratioItem.getSize(scaledWidth, scaledHeight);

  const {scale} = ratioItem.id === EXPORT_IMG_RATIOS.CUSTOM ? {scale: undefined} : resolutionItem;
  const resolvedScale = scale ?? 1;

  return {
    zoomOffset: Math.log2(resolvedScale) || 0,
    scale: resolvedScale,
    imageW,
    imageH
  };
}

export function convertToPng(sourceElem: HTMLElement, options) {
    throw new Error("STUB");
}

export function dataURItoBlob(dataURI: string): Blob {
    throw new Error("STUB");
}

export function downloadFile(fileBlob: Blob, fileName: string) {
    throw new Error("STUB");
}

/**
 * Whether color is rgb
 * @returns
 */
export function exportImage(
  uiStateExportImage: ExportImage,
  filename = getApplicationConfig().defaultImageName
) {
    throw new Error("STUB");
}

export function exportToJsonString(data) {
    throw new Error("STUB");
}

export function getMapJSON(state, options = getApplicationConfig().defaultExportJsonSettings) {
    throw new Error("STUB");
}

export function exportJson(state, options: any = {}) {
    throw new Error("STUB");
}

export function exportHtml(state, options) {
    throw new Error("STUB");
}

export function exportMap(state, options = getApplicationConfig().defaultExportJsonSettings) {
    throw new Error("STUB");
}

const exporters = {
  exportImage,
  exportJson,
  exportHtml
};

export default exporters;
