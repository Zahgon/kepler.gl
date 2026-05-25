// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import styled from 'styled-components';

import SourceDataSelectorContentFactory from './source-data-selector-content';
import FieldSelectorFactory from '../../common/field-selector';

const StyledSourceContainer = styled.div`
  background-color: #1c2233;
`;

SourceSelectorFactory.deps = [SourceDataSelectorContentFactory, FieldSelectorFactory];

function SourceSelectorFactory(SourceDataSelectorContent, FieldSelector) {
    throw new Error("STUB");
}

export default SourceSelectorFactory;
