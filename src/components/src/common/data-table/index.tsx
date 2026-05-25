// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import React, {Component, createRef, useMemo} from 'react';
import {ScrollSync, AutoSizer, OnScrollParams, GridProps, Index} from 'react-virtualized';
import styled, {withTheme} from 'styled-components';
import classnames from 'classnames';
import {createSelector} from 'reselect';
import get from 'lodash/get';
import debounce from 'lodash/debounce';
import {ArrowDown} from '../icons';

import {CellSizeCache} from './cell-size';

import Grid from './grid';
import HeaderCellFactory from './header-cell';

import {ColMeta} from '@kepler.gl/types';
import {parseFieldValue, getColumnFormatter, DataContainerInterface} from '@kepler.gl/utils';
import {adjustCellsToContainer} from './cell-size';

import {ALL_FIELD_TYPES} from '@kepler.gl/constants';

const defaultHeaderRowHeight = 55;
const defaultHeaderStatsControlHeight = 40;
const defaultRowHeight = 32;
const overscanColumnCount = 10;
const overscanRowCount = 10;
// The default scrollbar width can range anywhere from 12px to 17px
const browserScrollBarWidth = 17;
const fieldToAlignRight = {
  [ALL_FIELD_TYPES.integer]: true,
  [ALL_FIELD_TYPES.real]: true
};

const pinnedClassList = {
  header: 'pinned-columns--header pinned-grid-container',
  rows: 'pinned-columns--rows pinned-grid-container'
};

const unpinnedClassList = {
  header: 'unpinned-columns--header unpinned-grid-container',
  rows: 'unpinned-columns--rows unpinned-grid-container'
};

type ContainerProps = {
  $hasCustomScrollBarStyle?: boolean;
};

export const Container = styled.div<ContainerProps>`
  display: flex;
  font-size: 11px;
  flex-grow: 1;
  color: ${props => { throw new Error("STUB"); }};
  width: 100%;
  position: relative;
  .ReactVirtualized__Grid:focus,
  .ReactVirtualized__Grid:active {
    outline: 0;
  }
  .body-grid {
    ${props => { throw new Error("STUB"); }}
  }

  .cell {
    &::-webkit-scrollbar {
      display: none;
    }
  }

  *:focus {
    outline: 0;
  }

  .results-table-wrapper {
    position: relative;
    min-height: 100%;
    max-height: 100%;
    display: flex;
    flex-direction: row;
    flex-grow: 1;
    overflow: hidden;

    .scroll-in-ui-thread.pinned-columns--header {
      overflow: hidden;
      border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
      padding-bottom: ${browserScrollBarWidth}px;
    }
    .scroll-in-ui-thread.unpinned-columns--header {
      width: 100vw;
      overflow: hidden;
      border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
      // leave room for scrollbar
      padding-bottom: ${browserScrollBarWidth}px;
    }

    .scroll-in-ui-thread::after {
      content: '';
      height: 100%;
      left: 0;
      position: absolute;
      pointer-events: none;
      top: 0;
      width: 100%;
    }

    .grid-row {
      position: relative;
      display: flex;
      flex-direction: row;
    }
    .grid-column {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
    }
    .pinned-grid-container {
      flex: 0 0 75px;
      z-index: 10;
      position: absolute;
      left: 0;
      top: 0;
      border-right: 2px solid ${props => { throw new Error("STUB"); }};
    }
    .even-row {
      background-color: ${props => { throw new Error("STUB"); }};
    }
    .odd-row {
      background-color: ${props => { throw new Error("STUB"); }};
    }
    .cell,
    .header-cell {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      text-align: center;
      overflow: hidden;
      // header border is rendered by header container
      border-bottom: 0;
      .n-sort-idx {
        font-size: 9px;
      }
    }
    .cell {
      border-bottom: 1px solid ${props => { throw new Error("STUB"); }};
      border-right: 1px solid ${props => { throw new Error("STUB"); }};
      white-space: nowrap;
      overflow: auto;
      padding: 0 ${props => { throw new Error("STUB"); }}px;
      font-size: ${props => { throw new Error("STUB"); }}px;

      .result-link {
        text-decoration: none;
      }
    }
    .cell.end-cell,
    .header-cell.end-cell {
      border-right: none;
      padding-right: ${props => { throw new Error("STUB"); }}px;
    }
    .cell.first-cell,
    .header-cell.first-cell {
      padding-left: ${props => { throw new Error("STUB"); }}px;
    }
    .cell.bottom-cell {
      border-bottom: none;
    }
    .cell.align-right {
      align-items: flex-end;
    }
  }

  &:focus {
    outline: none;
  }
`;

