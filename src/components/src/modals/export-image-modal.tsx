// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {useEffect, useMemo} from 'react';
import styled from 'styled-components';
import ImagePreview from '../common/image-preview';
import {SetExportImageSettingUpdaterAction} from '@kepler.gl/actions';

import {
  EXPORT_IMG_RATIO_OPTIONS,
  EXPORT_IMG_RATIOS,
  OneXResolutionOption,
  TwoXResolutionOption,
  Resolution1024x768Option,
  Resolution1280x960Option,
  Resolution1600x1200Option,
  Resolution1920x1440Option,
  Resolution1280x720Option,
  Resolution1600x900Option,
  Resolution1920x1080Option,
  Resolution2560x1440Option
} from '@kepler.gl/constants';
import type {ExportResolutionOption} from '@kepler.gl/constants';
import type {ExportImage} from '@kepler.gl/types';
import {StyledModalContent, SelectionButton, CheckMark} from '../common/styled-components';
import Switch from '../common/switch';
import {injectIntl, IntlShape} from 'react-intl';
import {FormattedMessage} from '@kepler.gl/localization';

const ImageOptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 250px;

  .image-option-section {
    .image-option-section-title {
      font-weight: 500;
      font-size: 14px;
    }
  }

  .button-list {
    display: flex;
    flex-direction: row;
    padding: 8px 0px;
    flex-wrap: wrap;
    gap: 4px;
  }

  .resolution-dropdown {
    padding: 0px;
    margin-top: 8px;
    margin-bottom: 8px;

    select {
      width: 100%;
      padding: 6px 12px;
      border: 1px solid #d3d3d3;
      border-radius: 2px;
      font-size: 14px;
      cursor: pointer;
      background-color: white;
      font-family: inherit;
      appearance: none;
      height: 32px;

      &:hover {
        border-color: #999;
        background-color: #f9f9f9;
      }

      &:focus {
        outline: none;
        border-color: #0066cc;
        box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.1);
      }

      &:disabled {
        background-color: #f5f5f5;
        color: #999;
        cursor: not-allowed;
      }
    }
  }

  input {
    margin-right: 8px;
  }
`;

// Define resolution options for each ratio as constants
const SCREEN_RESOLUTION_OPTIONS = [OneXResolutionOption, TwoXResolutionOption];

const FOUR_BY_THREE_RESOLUTION_OPTIONS = [
  Resolution1024x768Option,
  Resolution1280x960Option,
  Resolution1600x1200Option,
  Resolution1920x1440Option
];

const SIXTEEN_BY_NINE_RESOLUTION_OPTIONS = [
  Resolution1280x720Option,
  Resolution1600x900Option,
  Resolution1920x1080Option,
  Resolution2560x1440Option
];

export interface ExportImageModalProps {
  exportImage: ExportImage;
  mapW: number;
  mapH: number;
  onUpdateImageSetting: (payload: SetExportImageSettingUpdaterAction['payload']) => void;
  cleanupExportImage: () => void;
  intl: IntlShape;
}

const ExportImageModalFactory = () => {
    throw new Error("STUB");
};

export default ExportImageModalFactory;
