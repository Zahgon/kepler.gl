// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {addDataToMap, addLayer} from '@kepler.gl/actions';
import {LisaAdditionalData} from '@openassistant/geoda';
import {saveAsDataset} from './utils';
import {guessDefaultLayer} from './kepler-tools/layer-creation-tool';
import {State} from '../components/ai-assistant-manager';

/**
 * Use LisaToolComponent adding a customized Lisa map layer to kepler.gl
 */
export function LisaToolComponent(props: LisaAdditionalData) {
    throw new Error("STUB");
}
