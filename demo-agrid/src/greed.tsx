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
import {returnJSON} from "./suplements";

ModuleRegistry.registerModules([AllCommunityModule]);

// https://karoldabrowski.com/blog/getting-parameters-from-url-in-a-react-application/
const queryParams = new URLSearchParams(window.location.search);
// const urlD = "https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"
const urlD = "https://www.ag-grid.com/example-assets/olympic-winners.json"
let urlJson = queryParams.get('url') ?? urlD
const title = queryParams.get('title') ?? "Greed for json"
document.getElementById("title").innerHTML=title
console.log(title);
console.log(urlJson);

export var refreshGreed: (url) => void = () => {}

// Create new GridExample component
export const GridExample = () => {
  console.log("GridExample")
  var prevKeyDown
  var gridApi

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


  // const [rowData, setRowData] = useState<Object[]>(null);
  // const [colDefs, setColDefs] = useState<Object[]>(null);

  const gridOptions: GridOptions = {
    // rowData: rowData,
    // columnDefs: colDefs,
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
    onGridReady: params => {
      gridApi = params.api
      refresh(urlJson);
      } ,
    onCellDoubleClicked: event => window.navigator.clipboard.writeText(event.data[event.colDef.field]),
    onCellKeyDown: event => {
      // @ts-ignore
      var keyDown = event.event.key
      console.log(`onCellKeyPress=${keyDown}`)
      if (keyDown == "F2" ||
          (keyDown == "F1") && prevKeyDown == "Control")
        window.open("html/help.html")
      if (keyDown == "F9")
        refresh(urlJson);
      prevKeyDown = keyDown
    },
  };
  refreshGreed = refresh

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

  function refresh(url) {
    if (url === "")
      url = urlJson
    returnJSON(new URL(url))
        .then(json => {
          urlJson = url
              gridApi.setGridOption("rowData", json)
              const colDef = Object.keys(json[0])
                  .map(key => new Object({field: key}))
              gridApi.setGridOption("columnDefs", colDef)
              // gridApi.redrawRows()
            }
        )
  }

};