const defaultColumnWidth = 200;

export type SortColumn = {
  column?: string;
  mode?: string;
};

const columnWidthFunction =
  (columns, cellSizeCache, ghost?) =>
  ({index}) => {
      throw new Error("STUB");
  };

interface GetRowCellProps {
  dataContainer: DataContainerInterface | null;
  columns: (string & {ghost?: boolean})[];
  column: string;
  colMeta;
  rowIndex: number;
  sortOrder?: number[] | null;
}

/*
 * This is an accessor method used to generalize getting a cell from a data row
 */
const defaultGetRowCell = (
  {dataContainer, columns, column, colMeta, rowIndex, sortOrder}: GetRowCellProps,
  formatter
) => {
    throw new Error("STUB");
};

type StatsControlProps = {
  top: number;
  showStats?: boolean;
};

const StyledStatsControl = styled.div<StatsControlProps>`
  height: ${props => { throw new Error("STUB"); }}px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: stretch;
  position: absolute;
  top: ${props => { throw new Error("STUB"); }}px;
  font-family: ${props => { throw new Error("STUB"); }}px;
  font-size: 12px;
  color: ${props => { throw new Error("STUB"); }};
  background-color: ${props => { throw new Error("STUB"); }};
  &:hover {
    cursor: pointer;
  }

  > div {
    padding: 0px 24px;
    display: flex;
    align-items: center;

    svg {
      margin-left: 12px;
      transition: transform 0.5s ease;
      transform: rotate(${props => { throw new Error("STUB"); }}deg);
    }
  }
`;

const StatsControl = ({
  top,
  showStats,
  toggleShowStats
}: {
  top: number;
  showStats?: boolean;
  toggleShowStats: () => void;
}) => { throw new Error("STUB"); };

interface TableSectionProps {
  classList?: {
    header: string;
    rows: string;
  };
  isPinned?: boolean;
  columns: (string & {ghost?: boolean})[];
  headerGridProps?;
  fixedWidth?: number | null;
  fixedHeight?: number | null;
  onScroll?: (params: OnScrollParams) => void;
  scrollTop?: number;
  dataGridProps: {
    rowHeight: number | ((params: Index) => number);
    rowCount: number;
  } & Partial<GridProps>;
  columnWidth?;
  setGridRef?: (ref: HTMLDivElement | null) => void;
  headerCellRender?;
  dataCellRender?;
  scrollLeft?: number;
}

export const TableSection = ({
  classList,
  isPinned,
  columns,
  headerGridProps,
  fixedWidth,
  fixedHeight = undefined,
  onScroll,
  scrollTop,
  dataGridProps,
  columnWidth,
  setGridRef = undefined,
  headerCellRender,
  dataCellRender,
  scrollLeft = 0
}: TableSectionProps) => {
    throw new Error("STUB");
};

export interface DataTableProps {
  dataId?: string;
  hasStats?: boolean;
  cellSizeCache?: CellSizeCache;
  pinnedColumns?: string[];
  columns: (string & {ghost?: boolean})[];
  fixedWidth?: number | null;
  theme?: any;
  dataContainer: DataContainerInterface | null;
  fixedHeight?: number | null;
  colMeta: ColMeta;
  sortColumn: SortColumn;
  sortTableColumn: (column: string, mode?: string) => void;
  pinTableColumn: (column: string) => void;
  setColumnDisplayFormat?: (formats: {[key: string]: string}) => void;
  copyTableColumn: (column: string) => void;
  sortOrder?: number[] | null;
  showStats?: boolean;
  hasCustomScrollBarStyle?: boolean;
  getRowCell?: (renderDataCellProps: GetRowCellProps, formatter: any) => string | number;
}

interface DataTableState {
  cellSizeCache?: CellSizeCache;
  moreOptionsColumn?;
  ghost?;
  showStats?: boolean;
}

const DUMMY_STYLE = {};

