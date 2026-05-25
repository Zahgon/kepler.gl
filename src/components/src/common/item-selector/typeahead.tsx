// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, createRef, ElementType, KeyboardEventHandler} from 'react';
import {polyfill} from 'react-lifecycles-compat';
import fuzzy from 'fuzzy';
import classNames from 'classnames';
import styled, {IStyledComponent} from 'styled-components';
import {console as Console} from 'global/window';

import Accessor from './accessor';
import DropdownList, {ListItem} from './dropdown-list';
import {Search} from '../icons';
import {KeyEvent} from '@kepler.gl/constants';
import {BaseComponentProps} from '../../types';
import {shouldForwardProp} from '../styled-components';
const DEFAULT_CLASS = 'typeahead';
/**
 * Copied mostly from 'react-typeahead', an auto-completing text input
 *
 * Renders an text input that shows options nearby that you can use the
 * keyboard or mouse to select.
 */

export type TypeaheadWrapperProps = BaseComponentProps & {
  light?: boolean;
  ref: React.RefObject<HTMLDivElement>;
};

const TypeaheadWrapper: IStyledComponent<'web', TypeaheadWrapperProps> = styled.div.withConfig({
  shouldForwardProp
})<TypeaheadWrapperProps>`
  display: flex;
  flex-direction: column;
  background-color: ${props =>
    { throw new Error("STUB"); }};
  box-shadow: ${props => { throw new Error("STUB"); }};

  &:focus {
    outline: 0;
  }
`;

const InputBox = styled.div.attrs({
  className: 'typeahead__input_box'
})`
  padding: 8px;
`;

export type TypeaheadInputProps = BaseComponentProps & {
  light?: boolean;
  value?: string;
  type: string;
  disabled?: boolean;
  ref: React.RefObject<HTMLDivElement>;
  placeholder?: string | undefined;
};

const TypeaheadInput: IStyledComponent<'web', TypeaheadInputProps> = styled.input.withConfig({
  shouldForwardProp
})<TypeaheadInputProps>`
  ${props => { throw new Error("STUB"); }}
  &:hover {
    cursor: pointer;
    background-color: ${props =>
      { throw new Error("STUB"); }};
  }
`;

const InputIcon = styled.div.attrs({
  className: 'typeahead__input_icon'
})`
  position: absolute;
  right: 15px;
  top: 14px;
  color: ${props => { throw new Error("STUB"); }};
`;

function generateSearchFunction(props: TypeaheadProps) {
    throw new Error("STUB");
}

function searchOptionsOnInput(inputValue, props) {
    throw new Error("STUB");
}

function getOptionsForValue(value, props, state) {
    throw new Error("STUB");
}

function shouldSkipSearch(input, state, showOptionsWhenEmpty) {
    throw new Error("STUB");
}

type Option = string | number | boolean | object | undefined;
interface TypeaheadProps {
  name?: string;
  customClasses?: any;
  resultsTruncatedMessage?: string;
  options?: ReadonlyArray<Option>;
  fixedOptions?: ReadonlyArray<Option> | null;
  allowCustomValues?: number;
  initialValue?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  textarea?: boolean;
  inputProps?: object;
  onOptionSelected?: (option: any, event: any) => any;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  onKeyPress?: KeyboardEventHandler<HTMLDivElement>;
  onKeyUp?: KeyboardEventHandler<HTMLDivElement>;
  onFocus?: (event: React.FocusEvent<HTMLDivElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  filterOption?: string | ((o: Option, s: string) => boolean);
  searchOptions?: (o: Option, s: string) => boolean;
  displayOption?: string | ((o: Option) => string);
  inputDisplayOption?: string | ((o: Option) => string);
  formInputOption?: string | ((o: Option) => string);
  defaultClassNames?: boolean;
  customListComponent?: ElementType;
  customListItemComponent?: ElementType;
  customListHeaderComponent?: ElementType | null;
  showOptionsWhenEmpty?: boolean;
  searchable?: boolean;
  light?: boolean;
  inputIcon: ElementType;
  className?: string;
  selectedItems?: any[] | null;
  autoFocus: boolean;
  // deprecated
  maxVisible?: number;
}

interface TypeaheadState {
  searchResults: ReadonlyArray<string | number | boolean | object | undefined>;

  // This should be called something else, 'entryValue'
  entryValue?: string;

  // A valid typeahead value
  selection?: string;

  // Index of the selection
  selectionIndex: null;

  // Keep track of the focus state of the input element, to determine
  // whether to show options when empty (if showOptionsWhenEmpty is true)
  isFocused: boolean;
}

function noop() {
    throw new Error("STUB");
}
class Typeahead extends Component<TypeaheadProps, TypeaheadState> {
  static defaultProps = {
    options: [],
    customClasses: {
      results: 'list-selector',
      input: 'typeahead__input',
      listItem: 'list__item',
      listAnchor: 'list__item__anchor'
    },
    allowCustomValues: 0,
    initialValue: '',
    value: '',
    placeholder: '',
    disabled: false,
    textarea: false,
    inputProps: {},
    onOptionSelected: noop,
    onChange: noop,
    onKeyDown: noop,
    onKeyPress: noop,
    onKeyUp: noop,
    onFocus: noop,
    onBlur: noop,
    filterOption: null,
    searchOptions: null,
    inputDisplayOption: null,
    defaultClassNames: true,
    customListComponent: DropdownList,
    customListItemComponent: ListItem,
    inputIcon: Search,
    customListHeaderComponent: null,
    showOptionsWhenEmpty: true,
    searchable: true,
    resultsTruncatedMessage: null,
    autoFocus: true
  };

