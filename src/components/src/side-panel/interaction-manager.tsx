// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import {useIntl} from 'react-intl';

import {InteractionConfig} from '@kepler.gl/types';
import {VisStateActions} from '@kepler.gl/actions';
import {Datasets} from '@kepler.gl/table';

import InteractionPanelFactory from './interaction-panel/interaction-panel';
import PanelTitleFactory from './panel-title';

import {PanelMeta} from './common/types';

type InteractionManagerProps = {
  interactionConfig: InteractionConfig;
  datasets: Datasets;
  visStateActions: typeof VisStateActions;
  panelMetadata: PanelMeta;
};

InteractionManagerFactory.deps = [InteractionPanelFactory, PanelTitleFactory];

function InteractionManagerFactory(
  InteractionPanel: ReturnType<typeof InteractionPanelFactory>,
  PanelTitle: ReturnType<typeof PanelTitleFactory>
) {
    throw new Error("STUB");
}

export default InteractionManagerFactory;
