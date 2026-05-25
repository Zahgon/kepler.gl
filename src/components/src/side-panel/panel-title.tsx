// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {PropsWithChildren} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';

const StyledPanelTitle = styled.div.attrs(props => { throw new Error("STUB"); })`
  color: ${props => { throw new Error("STUB"); }};
  font-size: ${props => { throw new Error("STUB"); }};
  line-height: ${props => { throw new Error("STUB"); }};
  font-weight: 400;
  letter-spacing: 1.25px;
`;

const PanelHeaderRow = styled.div.attrs({
  className: 'layer-manager-header'
})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  margin-bottom: 32px;
`;

export type PanelTitleProps = PropsWithChildren<{
  title: string;
  className?: string;
}>;

const PanelTitleFactory = () => {
    throw new Error("STUB");
};

export default PanelTitleFactory;
