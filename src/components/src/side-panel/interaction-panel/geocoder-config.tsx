// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import Switch from '../../common/switch';
import {SidePanelSection} from '../../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';

const LimitSwitchWrapper = styled.div`
  color: ${props => { throw new Error("STUB"); }};
  display: flex;
  font-size: ${props => { throw new Error("STUB"); }};
  justify-content: space-between;
  line-height: 11px;
  margin-bottom: 8px;
`;

type GeocoderConfigProps = {
  config: {
    limitSearch: boolean;
  };
  onChange: (config: {limitSearch: boolean}) => void;
};

function GeocoderConfigFactory() {
    throw new Error("STUB");
}

export default GeocoderConfigFactory;
