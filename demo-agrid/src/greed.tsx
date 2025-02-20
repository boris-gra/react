import {AgGridReact} from "ag-grid-react";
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
import React, {useState, useMemo} from "react";
import {Image_click, newGreed, returnJSON} from "./suplements";
import {NestedDropdown} from "mui-nested-menu";
import {menuItemsData} from "./menu";
import {currentDate, verCount, verShort} from "./version";

ModuleRegistry.registerModules([AllCommunityModule]);

export const height = 30
// https://karoldabrowski.com/blog/getting-parameters-from-url-in-a-react-application/
const queryParams = new URLSearchParams(window.location.search);
// const urlD = "https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"
const urlD = "https://www.ag-grid.com/example-assets/olympic-winners.json"
let urlJson = queryParams.get('url') ?? urlD
const title = queryParams.get('title') ?? "Greed for json"
document.getElementById("title").innerHTML=title
console.log(title);
console.log(urlJson);
const version = `ver 0.1.${verCount} ${verShort} compile ${currentDate} start ${new Date().toISOString().substring(0,16)}`

export var refreshGreed: (url) => void = () => {}

// Create new GridExample component
export const GridExample = () => {
  console.log("GridExample")
  var prevKeyDown
  // var gridApi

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

  const [rowData, setRowData] = useState<Object[]>(null);
  const [colDefs, setColDefs] = useState<Object[]>(null);
  const [showTry, setShowTrya] = useState<string>(null);

  const gridOptions: GridOptions = {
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
    onGridReady: _ => {
      // gridApi = params.api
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
      <a className="Version right">{version}</a>
      <p className={showTry}>Trying to fetch ...</p>
      <nav>
        <ul className={"topmenu"}>
          <li>
            <NestedDropdown
                // children = {??}
                menuItemsData={menuItemsData}
                MenuProps={{elevation: 3}}
                ButtonProps={{variant: 'outlined'}}
                onClick={() => console.log('Clicked')}
            />
          </li>
        </ul>
        <Image_click
            srs="img/help.png"
            title={"Help"}
            height={height}
            onClick={() => window.open("html/help.html")}
        />
        <Image_click
            srs="img/refresh.png"
            title={"refresh"}
            height={height}
            onClick={() => newGreed("", "")}
        />
      </nav>
      <AgGridReact
        gridOptions = {gridOptions}
        rowData={rowData}
        columnDefs={colDefs}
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
    setShowTrya("Try show")
    returnJSON(new URL(url))
        .then(json => {
              urlJson = url
              setRowData(json)
              const colDef = Object.keys(json[0])
                  .map(key => new Object({field: key}))
              setColDefs(colDef)
              setShowTrya("Try hide")
            }
        )
  }

};
