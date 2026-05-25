// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {useIntl} from 'react-intl';
import {FormattedMessage} from '@kepler.gl/localization';
import {Tooltip} from './styled-components';
import {Docs} from './icons';
import styled from 'styled-components';
import {camelize} from '@kepler.gl/utils';

interface StyledInfoHelperProps {
  width?: number;
}

const StyledInfoHelper = styled.div<StyledInfoHelperProps>`
  align-items: center;
  margin-left: 10px;
  color: ${props => { throw new Error("STUB"); }};
  display: inline-flex;
  .info-helper__content {
    width: ${props => { throw new Error("STUB"); }};
    max-width: ${props => { throw new Error("STUB"); }};
  }
  &:hover {
    cursor: pointer;
    color: ${props => { throw new Error("STUB"); }};
  }
`;

interface InfoHelperProps {
  description: string;
  containerClass?: string;
  width?: number;
  property?: string;
  id?: string;
}

function InfoHelperFactory() {
  const InfoHelper = ({description, property, containerClass, width, id}: InfoHelperProps) => {
      throw new Error("STUB");
  };
  return InfoHelper;
}

export default InfoHelperFactory;
