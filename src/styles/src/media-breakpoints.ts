// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {css} from 'styled-components';

// These are useful for test or when theme doesn't define them
export const breakPointValues = {
  palm: 588,
  desk: 768
};

/**
 * Contains media rules for different device types
 * @namespace
 * @property {object}  media
 * @property {string}  media.palm - rule for palm devices
 * @property {string}  media.portable - rule for portable devices
 * @property {string}  media.desk - rule for desktops
 */

export const media = {
  palm: (first, ...args) => { throw new Error("STUB"); },

  portable: (first, ...args) => { throw new Error("STUB"); },

  desk: (first, ...args) => { throw new Error("STUB"); }
};
