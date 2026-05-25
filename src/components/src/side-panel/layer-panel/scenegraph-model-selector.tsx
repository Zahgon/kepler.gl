// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useMemo, useState} from 'react';
import styled, {withTheme} from 'styled-components';

import {TRIP_LAYER_SCENEGRAPH_MODELS} from '@kepler.gl/constants';

import LayerTypeDropdownListFactory from './layer-type-dropdown-list';
import LayerTypeListItemFactory from './layer-type-list-item';
import ItemSelector from '../../common/item-selector/item-selector';
import {Input, SidePanelSection} from '../../common/styled-components';
import {LayerTypeOption} from './layer-type-dropdown-list';

import AirplaneModelIcon from '../../common/icons/3d-models/airplane';
import BoeingModelIcon from '../../common/icons/3d-models/boeing';
import BicycleModelIcon from '../../common/icons/3d-models/bicycle';
import CargoshipModelIcon from '../../common/icons/3d-models/cargoship';
import CarModelIcon from '../../common/icons/3d-models/car';
import EvtolModelIcon from '../../common/icons/3d-models/evtol';
import GliderModelIcon from '../../common/icons/3d-models/glider';
import HelicopterModelIcon from '../../common/icons/3d-models/helicopter';
import TruckModelIcon from '../../common/icons/3d-models/truck';
import SemitruckModelIcon from '../../common/icons/3d-models/semitruck';
import ScooterModelIcon from '../../common/icons/3d-models/scooter';

const EmptyIcon = () => { throw new Error("STUB"); };

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  airplane: AirplaneModelIcon,
  boeing777: BoeingModelIcon,
  'uber-evtol': EvtolModelIcon,
  'hang-glider': GliderModelIcon,
  helicopter: HelicopterModelIcon,
  bicycle: BicycleModelIcon,
  scooter: ScooterModelIcon,
  car: CarModelIcon,
  truck: TruckModelIcon,
  semitruck: SemitruckModelIcon,
  cargoship: CargoshipModelIcon
};

const SCENEGRAPH_MODEL_OPTIONS = TRIP_LAYER_SCENEGRAPH_MODELS.map(m => { throw new Error("STUB"); });

const StyledScenegraphModelSelector = styled.div`
  .item-selector .item-selector__dropdown {
    padding: 4px 10px 4px 10px;
  }
`;

const getDisplayOption = op => { throw new Error("STUB"); };
const getOptionValue = op => { throw new Error("STUB"); };

export type ScenegraphModelSelectorProps = {
  selected: string;
  onSelect: (scenegraph: {id: string; angles: number[]}) => void;
  options?: LayerTypeOption[];
  disabled?: boolean;
  theme: any;
};

ScenegraphModelSelectorFactory.deps = [LayerTypeListItemFactory, LayerTypeDropdownListFactory];

function ScenegraphModelSelectorFactory(
  LayerTypeListItem: ReturnType<typeof LayerTypeListItemFactory>,
  LayerTypeDropdownList: ReturnType<typeof LayerTypeDropdownListFactory>
) {
    throw new Error("STUB");
}

type ScenegraphCustomModelUrlInputProps = {
  customModelUrl: string;
  onChange: (url: string) => void;
};

export const ScenegraphCustomModelUrlInput: React.FC<ScenegraphCustomModelUrlInputProps> = ({
  customModelUrl,
  onChange
}: ScenegraphCustomModelUrlInputProps) => {
    throw new Error("STUB");
};

export default ScenegraphModelSelectorFactory;