DataTableFactory.deps = [HeaderCellFactory];
function DataTableFactory(
  HeaderCell: ReturnType<typeof HeaderCellFactory>
): React.ComponentType<DataTableProps> {
  class DataTable extends Component<DataTableProps, DataTableState> {
    static defaultProps = {
      dataContainer: null,
      pinnedColumns: [],
      colMeta: {},
      cellSizeCache: {},
      sortColumn: {},
      fixedWidth: null,
      fixedHeight: null,
      theme: {},
      hasStats: false,
      hasCustomScrollBarStyle: true
    };

    pinnedGrid: HTMLDivElement | null = null;
    unpinnedGrid: HTMLDivElement | null = null;
    hasMounted = false;

    state: DataTableState = {
      cellSizeCache: {},
      moreOptionsColumn: null,
      showStats: true
    };

    componentDidMount() {
        throw new Error("STUB");
    }

    componentDidUpdate(prevProps) {
        throw new Error("STUB");
    }

    componentWillUnmount() {
        throw new Error("STUB");
    }

    root = createRef<HTMLDivElement>();
    columns = (props: DataTableProps) => { throw new Error("STUB"); };
    pinnedColumns = (props: DataTableProps) => { throw new Error("STUB"); };
    unpinnedColumns = createSelector(this.columns, this.pinnedColumns, (columns, pinnedColumns) =>
      { throw new Error("STUB"); }
    );

    toggleMoreOptions = moreOptionsColumn => {
      if (this.hasMounted)
        this.setState({
          moreOptionsColumn:
            this.state.moreOptionsColumn === moreOptionsColumn ? null : moreOptionsColumn
        });
    };
    toggleShowStats = () => {
        throw new Error("STUB");
    };
    getCellSizeCache = () => {
        throw new Error("STUB");
    };

    doScaleCellsToWidth = () => {
        throw new Error("STUB");
    };

    scaleCellsToWidth = debounce(this.doScaleCellsToWidth, 300);

    renderDataCell = (columns, isPinned, props: DataTableProps) => {
        throw new Error("STUB");
    };

    renderHeaderCell(columns, isPinned, props, toggleMoreOptions, moreOptionsColumn) {
      const HeaderCellRenderer = cellInfo => { throw new Error("STUB"); };
      return HeaderCellRenderer;
    }
    render() {
      const {
        dataContainer,
        pinnedColumns = [],
        theme = {},
        fixedWidth,
        fixedHeight = 0,
        hasStats,
        hasCustomScrollBarStyle
      } = this.props;
      const unpinnedColumns = this.unpinnedColumns(this.props);

      const {cellSizeCache = {}, moreOptionsColumn, ghost, showStats} = this.state;
      const unpinnedColumnsGhost = ghost
        ? [...unpinnedColumns, {ghost: true} as string & {ghost: boolean}]
        : unpinnedColumns;
      const pinnedColumnsWidth = pinnedColumns.reduce(
        (acc, val) => { throw new Error("STUB"); },
        0
      );

      const hasPinnedColumns = Boolean(pinnedColumns.length);
      const {
        headerRowHeight = defaultHeaderRowHeight,
        headerStatsControlHeight = defaultHeaderStatsControlHeight,
        headerRowWStatsHeight = defaultHeaderRowHeight,
        rowHeight = defaultRowHeight
      } = theme;

      const headerGridProps = {
        cellSizeCache,
        className: 'header-grid',
        height: !hasStats
          ? headerRowHeight
          : showStats
          ? headerRowWStatsHeight
          : headerRowHeight + headerStatsControlHeight,
        rowCount: 1,
        rowHeight: !hasStats
          ? headerRowHeight
          : showStats
          ? headerRowWStatsHeight
          : headerRowHeight + headerStatsControlHeight
      };

      const dataGridProps = {
        cellSizeCache,
        overscanColumnCount,
        overscanRowCount,
        rowCount: dataContainer ? dataContainer.numRows() : 0,
        rowHeight
      };

      return (
        <Container
          className="data-table-container"
          ref={this.root}
          $hasCustomScrollBarStyle={hasCustomScrollBarStyle}
        >
          {Object.keys(cellSizeCache).length ? (
            <>
              <ScrollSync>
                {({onScroll, scrollLeft, scrollTop}) => {
                              throw new Error("STUB");
                          }}
              </ScrollSync>
              {hasStats ? (
                <StatsControl
                  top={headerRowHeight}
                  showStats={showStats}
                  toggleShowStats={this.toggleShowStats}
                />
              ) : null}
            </>
          ) : null}
        </Container>
      );
    }
  }

  return withTheme(DataTable as React.ComponentType<DataTableProps>);
}

export default DataTableFactory;
