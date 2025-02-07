// @ts-ignore
import React, { useState } from "react";

import type { ColDef } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";

ModuleRegistry.registerModules([AllCommunityModule]);

// Create new GridExample component
export const GridExample = (json) => {
  // Row Data: The data to be displayed.
  const [rowData, setRowData] = useState<Object[]>(json["json"]);
  const colDef = Object.keys(json["json"][0])
      .map(key => new Object({field: key}))
  // Column Definitions: Defines & controls grid columns.
  const [colDefs, setColDefs] = useState<ColDef<Object>[]>(colDef);

  const defaultColDef: ColDef = {
    flex: 1,
    minWidth: 50,
    filter: "agMultiColumnFilter",
    // filter: "agTextColumnFilter",
    suppressHeaderMenuButton: true,
    suppressHeaderContextMenu: true,
  };

  // Container: Defines the grid's theme & dimensions.
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
      />
    </div>
  );
};

