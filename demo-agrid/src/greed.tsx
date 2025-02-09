import { AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule, ModuleRegistry,
  ColDef,
  GridOptions,
  RowSelectionOptions,
  themeAlpine,
  themeBalham,
  themeQuartz,
} from "ag-grid-community";
// @ts-ignore
import React, { useState,useMemo } from "react";

ModuleRegistry.registerModules([AllCommunityModule]);

// Create new GridExample component
export const GridExample = (json) => {
  const [rowData, setRowData] = useState<Object[]>(json["json"]);
  const colDef = Object.keys(json["json"][0])
      .map(key => new Object({field: key}))
  const [colDefs, setColDefs] = useState<ColDef<Object>[]>(colDef);

  const defaultColDef: ColDef = {
    flex: 1,
    minWidth: 50,
    // filter: "agMultiColumnFilter", // ag-grid-enterprise
    filter: "agTextColumnFilter",
    suppressHeaderMenuButton: true,
    suppressHeaderContextMenu: true,
  };

  const rowSelection = useMemo
      < RowSelectionOptions | "single" | "multiple" > (() => {
        return {
          mode: 'multiRow',
          checkboxes: true,
          headerCheckbox: true,
          enableSelectionWithoutKeys: true,
          enableClickSelection: true,
        };
      }, []);

  const gridOptions: GridOptions = {
    rowData: rowData,
    columnDefs: colDefs,
    defaultColDef: defaultColDef,
    rowSelection:rowSelection,
    rowClassRules: {
      // row style function
      "Australia":params => params.data.country == "Australia" ,
      "Russia":params => params.data.country == "Russia" ,
      "sick-days-warning": params => {
        const numSickDays = params.data.sickDays;
        return numSickDays > 4 && numSickDays <= 6;
      },
      // row style expression
      "Canada": "data.country == 'Canada'",
    },
    onCellDoubleClicked: event => window.navigator.clipboard.writeText(event.data[event.colDef.field]),
    onCellKeyDown: event => {
      // @ts-ignore
      console.log(`onCellKeyPress=${event.event.key}`)
      // @ts-ignore
      if (event.event.key == "F2")
        window.open("src/assets/help.html")
      // @ts-ignore
      if (event.event.key == "F9")
        console.log(`onCellKeyPress=${JSON.stringify(event.data)}`)
    },
  };

  // Container: Defines the grid's theme & dimensions.
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <AgGridReact
        gridOptions = {gridOptions}
        pagination ={true} // divide by page
        paginationAutoPageSize ={true}
        theme={themeBalham}
        headerHeight ={25}
        rowHeight ={25}
      />
    </div>
  );
};
