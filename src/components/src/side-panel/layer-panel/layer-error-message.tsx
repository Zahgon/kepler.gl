// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';

import {FormattedMessage} from '@kepler.gl/localization';

const LayerErrorMessageContent = styled.div.attrs({
  className: 'layer-error-message-content'
})`
  background-color: ${props => { throw new Error("STUB"); }};
  color: #fff;
  display: block;
  width: 100%;
  font-size: 11px;
  padding: 1em;
  border-radius: 4px;
`;

type LayerErrorMessageProps = {
  errorMessage: string;
};

const LayerErrorMessage: React.FC<LayerErrorMessageProps> = ({errorMessage}) => {
    throw new Error("STUB");
};

export default LayerErrorMessage;
