// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo, useState} from 'react';
import styled from 'styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {Datasets, KeplerTable} from '@kepler.gl/table';

import Tippy from '@tippyjs/react';
import {Add} from '../common/icons';
import {Button, DatasetSquare} from '../common/styled-components';
import Typeahead from '../common/item-selector/typeahead';
import Accessor from '../common/item-selector/accessor';
import {useIntl} from 'react-intl';
import {RootContext} from '../context';

const DropdownContainer = styled.div.attrs({
  className: 'add-layer-menu-dropdown'
})`
  .list-selector {
    border-top: 1px solid ${props => { throw new Error("STUB"); }};
    width: 100%;
    /* disable scrolling, currently set to 280px internally */
    max-height: unset;
  }
  .list__item > div {
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    line-height: 18px;
    padding: 0;
    svg {
      margin-right: 10px;
    }
  }
`;

const DropdownMenu = styled.div.attrs({
  className: 'dropdown-menu'
})`
  display: flex;
  flex-direction: column;
  min-width: 240px;
  max-width: 240px;
  position: absolute;
  top: 100%;
  left: -53px;
  z-index: 5;
`;

const ListItemWrapper = styled.div.attrs({
  className: 'dropdown-menu-list-item-wrapper'
})`
  display: flex;
  color: ${props => { throw new Error("STUB"); }};
  font-size: 11px;
  letter-spacing: 0.2px;
  overflow: auto;
  .dataset-color {
    flex-shrink: 0;
    margin-top: 3px;
  }
  .dataset-name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const TYPEAHEAD_CLASS = 'typeahead';
const TYPEAHEAD_INPUT_CLASS = 'typeahead__input';

export type AddByDatasetButtonProps = {
  datasets: Datasets;
  onAdd: (dataId: string) => void;
  buttonIntlId: string;
  inactive?: boolean;
  className?: string;
};

const ListItem = ({value}) => { throw new Error("STUB"); };

const AddByDatasetButton: React.FC<AddByDatasetButtonProps> = ({
  datasets,
  onAdd,
  buttonIntlId,
  className,
  inactive
}) => {
    throw new Error("STUB");
};

export default AddByDatasetButton;
