// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {CHANNEL_SCALES, SCALE_TYPE_NAMES} from '@kepler.gl/constants';
import {FormattedMessage} from '@kepler.gl/localization';
import {ColorUI, LayerVisConfig} from '@kepler.gl/types';
import {camelize} from '@kepler.gl/utils';
import {Layer, VisualChannel} from '@kepler.gl/layers';
import {default as React, useCallback} from 'react';
import {Field} from '@kepler.gl/types';
import ItemSelector from '../../common/item-selector/item-selector';
import {PanelLabel, SidePanelSection} from '../../common/styled-components';
import ColorScaleSelectorFactory from './color-scale-selector';
import {KeplerTable} from '@kepler.gl/table';

const SizeScaleSelector = ({...dropdownSelectProps}: any) => { throw new Error("STUB"); };

export type DimensionScaleSelectorProps = {
  layer: Layer;
  channel: VisualChannel;
  label?: string;
  dataset: KeplerTable | undefined;
  onChange: (
    newConfig: {[key: string]: Field | null | string},
    key: string,
    newVisConfig?: Partial<LayerVisConfig>
  ) => void;
  setColorUI: (range: string, newConfig: {[key in keyof ColorUI]: ColorUI[key]}) => void;
};

DimensionScaleSelectorFactory.deps = [ColorScaleSelectorFactory];

function DimensionScaleSelectorFactory(
  ColorScaleSelector: ReturnType<typeof ColorScaleSelectorFactory>
): React.FC<DimensionScaleSelectorProps> {
    throw new Error("STUB");
}

export default DimensionScaleSelectorFactory;
