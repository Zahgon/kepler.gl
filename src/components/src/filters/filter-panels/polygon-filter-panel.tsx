// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo, useCallback} from 'react';
import {StyledFilterContent} from '../../common/styled-components';
import PolygonFilterFactory from '../polygon-filter';
import PanelHeaderActionFactory from '../../side-panel/panel-header-action';
import {EyeSeen, EyeUnseen} from '../../common/icons';

import FilterPanelHeaderFactory from '../../side-panel/filter-panel/filter-panel-header';
import {StyledFilterPanel} from '../components';

import get from 'lodash/get';
import {PolygonFilterPanelComponent} from './types';
import {KeplerTable} from '@kepler.gl/table';

PolygonFilterPanelFactory.deps = [
  FilterPanelHeaderFactory,
  PolygonFilterFactory,
  PanelHeaderActionFactory
];

function PolygonFilterPanelFactory(
  FilterPanelHeader: ReturnType<typeof FilterPanelHeaderFactory>,
  PolygonFilter: ReturnType<typeof PolygonFilterFactory>,
  PanelHeaderAction: ReturnType<typeof PanelHeaderActionFactory>
) {
    throw new Error("STUB");
}

export default PolygonFilterPanelFactory;
