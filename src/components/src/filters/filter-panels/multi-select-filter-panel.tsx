// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback} from 'react';
import MultiSelectFilterFactory from '../multi-select-filter';
import {MultiSelectFilter} from '@kepler.gl/types';
import FieldPanelWithFieldSelectFactory from './filter-panel-with-field-select';
import {FilterPanelComponent} from './types';

MultiSelectFilterPanelFactory.deps = [FieldPanelWithFieldSelectFactory, MultiSelectFilterFactory];

function MultiSelectFilterPanelFactory(
  FieldPanelWithFieldSelect: ReturnType<typeof FieldPanelWithFieldSelectFactory>,
  MultiSelectFilterComponent: ReturnType<typeof MultiSelectFilterFactory>
) {
    throw new Error("STUB");
}

export default MultiSelectFilterPanelFactory;
