// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {Layer, LayersList} from '@deck.gl/core';
import {ClipExtension} from '@deck.gl/extensions';
import {
  MVTLayer as _MVTLayer,
  TileLayer,
  // @ts-expect-error deck.gl 9 internal
  _getURLFromTemplate,
  // @ts-expect-error deck.gl 9 internal
  _TileLoadProps,
  _Tile2DHeader
} from '@deck.gl/geo-layers';
import {incrementVectorTileLoading, decrementVectorTileLoading} from './loading-counter';

/*
  Custom MVT layer that works with MVTSource and PMTileSource.
  Changes:
    - getTileData: handles props.getTileData.
    - renderSubLayers: removed coordinates logic present in original MVTLayer:renderSubLayers.
    - renderSubLayers: set clipBounds.
    - loaders.gl & older deck.gl: geojson-table: data = data.features
*/

// @ts-expect-error need to patch private methods because of newer loaders.gl
export class MVTLayer<ExtraProps> extends _MVTLayer<ExtraProps> {
  static layerName = 'MVTLayer';

  async getTileData(tile: _TileLoadProps): Promise<any> {
    const {getTileData} = this.props;
    const {data} = this.state;

    tile.url =
      typeof data === 'string' || Array.isArray(data) ? _getURLFromTemplate(data, tile) : null;
    if (getTileData) {
      incrementVectorTileLoading();
      try {
        return await getTileData(tile);
      } finally {
        decrementVectorTileLoading();
      }
    }
    return null;
  }

  renderSubLayers(
    props: TileLayer['props'] & {
      id: string;
      data: any;
      _offset: number;
      tile: any;
      clipBounds?: number[];
    }
  ): Layer | null | LayersList {
      throw new Error("STUB");
  }

  getHighlightedObjectIndex(tile: _Tile2DHeader): number {
      throw new Error("STUB");
  }
}

function getFeatureUniqueId(feature, uniqueIdProperty: string | undefined) {
    throw new Error("STUB");
}

function getFeatureLayerName(feature): string | null {
    throw new Error("STUB");
}

function isFeatureIdDefined(value: unknown): boolean {
    throw new Error("STUB");
}
