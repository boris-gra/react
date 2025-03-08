import {AgGridReact} from "ag-grid-react";
import {
  AllCommunityModule, ModuleRegistry,
  ColDef,
  GridOptions,
  RowSelectionOptions,
  // themeAlpine,
  themeBalham,
  // themeQuartz,
} from "ag-grid-community";
// @ts-ignore
import React, {useState, useMemo} from "react";
import {returnJSON, BarMenu,dateComparator, filterParams} from "./suplements";

ModuleRegistry.registerModules([AllCommunityModule]);
if (process.env.NODE_ENV === 'production')
  console.log = () => {}  // block all console.log
// https://karoldabrowski.com/blog/getting-parameters-from-url-in-a-react-application/
const queryParams = new URLSearchParams(window.location.search);
const urlD = "https://www.ag-grid.com/example-assets/olympic-winners.json"
let urlJson = queryParams.get('url') ?? urlD
const title = queryParams.get('title') ?? "Greed for json"
console.log(title);
console.log(urlJson);
let gridApi
// Create root component
export const App = () => {
  let prevKeyDown: string
  const [rowData, setRowData] = useState<{}[]>(null);
  const [colDefs, setColDefs] = useState<{}[]>(null);
  const [showRemark, setShowRemark] = useState<string>("");
  const [showCaption, setShowCaption] = useState<string>("");

  const defaultColDef: ColDef = {
    // flex: 1, // no horizontal scrolling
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
    defaultColDef: defaultColDef,
    rowSelection:rowSelection,
    headerHeight:25,
    rowHeight:25,
    pagination:true, // divide by page
    paginationAutoPageSize:true,
    theme:themeBalham,
    rowClassRules: {
      // row style function
      "sick-days-warning": params => {
        const numSickDays = params.data.sickDays;
        return numSickDays > 4 && numSickDays <= 6;
      },
      // row style expression
      "Australia": "data.country == 'Australia'",
      "Russia": "data.country == 'Russia'",
      "Canada": "data.country == 'Canada'",
      "cl1": "data.status == 'admin'",
      "cl2": "data.status == 'foodmaker'",
      "cl3": "data.status == 'feedmaker'",
    },
    getRowClass : params => {
      if (params.rowIndex % 2 === 0)
        return 'liteGray';
    },
    onGridReady: params => {
      gridApi = params.api
      refresh(urlJson, title);
      } ,
    onCellDoubleClicked: event => window.navigator.clipboard.writeText(event.data[event.colDef.field]),
    onCellKeyDown: event => {
      // @ts-ignore
      let keyDown = event.event.key
      console.log(`onCellKeyPress=${keyDown}`)
      if (keyDown == "F2" ||
          (keyDown == "F1") && prevKeyDown == "Control")
        window.open("html/help.html")
      if ((keyDown == "c") && prevKeyDown == "Control") {
        setShowRemark("Trying to COPY text ...")
        const fields = Object.keys(gridApi.getSelectedRows()[0])
        window.navigator.clipboard.writeText(
            fields.join(',') + '\n' +
            gridApi.getSelectedRows().map(row => {
              return fields.map(key => row[key]).join(',')
            }).join('\n')
        )
        setTimeout(() => setShowRemark(""), 1000) // https://builtin.com/software-engineering-perspectives/javascript-sleep
      }
      if ((keyDown == "c") && prevKeyDown == "Alt") {
        setShowRemark("Trying to COPY json ...")
        window.navigator.clipboard.writeText(
            JSON.stringify(gridApi.getSelectedRows())
                .replace('}]','\n}]')
                .replace(/{/gi,'{\n  ')
                .replace(/},{/gi,'\n},{')
                .replace(/,/gi,',\n  ')
                .replace(/},\n {2}{/gi,'},\n{')
        )
        setTimeout(() => setShowRemark(""), 1000)
      }
      if (keyDown == "F9")
        refresh(urlJson);
      prevKeyDown = keyDown
    },
  };

  return (
    <div style={{width: "100%", height: "96%"}}>
      <BarMenu caption={showCaption} remark={showRemark} onMenu={() => console.log('Clicked')}
               onHelp={() => window.open("html/help.html")} onRefresh={newGreed}/>
      <AgGridReact
          gridOptions={gridOptions}
          rowData={rowData}
          columnDefs={colDefs}
      />
    </div>
  );

  function refresh(url: string, title: string = "") {
    if (url === "")
      url = urlJson
    setShowRemark("Trying to fetch ...")
    returnJSON(new URL(url))
        .then(json => {
              urlJson = url
              setRowData(json)
              const jsonObject = json[0]
              const colDef = Object.keys(jsonObject)
                  .map(key => {
                    if (typeof (jsonObject[key]) === "number")
                      return {
                        field: key,
                        type: 'numericColumn',
                        width: 70,
                        headerClass: 'ag-right-aligned-header',
                        cellClass: 'ag-right-aligned-cell',
                        filter: 'agNumberColumnFilter'
                      }
                    else if (typeof (jsonObject[key]) === "string" && key.toUpperCase().indexOf("DATE") >= 0)
                      return {
                        field: key,
                        width: 100,
                        filter: 'agDateColumnFilter',
                        filterParams: {comparator: filterParams},
                        comparator: dateComparator,
                      }
                    else return {field: key, width: 160}
                  })
              console.log(colDef)
              setColDefs(colDef)
              setShowRemark("")
              if (title != "") {
                setShowCaption(title)
                document.getElementById("title").innerHTML = title
              }
            }
        )
  }

  function newGreed(url: string, title: string) {
    const queryParams = new URLSearchParams(window.location.search);
    const history = queryParams.get('history') ?? queryParams.get('hist') ?? queryParams.get('h')
    if (history === 'y' || history === 'yes')
      window.open(`${window.location.origin}?url=${url}&title=${title}&h=y`, "_self");
    else {
      gridApi.paginationGoToFirstPage()
      gridApi.setFilterModel(null)
      gridApi.applyColumnState({defaultState: {sort: null},}) // reset sort for a similar column
      refresh(url, title)
    }
  }

};
