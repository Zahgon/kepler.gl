// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useState} from 'react';
import styled from 'styled-components';
import {useSelector, useDispatch} from 'react-redux';
import {
  Input,
  PanelLabelWrapper,
  ItemSelector,
  RangeSliderFactory,
  Button,
  LoadingSpinner,
  appInjector,
  Checkbox
} from '@kepler.gl/components';
import {State} from '../index';
import ApiKey from '../icons/api-key';
import {PROVIDER_MODELS, PROVIDER_DEFAULT_BASE_URLS} from '../config/models';
import {useLocalStorage} from 'usehooks-ts';
import {GetAssistantModelByProvider} from '@openassistant/core';
import {updateAiAssistantConfig} from '../actions';
import {FormattedMessage, useIntl} from 'react-intl';

const SectionTitle = styled.div`
  font-size: ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  text-transform: capitalize;
`;

const StyledAiAssistantConfig = styled.div`
  padding: 12px;
  font-size: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  height: 100%;

  .api-key-input {
    box-shadow: ${props => { throw new Error("STUB"); }};
    width: 100%;
    .api-key-input__icon {
      position: absolute;
      height: ${props => { throw new Error("STUB"); }}px;
      width: 30px;
      padding-left: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: ${props => { throw new Error("STUB"); }};
    }

    input {
      padding: 4px 36px;
      height: ${props => { throw new Error("STUB"); }}px;
      caret-color: unset;
    }
  }
`;

// Ollama model input wrapper: checkbox + 'Input Model Name:' + input
// all children element have width based on the content
const OllamaModelInputWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
`;

const StyledWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const StyledItemSelector = styled(ItemSelector)`
  .item-selector__dropdown {
    padding-left: 10px;
    border-radius: 4px;
  }
  .active {
    border-color: ${props => { throw new Error("STUB"); }};
    border-radius: 4px 4px 0px 0px !important;
  }
  width: 100%;
`;

const StyleSliderWrapper = styled.div`
  width: 100%;
  align-self: flex-start;
  height: 32px;
  display: flex;
  align-items: center;
  .kg-range-slider__input {
    height: 32px;
    text-align: center;
    padding: 3px 6px;
  }
  .kg-slider {
    padding-left: 6px;
  }
  .kg-range-slider {
    padding: 0px !important;
  }
`;

const StyledButton = styled.div`
  width: 100%;
  align-self: flex-start;
  margin-top: 12px;

  button div {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-right: 4px;
  }
`;

const StyleErrorMessage = styled.div`
  font-size: ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  border-radius: 4px;
  padding: 4px 8px;
  color: ${props => { throw new Error("STUB"); }};
`;

const RangeSlider = appInjector.get(RangeSliderFactory);

export function AiAssistantConfig() {
    throw new Error("STUB");
}
