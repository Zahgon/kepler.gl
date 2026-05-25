// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {PanelHeaderDropdownFactory, Icons} from '..';

const CloudStorageItems = [
  {
    label: 'Save',
    icon: Icons.Save2,
    key: 'data',
    onClick: props => { throw new Error("STUB"); }
  },
  {
    label: 'Settings',
    icon: Icons.Gear,
    key: 'settings',
    onClick: props => { throw new Error("STUB"); }
  }
];

const PanelHeaderDropdown = PanelHeaderDropdownFactory();

const CloudStorageDropdown = ({show, onClose}) => {
    throw new Error("STUB");
};

export default CloudStorageDropdown;
