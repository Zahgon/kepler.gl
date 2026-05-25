// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

/**
 * This file is copied from https://github.com/tsayen/dom-to-image
 * Modified by heshan0131 to allow loading external stylesheets and inline webfonts
 */

import Window from 'global/window';
import document from 'global/document';
import Console from 'global/console';
import {IMAGE_EXPORT_ERRORS} from '@kepler.gl/constants';

import {
  canvasToBlob,
  escape,
  escapeXhtml,
  delay,
  processClone,
  asArray,
  makeImage,
  mimeType,
  dataAsUrl,
  isDataUrl,
  isSrcAsDataUrl,
  resolveUrl,
  getWidth,
  getHeight,
  getAndEncode,
  setStyleSheetBaseHref,
  toStyleSheet
} from './dom-utils';

const inliner = newInliner();
const fontFaces = newFontFaces();
const images = newImages();
// Default impl options
const defaultOptions = {
  // Default is to fail on error, no placeholder
  imagePlaceholder: undefined,
  // Default cache bust is false, it will use the cache
  cacheBust: false
};

const domtoimage = {
  toSvg,
  toPng,
  toJpeg,
  toBlob,
  toPixelData,
  impl: {
    fontFaces,
    images,
    inliner,
    options: {} as any
  }
};

/**
 * @param {Node} node - The DOM Node object to render
 * @param {Object} options - Rendering options
 * @param {Function} [options.filter] - Should return true if passed node should be included in the output
 *          (excluding node means excluding it's children as well). Not called on the root node.
 * @param {String} [options.bgcolor] - color for the background, any valid CSS color value.
 * @param {Number} [options.width] - width to be applied to node before rendering.
 * @param {Number} [options.height] - height to be applied to node before rendering.
 * @param {Object} [options.style] - an object whose properties to be copied to node's style before rendering.
 * @param {Number} [options.quality] - a Number between 0 and 1 indicating image quality (applicable to JPEG only), defaults to 1.0.
 * @param {boolean} [options.escapeXhtmlForWebpack] - whether to apply fix for uglify error in dom-to-image (should be true for webpack builds), defaults to true.
 * @param {String} [options.imagePlaceholder] - dataURL to use as a placeholder for failed images, default behaviour is to fail fast on images we can't fetch
 * @param {Boolean} [options.cacheBust] - set to true to cache bust by appending the time to the request url
 * @return {Promise} - A promise that is fulfilled with a SVG image data URL
 * */
function toSvg(node, options) {
    throw new Error("STUB");
}

/**
 * @param {Node} node - The DOM Node object to render
 * @param {Object} options - Rendering options
 * @return {Promise} - A promise that is fulfilled with a Uint8Array containing RGBA pixel data.
 * */
function toPixelData(node, options) {
    throw new Error("STUB");
}

/**
 * @param {Node} node - The DOM Node object to render
 * @param {Object} options - Rendering options
 * @return {Promise} - A promise that is fulfilled with a PNG image data URL
 * */
function toPng(node, options) {
    throw new Error("STUB");
}

/**
 * @param {Node} node - The DOM Node object to render
 * @param {Object} options - Rendering options
 * @return {Promise} - A promise that is fulfilled with a JPEG image data URL
 * */
function toJpeg(node, options) {
    throw new Error("STUB");
}

/**
 * @param {Node} node - The DOM Node object to render
 * @param {Object} options - Rendering options
 * @return {Promise} - A promise that is fulfilled with a PNG image blob
 * */
function toBlob(node, options) {
    throw new Error("STUB");
}

function copyOptions(options) {
    throw new Error("STUB");
}

function draw(domNode, options) {
    throw new Error("STUB");
}

function cloneNode(node, filter, root) {
    throw new Error("STUB");
}

function embedFonts(node) {
    throw new Error("STUB");
}

function inlineImages(node) {
    throw new Error("STUB");
}

function makeSvgDataUri(node, width, height, escapeXhtmlForWebpack = true) {
    throw new Error("STUB");
}

function newInliner() {
  const URL_REGEX = /url\(['"]?([^'"]+?)['"]?\)/g;

  return {
    inlineAll,
    shouldProcess,
    impl: {
      readUrls,
      inline
    }
  };

  function shouldProcess(string) {
    return string.search(URL_REGEX) !== -1;
  }

  function readUrls(string) {
      throw new Error("STUB");
  }

  function urlAsRegex(url0) {
    return new RegExp(`(url\\(['"]?)(${escape(url0)})(['"]?\\))`, 'g');
  }

  function inline(string, url, baseUrl, get) {
    return Promise.resolve(url)
      .then(ul => { throw new Error("STUB"); })
      .then(ul => { throw new Error("STUB"); })
      .then(data => { throw new Error("STUB"); })
      .then(dataUrl => { throw new Error("STUB"); });
  }

  function inlineAll(string, baseUrl, get) {
    if (!shouldProcess(string) || isSrcAsDataUrl(string)) {
      return Promise.resolve(string);
    }
    return Promise.resolve(string)
      .then(readUrls)
      .then(urls => {
          throw new Error("STUB");
      });
  }
}

function newFontFaces() {
  return {
    resolveAll,
    impl: {readAll}
  };

  function resolveAll() {
      throw new Error("STUB");
  }

  function readAll() {
    return Promise.resolve(asArray(document.styleSheets))
      .then(loadExternalStyleSheets)
      .then(getCssRules)
      .then(selectWebFontRules)
      .then(rules => { throw new Error("STUB"); });

    function selectWebFontRules(cssRules) {
        throw new Error("STUB");
    }

    function loadExternalStyleSheets(styleSheets) {
        throw new Error("STUB");
    }

    function getCssRules(styleSheets) {
        throw new Error("STUB");
    }

    function newWebFont(webFontRule) {
        throw new Error("STUB");
    }
  }
}

function newImages() {
  return {
    inlineAll,
    impl: {
      newImage
    }
  };

  function newImage(element) {
    function inline(get) {
      if (isDataUrl(element.src)) {
        return Promise.resolve();
      }
      return Promise.resolve(element.src)
        .then(ul =>
          { throw new Error("STUB"); }
        )
        .then(data => { throw new Error("STUB"); })
        .then(
          dataUrl =>
            { throw new Error("STUB"); }
        );
    }

    return {
      inline
    };
  }

  function inlineAll(node) {
    if (!(node instanceof Element)) {
      return Promise.resolve(node);
    }

    return inlineBackground(node).then(() => {
        throw new Error("STUB");
    });

    function inlineBackground(nd) {
      const background = nd.style.getPropertyValue('background');

      if (!background) {
        return Promise.resolve(nd);
      }

      return inliner
        .inlineAll(background, null, null)
        .then(inlined => {
            throw new Error("STUB");
        })
        .then(() => { throw new Error("STUB"); });
    }
  }
}

export default domtoimage;
