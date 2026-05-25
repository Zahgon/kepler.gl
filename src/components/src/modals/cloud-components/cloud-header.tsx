// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo} from 'react';
import {Button} from '../../common/styled-components';
import {ArrowLeft} from '../../common/icons';
import InfoHelperFactory from '../../common/info-helper';
import {FormattedMessage} from '@kepler.gl/localization';
import styled from 'styled-components';
import {dataTestIds} from '@kepler.gl/constants';
import {Provider} from '@kepler.gl/cloud-providers';

const StyledStorageHeader = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  font-size: 12px;
  line-height: 14px;
`;

const StyledBackBtn = styled.a`
  margin-bottom: 16px;
  color: #3a414c;
  cursor: pointer;

  &:hover {
    font-weight: 500;
  }
`;

const LINK_STYLE = {textDecoration: 'underline'};

const Title = styled.span`
  display: flex;
  font-size: 14px;
  line-height: 16px;
  font-weight: 500;
  margin-bottom: 16px;

  span {
    text-transform: capitalize;
  }
`;

type CloudHeaderProps = {
  provider: Provider;
  onBack: () => void;
};

CloudHeaderFactory.deps = [InfoHelperFactory];

function CloudHeaderFactory(InfoHelper: ReturnType<typeof InfoHelperFactory>) {
    throw new Error("STUB");
}

export default CloudHeaderFactory;
