// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useEffect, useState} from 'react';
import styled, {IStyledComponent} from 'styled-components';
import {Logout, Login} from '../common/icons';
import {CenterVerticalFlexbox, Button, CheckMark} from '../common/styled-components';
import {Provider, CloudUser} from '@kepler.gl/cloud-providers';
import {useCloudListProvider} from '../hooks/use-cloud-list-provider';
import {BaseComponentProps} from '../types';

export type StyledTileWrapperProps = BaseComponentProps & {
  selected?: boolean;
};

const StyledTileWrapper: IStyledComponent<'web', StyledTileWrapperProps> = styled.div.attrs({
  className: 'provider-tile__wrapper'
})<StyledTileWrapperProps>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  border-radius: 2px;
  border: 1px solid
    ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  cursor: pointer;
  font-weight: 500;
  width: 120px;
  height: 168px;
  background-color: #ffffff;
  transition: ${props => { throw new Error("STUB"); }};
  position: relative;
  &:hover {
    border: 1px solid ${props => { throw new Error("STUB"); }};
    color: ${props => { throw new Error("STUB"); }};
  }

  .button {
    margin-top: 20px;
  }
`;

const StyledBox = styled(CenterVerticalFlexbox)`
  margin-right: 12px;
  position: relative;
`;

const StyledCloudName = styled.div`
  font-size: 12px;
  margin-top: 12px;
  margin-bottom: 4px;
`;

const StyledUserName = styled.div`
  font-size: 11px;
  margin-top: 8px;
  text-align: center;
  color: ${props => { throw new Error("STUB"); }};
  overflow: hidden;
  width: 100px;
  text-overflow: ellipsis;
`;

interface OnClickProps {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

const LoginButton = ({onClick}: OnClickProps) => { throw new Error("STUB"); };

const LogoutButton = ({onClick}: OnClickProps) => { throw new Error("STUB"); };

const NewTag = styled.div`
  width: 37px;
  height: 19px;
  display: flex;
  align-content: center;
  justify-content: center;
  border-radius: 8px;
  padding: 4px 8px;
  background-color: #EDE9F9;
  color: #8863F8;
  position: absolute;
  left: 35%;
  top: -8px
  z-index: 500;
  font-size: 11px;
  line-height: 10px;
`;

export const StyledWarning = styled.span`
  color: ${props => { throw new Error("STUB"); }};
  font-weight: ${props => { throw new Error("STUB"); }};
`;

interface CloudTileProps {
  actionName?: string | null;
  // cloud provider class
  provider: Provider;
}

/**
 * this component display a provider and allows users to select and set the current provider
 * @param provider
 * @param actionName
 * @constructor
 */
const CloudTile: React.FC<CloudTileProps> = ({provider, actionName}) => {
    throw new Error("STUB");
};

export default CloudTile;
