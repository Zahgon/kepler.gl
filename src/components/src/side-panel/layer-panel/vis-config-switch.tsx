// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React from 'react';
import styled from 'styled-components';
import InfoHelperFactory from '../../common/info-helper';
import Switch from '../../common/switch';
import {SidePanelSection, PanelLabel} from '../../common/styled-components';
import {FormattedMessage} from '@kepler.gl/localization';
import {capitalizeFirstLetter} from '@kepler.gl/utils';
import {Layer} from '@kepler.gl/layers';

type VisConfigSwitchProps = {
  layer: Layer;
  property: string;
  onChange: (v: Record<string, boolean>) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
};

const StyledVisConfigSwitch = styled.div`
  display: flex;
  justify-content: space-between;

  .vis-config-switch__title {
    display: flex;
  }
`;

VisConfigSwitchFactory.deps = [InfoHelperFactory];
function VisConfigSwitchFactory(InfoHelper: ReturnType<typeof InfoHelperFactory>) {
  const VisConfigSwitch: React.FC<VisConfigSwitchProps> = ({
    layer: {id, config},
    property,
    onChange,
    label,
    description,
    disabled
  }) => { throw new Error("STUB"); };

  return VisConfigSwitch;
}
export default VisConfigSwitchFactory;