  static getDerivedStateFromProps(props, state) {
      throw new Error("STUB");
  }

  constructor(props) {
    super(props);

    this.state = {
      // initiate searchResults with options
      searchResults: this.props.options || [],

      // This should be called something else, 'entryValue'
      entryValue: this.props.value || this.props.initialValue,

      // A valid typeahead value
      selection: this.props.value,

      // Index of the selection
      selectionIndex: null,

      // Keep track of the focus state of the input element, to determine
      // whether to show options when empty (if showOptionsWhenEmpty is true)
      isFocused: false
    };
  }

  componentDidMount() {
      throw new Error("STUB");
  }

  root = createRef<HTMLDivElement>();
  entry = createRef<HTMLInputElement>();

  focus = () => {
    if (this.entry.current) {
      this.entry.current.focus();
    }
  };

  _hasCustomValue = () => {
      throw new Error("STUB");
  };

  _getCustomValue = () => {
      throw new Error("STUB");
  };

  _renderIncrementalSearchResults() {
    const {customListComponent: CustomListComponent = DropdownList} = this.props;
    return (
      <CustomListComponent
        fixedOptions={this.props.fixedOptions}
        options={this.state.searchResults}
        areResultsTruncated={false}
        resultsTruncatedMessage={this.props.resultsTruncatedMessage}
        onOptionSelected={this._onOptionSelected}
        allowCustomValues={this.props.allowCustomValues}
        customValue={this._getCustomValue()}
        customClasses={this.props.customClasses}
        customListItemComponent={this.props.customListItemComponent}
        customListHeaderComponent={this.props.customListHeaderComponent}
        selectionIndex={this.state.selectionIndex}
        defaultClassNames={this.props.defaultClassNames}
        displayOption={this.props.displayOption}
        selectedItems={this.props.selectedItems}
        light={this.props.light}
      />
    );
  }

  getSelection() {
    let index: number | null = this.state.selectionIndex;
    if (index === null) {
      return null;
    }
    index = Number(index);

    if (this._hasCustomValue()) {
      if (index === 0) {
        return this.state.entryValue;
      }
      index--;
    }
    if (this._hasFixedOptions()) {
      return index < Number(this.props.fixedOptions?.length)
        ? this.props.fixedOptions?.[index]
        : this.state.searchResults[index - Number(this.props.fixedOptions?.length)];
    }
    return this.state.searchResults[index];
  }

  _onOptionSelected = (option, event) => {
      throw new Error("STUB");
  };

  // use () => {} to avoid binding 'this'
  _onTextEntryUpdated = () => {
      throw new Error("STUB");
  };

  _onEnter = event => {
      throw new Error("STUB");
  };

  _onEscape = () => {
      throw new Error("STUB");
  };

  _onTab = event => {
      throw new Error("STUB");
  };

  eventMap = () => {
      throw new Error("STUB");
  };

  _nav = delta => {
      throw new Error("STUB");
  };

  navDown = () => {
      throw new Error("STUB");
  };

  navUp = () => {
      throw new Error("STUB");
  };

  _onChange: React.ChangeEventHandler<HTMLInputElement> = event => {
      throw new Error("STUB");
  };

  _onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = event => {
      throw new Error("STUB");
  };

  _onFocus: React.FocusEventHandler<HTMLDivElement> = event => {
      throw new Error("STUB");
  };

  _onBlur: React.FocusEventHandler<HTMLInputElement> = event => {
      throw new Error("STUB");
  };

  _renderHiddenInput() {
    if (!this.props.name) {
      return null;
    }

    return <input type="hidden" name={this.props.name} value={this.state.selection} />;
  }

  _hasHint() {
      throw new Error("STUB");
  }

  _hasFixedOptions() {
    return Array.isArray(this.props.fixedOptions) && this.props.fixedOptions.length;
  }

  render() {
    const inputClasses = {};
    inputClasses[this.props.customClasses?.input] = Boolean(this.props.customClasses?.input);
    const inputClassList = classNames(inputClasses);

    const classes = {
      [DEFAULT_CLASS]: this.props.defaultClassNames
    };
    classes[this.props.className ? this.props.className : ''] = Boolean(this.props.className);
    const classList = classNames(classes);

    return (
      <TypeaheadWrapper
        className={classList}
        ref={this.root}
        tabIndex={0}
        onKeyDown={this._onKeyDown}
        onKeyPress={this.props.onKeyPress}
        onKeyUp={this.props.onKeyUp}
        onFocus={this._onFocus}
        light={this.props.light}
      >
        {this._renderHiddenInput()}
        {this.props.searchable ? (
          <InputBox>
            <TypeaheadInput
              ref={this.entry}
              type="text"
              disabled={this.props.disabled}
              {...this.props.inputProps}
              placeholder={this.props.placeholder}
              className={inputClassList}
              value={this.state.entryValue}
              onChange={this._onChange}
              onBlur={this._onBlur}
              light={this.props.light}
            />
            <InputIcon>
              <this.props.inputIcon height="18px" />
            </InputIcon>
          </InputBox>
        ) : null}
        {this._renderIncrementalSearchResults()}
      </TypeaheadWrapper>
    );
  }
}

polyfill(Typeahead);

export default Typeahead;
