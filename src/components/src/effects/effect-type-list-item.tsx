// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled, {withTheme} from 'styled-components';
import classNames from 'classnames';

import {FormattedMessage} from '@kepler.gl/localization';
import {useIntl} from 'react-intl';
import {getApplicationConfig} from '@kepler.gl/utils';

import {Add} from '../common/icons';
import {Tooltip} from '../common/styled-components';

const MultilineTooltip = styled(Tooltip)`
  &.__react_component_tooltip {
    max-width: 280px;
    white-space: normal;
    line-height: 1.4;
    text-align: left;
  }
`;

export const DUMMY_ITEM_ID = 'dummy';

export type EffectTypeListItemProps = {
  value: {type: string; name: string; description?: string};
  className?: string;
  isTile?: boolean;
  theme: any;
};

const StyledListItem = styled.div`
  border-radius: 2px;
  height: 89px;
  transition: background-color 0.4s;

  &:hover {
    background-color: ${props => { throw new Error("STUB"); }};
  }

  .effect-type-selector__item__icon {
    display: flex;
    height: ${props => { throw new Error("STUB"); }}px;
    width: ${props => { throw new Error("STUB"); }}px;
    border-radius: 2px;

    .effect-preview {
      height: ${props => { throw new Error("STUB"); }}px;
      width: ${props => { throw new Error("STUB"); }}px;
    }
  }

  .effect-type-selector__item__label {
    text-transform: capitalize;
    font-size: 10px;
    text-align: center;
    color: ${props => { throw new Error("STUB"); }};
    max-width: ${props => { throw new Error("STUB"); }}px;
    line-height: 14px;
    padding-top: 2px;
  }
`;

const StyledAddButton = styled(Add)`
  margin-right: 8px;
  height: 16px;
`;

const StyledPlaceholderButton = styled.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  margin-left: 3px;
  margin-right: 3px;
  letter-spacing: 0.3px;
  font-family: ${props => { throw new Error("STUB"); }};
  font-weight: 500;
`;

/**
 * Transforms an effect type from camel case into a name of the image in kebab case.
 * @param {string} type
 * @returns {string}
 */
const getImageUrl = type => {
    throw new Error("STUB");
};

export function EffectTypeListItemFactory() {
    throw new Error("STUB");
}

export default EffectTypeListItemFactory;
