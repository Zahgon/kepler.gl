// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useCallback, useState} from 'react';
import styled from 'styled-components';
import classnames from 'classnames';
import {FormattedMessage} from 'react-intl';
import Switch from '../../common/switch';
import InfoHelperFactory from '../../common/info-helper';
import {VertThreeDots} from '../../common/icons';
import {shouldForwardProp} from '../../common/styled-components';
import {Layer} from '@kepler.gl/layers';
import {LayerVisConfig} from '@kepler.gl/types';

export type LayerConfigGroupLabelProps = {
  label?: string;
  description?: string;
  collapsed?: boolean;
};

export type LayerConfigGroupProps = {
  layer?: Layer;
  label: string;
  property?: string;
  description?: string;
  collapsible?: boolean;
  expanded?: boolean;
  disabled?: boolean;
  onChange?: (newVisConfig: Partial<LayerVisConfig>) => void;
  IconComponent?: React.ElementType;
  children?: React.ReactNode;
};

export const StyledLayerConfigGroupAction = styled.div`
  display: flex;
  align-items: center;
  color: ${props => { throw new Error("STUB"); }};
`;

export const ConfigGroupCollapsibleContent = styled.div.attrs({
  className: 'layer-config-group__content__collapsible'
})`
  transition: max-height 0.3s ease-out;
  height: max-content;
  max-height: 1200px;
  overflow: auto;
`;

export const ConfigGroupCollapsibleHeader = styled.div.attrs({
  className: 'layer-config-group__header__collapsible'
})`
  overflow: visible;
  overflow: hidden;
  max-height: 0;
`;

export const StyledLayerConfigGroup = styled.div`
  padding-left: ${props => { throw new Error("STUB"); }}px;
  margin-bottom: ${props => { throw new Error("STUB"); }}px;

  &.disabled {
    opacity: 0.3;
    pointer-events: none;
  }
  &.collapsed {
    .layer-config-group__header__collapsible {
      overflow: visible;
      max-height: 600px;
    }
    .layer-config-group__content {
      .layer-config-group__content__collapsible {
        overflow: hidden;
        max-height: 0;
      }
    }
  }
`;

interface StyledConfigGroupHeaderProps {
  collapsible?: boolean;
}

export const StyledConfigGroupHeader = styled.div.withConfig({shouldForwardProp}).attrs({
  className: 'layer-config-group__header'
})<StyledConfigGroupHeaderProps>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  cursor: default;

  &:hover {
    ${props => { throw new Error("STUB"); }}
    .layer-config-group__label {
      color: ${props => { throw new Error("STUB"); }};
    }

    .layer-config-group__action {
      color: ${props => { throw new Error("STUB"); }};
    }
  }
`;

const ConfigGroupContent = styled.div`
  &.disabled {
    opacity: 0.3;
    pointer-events: none;
    * {
      pointer-events: none;
    }
  }
`;

LayerConfigGroupLabelFactory.deps = [InfoHelperFactory];

export function LayerConfigGroupLabelFactory(InfoHelper: ReturnType<typeof InfoHelperFactory>) {
    throw new Error("STUB");
}

LayerConfigGroupFactory.deps = [LayerConfigGroupLabelFactory];

function nop() {
    throw new Error("STUB");
}
function LayerConfigGroupFactory(
  LayerConfigGroupLabel: ReturnType<typeof LayerConfigGroupLabelFactory>
) {
  const LayerConfigGroup: React.FC<LayerConfigGroupProps> = ({
    label,
    children,
    property,
    layer,
    onChange = nop,
    collapsible = false,
    description = '',
    disabled = false,
    expanded = false,
    IconComponent = VertThreeDots
  }) => {
      throw new Error("STUB");
  };

  return LayerConfigGroup;
}

export default LayerConfigGroupFactory;
