// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {preciseRound} from '@kepler.gl/utils';
import {CursorClick} from '../common/icons';
import {StyledLayerName} from './layer-hover-info';

// 6th decimal is worth up to 0.11 m
// https://gis.stackexchange.com/questions/8650/measuring-accuracy-of-latitude-and-longitude
const DECIMAL = 6;
const DECIMAL_Z = 1;

export interface CoordinateInfoProps {
  coordinate: number[];
  zoom: number;
}

const CoordinateInfoFactory = () => {
    throw new Error("STUB");
};

export default CoordinateInfoFactory;
