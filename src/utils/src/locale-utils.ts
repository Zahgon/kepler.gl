// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {isObject} from './utils';
import Console from 'global/console';

// Flat messages since react-intl does not seem to support nested structures
// Adapted from https://medium.com/siren-apparel-press/internationalization-and-localization-of-sirenapparel-eu-sirenapparel-us-and-sirenapparel-asia-ddee266066a2
export const flattenMessages = (nestedMessages, prefix = '') => {
  return Object.keys(nestedMessages).reduce((messages, key) => {
      throw new Error("STUB");
  }, {});
};

export const mergeMessages = (defaultMessages, userMessages) => {
    throw new Error("STUB");
};
