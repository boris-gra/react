import { AgGridReact } from "ag-grid-react";
import type { ColDef, GridApi, GridOptions, RowSelectionOptions } from "ag-grid-community";
import {
  AllCommunityModule, ModuleRegistry,
  // themeAlpine,
  themeBalham,
  // themeQuartz,
} from "ag-grid-community";
import type { MenuItemData } from "mui-nested-menu";
import { useEffect, useMemo, useState } from "react";
import { menuItemsData } from "../public/menu-load";
import { returnJSON, dateComparator, Image_click, height, filterParams } from "./suplements";
import { NestedDropdownImg } from "./NestedDropdownImg";
import { currentDate, verCount, verShort } from "./version";

ModuleRegistry.registerModules([AllCommunityModule]);

type GridRow = Record<string, unknown>;
type NewGreed = (url: string, title: string) => void;

// https://chromewebstore.google.com/search/CORS%20Unblock
// "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --user-data-dir="f:\dir_session\css1" --disable-web-security --allow-file-access-from-files
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with
// https://stackoverflow.com/questions/34607252/es6-import-module-from-url
// https://medium.com/@vincent.bocquet/dynamic-import-in-javascript-a-simple-guide-a808cff86458
const version = `ver 0.1.${verCount} ${verShort} compile ${currentDate} start ${new Date().toISOString().substring(0, 16)}`
const queryParams = new URLSearchParams(window.location.search);
let urlJson = ""
let menuItems: (newGreed: NewGreed) => MenuItemData = () => ({ label: "menu", items: [] });
let gridApi: GridApi | undefined

export const Greed = () => {
  let prevKeyDown: string | undefined
  // const urlDefault = "https://www.ag-grid.com/example-assets/olympic-winners.json"
  const [rowData, setRowData] = useState<GridRow[] | null>(null);
  const [colDefs, setColDefs] = useState<ColDef[] | null>(null);
  const [showRemark, setShowRemark] = useState<string>("");
  const [showCaption, setShowCaption] = useState<string>("");

    useEffect(() =>{
        console.log("useEffect")
        // https://karoldabrowski.com/blog/getting-parameters-from-url-in-a-react-application/
        let menuUrl = queryParams.get('menu') ?? '/menu-load.js'
        if (version.includes('flask') && (queryParams.get('cors') ?? 'y') === 'y'
            && (menuUrl.startsWith('http')))
            menuUrl = `${window.location.origin}/cors/${menuUrl.replace(/\//gi, '^')}`
        if (menuUrl[0] !== '/' && ! menuUrl.startsWith('http'))
            menuUrl = `/menus/${menuUrl}`
        load_menu(menuUrl)
        // load_menu читает queryParams и setters состояния; эффект намеренно
        // запускается один раз при монтировании компонента.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

  const defaultColDef: ColDef = {
    // flex: 1, // no horizontal scrolling
    minWidth: 50,
    // filter: "agMultiColumnFilter", // ag-grid-enterprise
    filter: "agTextColumnFilter",
    suppressHeaderMenuButton: true,
    suppressHeaderContextMenu: true,
  };

  const rowSelection = useMemo<RowSelectionOptions | "single" | "multiple">(() => {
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
      } ,
    onCellDoubleClicked: event => {
      const field = event.colDef.field;
      if (field)
        window.navigator.clipboard.writeText(event.data[field])
    },
    onCellKeyDown: event => {
      const keyDown = (event.event as KeyboardEvent | null | undefined)?.key;
      console.log(`onCellKeyPress=${keyDown}`)
      if (keyDown === "F2" ||
          (keyDown === "F1") && prevKeyDown === "Control")
        window.open("html/help.html")
      if ((keyDown === "c") && prevKeyDown === "Control") {
        if (!gridApi) return;
        const rows = gridApi.getSelectedRows();
        const firstRow = rows[0];
        if (!firstRow) return;
        setShowRemark("Trying to COPY text ...")
        const fields = Object.keys(firstRow)
        window.navigator.clipboard.writeText(
            fields.join(',') + '\n' +
            rows.map(row => {
              return fields.map(key => row[key]).join(',')
            }).join('\n')
        )
        setTimeout(() => setShowRemark(""), 1000) // https://builtin.com/software-engineering-perspectives/javascript-sleep
      }
      if ((keyDown === "c") && prevKeyDown === "Alt") {
        if (!gridApi) return;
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
      if (keyDown === "F9")
        refresh(queryParams.get('url') ?? '',queryParams.get('title') ?? '')
      prevKeyDown = keyDown
    },
  };

  return (
    <div style={{width: "100%", height: "96%"}}>
      <a className="Version right">{version}</a>
      <p className="caption right">{showCaption}</p>
      <p className="Try">{showRemark}</p>
      <div className="bar" >
        <NestedDropdownImg
            menuItemsData={menuItems(newGreed)}
            MenuProps={{elevation: 3}}
            ButtonProps={{variant: "outlined"}}
            onClick={() => console.log('Clicked')}
        />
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
            onClick={() => refresh(queryParams.get('url') ?? '',queryParams.get('title') ?? '')}
        />
      </div>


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
              if (!jsonObject) {
                setShowRemark("")
                return
              }
              const colDef: ColDef[] = Object.keys(jsonObject)
                  .map((key): ColDef => {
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
              if (title !== "") {
                setShowCaption(title)
                const titleElement = document.getElementById("title")
                if (titleElement) titleElement.innerHTML = title
              }
            }
        )
  }

  function newGreed(url: string, title: string) {
    console.log(`newGreed=${url}`)
    const queryParams = new URLSearchParams(window.location.search);
    const history = queryParams.get('history') ?? queryParams.get('hist') ?? queryParams.get('h')
    const menu = queryParams.get('menu')
      if (history === 'y' || history === 'yes') {
          if (menu !== null)
              window.open(`${window.location.origin}?url=${url}&title=${title}&h=y&menu=${menu}`, "_self");
          else
              window.open(`${window.location.origin}?url=${url}&title=${title}&h=y`, "_self");
      }
    else {
      gridApi?.paginationGoToFirstPage()
      gridApi?.setFilterModel(null)
      gridApi?.applyColumnState({defaultState: {sort: null},}) // reset sort for a similar column
      refresh(url, title)
    }
  }

  function getUrlTitle() {
      const menu = menuItems(newGreed);
      const title_uri = (menu.items ?? [])
          .filter(row => row.items === undefined
              && (row.callback?.toString().includes('http') ?? false))
          .map(row => {
              return {
                title: row.label ?? '',
                uri: row.callback?.toString().split('"')[1] ?? '',
              }
          })[0]
      console.log(title_uri)
      urlJson = queryParams.get('url') ?? title_uri?.uri ?? ""
      const title = queryParams.get('title') ?? title_uri?.title ?? "Greed for json"
      refresh(urlJson, title);
  }

    function load_menu(menuUrl: string) {
        console.log('menuUrl='+menuUrl)
        setShowRemark(`Trying  load menu ${menuUrl.substring(0,10)} ...`)
        if (process.env.NODE_ENV === "production")
            import(menuUrl) // dynamic import
                .then((module) => {
                    menuItems = module.menuItemsData
                    getUrlTitle()
                    setShowRemark("")
                })
                .catch((error) => {
                    console.log(`Error= ${error}`)
                    setShowRemark("MENU:" + error)
                });
        else {
            menuItems = menuItemsData // this 3 line for dev !!
            getUrlTitle()
            setShowRemark("")
        }
    }

};
