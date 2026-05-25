// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import classNames from 'classnames';
import React, {ComponentType} from 'react';
import styled, {withTheme} from 'styled-components';

import {FormattedMessage} from '@kepler.gl/localization';
import {getApplicationConfig} from '@kepler.gl/utils';

import {BaseProps} from '../../common/icons';

export type LayerTypeListItemProps = {
  value: {
    icon: ComponentType<Partial<BaseProps>>;
    label: string;
  };
  isTile?: boolean;
  className?: string;
};

type WithThemeProps = LayerTypeListItemProps & {theme: Record<string, string>};

export type LayerTypeListItemType = React.FC<LayerTypeListItemProps>;

type StyledListItemProps = {
  cdnUrl: string;
};

const StyledListItem = styled.div<StyledListItemProps>`
  &.list {
    display: flex;
    align-items: center;
    overflow: hidden;

    .layer-type-selector__item__icon {
      color: ${props => { throw new Error("STUB"); }};
      background-size: ${props => { throw new Error("STUB"); }}px
        ${props => { throw new Error("STUB"); }}px;
      height: ${props => { throw new Error("STUB"); }}px;
      width: ${props => { throw new Error("STUB"); }}px;
      margin-right: 12px;
    }

    .layer-type-selector__item__label {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  }

  .layer-type-selector__item__icon {
    color: ${props => { throw new Error("STUB"); }};
    display: flex;
    background-image: url(${props => { throw new Error("STUB"); }});
    background-size: ${props => { throw new Error("STUB"); }}px
      ${props => { throw new Error("STUB"); }}px;
    height: ${props => { throw new Error("STUB"); }}px;
    width: ${props => { throw new Error("STUB"); }}px;
  }

  .layer-type-selector__item__label {
    text-transform: capitalize;
    font-size: 12px;
    text-align: center;
    color: ${props => { throw new Error("STUB"); }};
    max-width: ${props => { throw new Error("STUB"); }}px;
  }
`;

export function LayerTypeListItemFactory() {
  const LayerTypeListItem: React.FC<WithThemeProps> = ({value, isTile, theme, className}) => { throw new Error("STUB"); };

  return withTheme(LayerTypeListItem) as React.FC<LayerTypeListItemProps>;
}

export default LayerTypeListItemFactory;
