// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useMemo} from 'react';
import styled from 'styled-components';
import {useSelector, useDispatch} from 'react-redux';
import {IntlProvider} from 'react-intl';
import {flattenMessages} from '@kepler.gl/utils';
import {messages as keplerGlMessages} from '@kepler.gl/localization';

import {MapStyle} from '@kepler.gl/reducers';
import {SidePanelTitleFactory, Icons} from '@kepler.gl/components';
import {VisState} from '@kepler.gl/schemas';

import {AiAssistantState} from '../index';
import {updateAiAssistantConfig} from '../actions';
import {AiAssistantConfig} from './ai-assistant-config';
import {AiAssistantComponent} from './ai-assistant-component';
import {messages} from '../localization';

const StyledAiAssistantPanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  pointer-events: none !important; /* prevent padding from blocking input */
  flex-grow: 1;
  justify-content: space-between;
  overflow: hidden;
  height: 100%;
  width: 100%;
  & > * {
    /* all children should allow input */
    pointer-events: all;
  }
`;

const StyledAiAssistantPanel = styled.div`
  top: 0;
  background-color: ${props => { throw new Error("STUB"); }};
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: hidden;
`;

const StyledAiAssistantPanelHeader = styled.div`
  padding: 16px 16px 4px 16px;
  border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
`;

const StyledAiAssistantPanelContent = styled.div`
  ${props => { throw new Error("STUB"); }};
  color: ${props => { throw new Error("STUB"); }};
  padding: 10px 0px 10px 0px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const SidePanelTitle = SidePanelTitleFactory();

export type State = {
  demo: {
    keplerGl: {
      map: {
        uiState: {locale: string};
        visState: VisState;
        mapStyle: MapStyle;
      };
    };
    aiAssistant: AiAssistantState;
  };
};

export function AiAssistantPanel() {
    throw new Error("STUB");
}
