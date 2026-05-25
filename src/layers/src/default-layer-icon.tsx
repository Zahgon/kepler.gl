// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {Base, BaseProps} from './base';

const DefaultLayerIcon: React.FC<Partial<BaseProps>> = ({
  height = '16px',
  predefinedClassName = 'default-layer-icon',
  ...props
}) => { throw new Error("STUB"); };

export default DefaultLayerIcon;
