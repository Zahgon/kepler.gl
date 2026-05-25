// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, ElementType} from 'react';
import classNames from 'classnames';
import styled, {IStyledComponent} from 'styled-components';
import {INIT_FILTER_ITEMS_IN_DROPDOWN} from '@kepler.gl/constants';
import {BaseComponentProps} from '../../types';

const LEFT_BUTTON = 0;

export const classList = {
  list: 'list-selector',
  listHeader: 'list__header',
  listSection: 'list__section',
  listItem: 'list__item',
  listItemAnchor: 'list__item__anchor',
  listItemFixed: 'list__item__fixed'
};

export type ListItemProps<Option> = {
  value: Option;
  displayOption: (opt: Option) => string;
  disabled?: boolean;
  light?: boolean;
};

const defaultDisplay = d => { throw new Error("STUB"); };
export const ListItem = ({value, displayOption = defaultDisplay, disabled}: ListItemProps<any>) => {
    throw new Error("STUB");
};

export type DropdownListWrapperProps = BaseComponentProps & {
  $light?: boolean;
};

const DropdownListWrapper: IStyledComponent<
  'web',
  DropdownListWrapperProps
> = styled.div<DropdownListWrapperProps>`
  background-color: ${props =>
    { throw new Error("STUB"); }};
  border-top: 1px solid
    ${props =>
      { throw new Error("STUB"); }};
  ${props => { throw new Error("STUB"); }};
`;

const DropdownFooterWrapper = styled.div`
  height: '0px';
`;

type Option = string | number | boolean | object | any;
// TODO: make Option a generic type
interface DropdownListProps {
  options?: Option[];
  allowCustomValues?: number;
  customClasses?: {listHeader?: string; listItem?: string; results?: string};
  customValues?: any[];
  customListItemComponent?: ElementType;
  customListHeaderComponent?: ElementType;
  selectionIndex?: number;
  onOptionSelected?: (option: Option, event: React.MouseEvent) => void;
  displayOption?: (option: Option) => string;
  defaultClassNames?: boolean;
  areResultsTruncated?: boolean;
  resultsTruncatedMessage?: string;
  listItemComponent?: ElementType;
  light?: boolean;
  fixedOptions?: any[];
  selectedItems?: any[]; // Passed through by Typeahead
}

interface DropdownListState {
  options: Array<any> | null;
}

export default class DropdownList extends Component<DropdownListProps, DropdownListState> {
  static defaultProps = {
    customClasses: {},
    customListItemComponent: ListItem,
    customListHeaderComponent: null,
    allowCustomValues: 0,
    customValues: [],
    displayOption: defaultDisplay,
    onOptionSelected: () => {
        throw new Error("STUB");
    },
    defaultClassNames: true,
    selectionIndex: null
  };

  initNumberOfOptions: number;
  page: number;
  prevY: number;
  loadingRef: React.RefObject<HTMLDivElement>;
  observer: IntersectionObserver | undefined;

  constructor(props) {
    super(props);

    this.state = {options: []};
    this.initNumberOfOptions = INIT_FILTER_ITEMS_IN_DROPDOWN;
    this.page = 0;
    this.prevY = 0;
    this.loadingRef = React.createRef();
  }

  componentDidMount() {
      throw new Error("STUB");
  }

  getSnapshotBeforeUpdate(prevProps: DropdownListProps) {
      throw new Error("STUB");
  }

  // prevent console warning: getSnapshotBeforeUpdate() should be used with componentDidUpdate().
  componentDidUpdate() {
      throw new Error("STUB");
  }

  componentWillUnmount() {
      throw new Error("STUB");
  }

  handleObserver = entities => {
      throw new Error("STUB");
  };

  _getOptions(page) {
      throw new Error("STUB");
  }

  _onClick(result, event) {
    event.preventDefault();
    // only work when left is clicked
    if ((event.type === 'mousedown' && event.button === LEFT_BUTTON) || event.type === 'click') {
      this.props.onOptionSelected?.(result, event);
    }
  }

  render() {
    const {
      fixedOptions,
      light,
      allowCustomValues = 0,
      customListItemComponent: CustomListItemComponent = ListItem
    } = this.props;
    const {displayOption: display = defaultDisplay} = this.props;

    // Don't render if there are no options to display
    if (!this.props.options?.length && allowCustomValues <= 0) {
      return <div />;
    }

    const valueOffset = Array.isArray(fixedOptions) ? fixedOptions.length : 0;

    // For some reason onClick is not fired when clicked on an option
    // onMouseDown is used here as a workaround of #205 and other
    return (
      <DropdownListWrapper
        className={classNames(classList.list, this.props.customClasses?.results)}
        $light={light}
      >
        {this.props.customListHeaderComponent ? (
          <div className={classNames(classList.listHeader, this.props.customClasses?.listHeader)}>
            <this.props.customListHeaderComponent />
          </div>
        ) : null}

        {valueOffset > 0 ? (
          <div className={classList.listSection}>
            {fixedOptions?.map((value, i) => { throw new Error("STUB"); })}
          </div>
        ) : null}

        {this.state.options?.map((value, i) => { throw new Error("STUB"); })}

        <DropdownFooterWrapper ref={this.loadingRef} />
      </DropdownListWrapper>
    );
  }
}
