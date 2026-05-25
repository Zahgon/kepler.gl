// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import Console from 'global/console';
import Window from 'global/window';
import document from 'global/document';
import {IMAGE_EXPORT_ERRORS} from '@kepler.gl/constants';

export function processClone(original, clone) {
    throw new Error("STUB");
}

/** **
 * UTILS
 ****/
export function asArray(arrayLike) {
  const array: any[] = [];
  const length = arrayLike.length;
  for (let i = 0; i < length; i++) array.push(arrayLike[i]);
  return array;
}

export function fourRandomChars() {
    throw new Error("STUB");
}

export function uid() {
    throw new Error("STUB");
}

export function makeImage(uri) {
    throw new Error("STUB");
}

export function isDataUrl(url) {
  return url.search(/^(data:)/) !== -1;
}

function parseExtension(url) {
  const match = /\.([^./]*?)$/g.exec(url);
  if (match) {
    return match[1];
  }
  return '';
}

function mimes() {
  /*
   * Only WOFF and EOT mime types for fonts are 'real'
   * see http://www.iana.org/assignments/media-types/media-types.xhtml
   */
  const WOFF = 'application/font-woff';
  const JPEG = 'image/jpeg';

  return {
    woff: WOFF,
    woff2: WOFF,
    ttf: 'application/font-truetype',
    eot: 'application/vnd.ms-fontobject',
    png: 'image/png',
    jpg: JPEG,
    jpeg: JPEG,
    gif: 'image/gif',
    tiff: 'image/tiff',
    svg: 'image/svg+xml'
  };
}

export function mimeType(url) {
  const extension = parseExtension(url).toLowerCase();
  return mimes()[extension] || '';
}

export function dataAsUrl(content, type) {
  return `data:${type};base64,${content}`;
}

export function escape(string) {
  return string.replace(/([.*+?^${}()|[\]/\\])/g, '\\$1');
}

export function delay(ms) {
    throw new Error("STUB");
}

export function isSrcAsDataUrl(text) {
  const DATA_URL_REGEX = /url\(['"]?(data:)([^'"]+?)['"]?\)/;
  return text.search(DATA_URL_REGEX) !== -1;
}

function cvToBlob(canvas) {
    throw new Error("STUB");
}

export function canvasToBlob(canvas) {
    throw new Error("STUB");
}

export function escapeXhtml(string) {
    throw new Error("STUB");
}

export function getWidth(node) {
    throw new Error("STUB");
}

export function getHeight(node) {
    throw new Error("STUB");
}

function px(node, styleProperty) {
    throw new Error("STUB");
}

export function resolveUrl(url, baseUrl) {
  const doc = document.implementation.createHTMLDocument();
  const base = doc.createElement('base');
  doc.head.appendChild(base);
  const a = doc.createElement('a');
  doc.body.appendChild(a);
  base.href = baseUrl;
  a.href = url;
  return a.href;
}

export function getAndEncode(url, options) {
  const TIMEOUT = 30000;
  if (options.cacheBust) {
    // Cache bypass so we dont have CORS issues with cached images
    // Source: https://developer.mozilla.org/en/docs/Web/API/XMLHttpRequest/Using_XMLHttpRequest#Bypassing_the_cache
    url += (/\?/.test(url) ? '&' : '?') + new Date().getTime();
  }

  return new Promise(resolve => {
      throw new Error("STUB");
  });
}

export function concatAndResolveUrl(base, url) {
  return new URL(url, base).href;
}

// Set relative URL in stylesheet to absolute url
export function setStyleSheetBaseHref(text, base) {
  function addBaseHrefToUrl(match, p1) {
      throw new Error("STUB");
  }
  return isSrcAsDataUrl(text)
    ? text
    : text.replace(/url\(['"]?([^'"]+?)['"]?\)/g, addBaseHrefToUrl);
}

export function toStyleSheet(text) {
  const doc = document.implementation.createHTMLDocument('');
  const styleElement = document.createElement('style');

  styleElement.textContent = text;
  doc.body.appendChild(styleElement);

  return styleElement.sheet;
}
