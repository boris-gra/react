// @ts-ignore
import React, { useState } from "react";

import type { ColDef } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";

ModuleRegistry.registerModules([AllCommunityModule]);

// Row Data Interface
// interface IRow {
//   make: string;
//   model: string;
//   price: number;
//   electric: boolean;
// }

// Row Data Interface
// interface IRow {
//   id: number;
//   status: string;
//   company: string;
//   address: string;
// }
// Create new GridExample component
export const GridExample = (json) => {
  // Row Data: The data to be displayed.
  // console.log(json["json"])
  const [rowData, setRowData] = useState<Object[]>(json["json"]
  //     [
  //   { make: "Tesla", model: "Model Y", price: 64950, electric: true },
  //   { make: "Ford", model: "F-Series", price: 33850, electric: false },
  //   { make: "Toyota", model: "Corolla", price: 29600, electric: false },
  //   { make: "Mercedes", model: "EQA", price: 48890, electric: true },
  //   { make: "Fiat", model: "500", price: 15774, electric: false },
  //   { make: "Nissan", model: "Juke", price: 20675, electric: false },
  // ]
  );
  const keys = Object.keys(json["json"][0])
  console.log(keys)
  const colDef = keys.map(key => new Object({field: key}))
  console.log(colDef)
  // Column Definitions: Defines & controls grid columns.
  const [colDefs, setColDefs] = useState<ColDef<Object>[]>(colDef
  //     [
  //   { field: "id" },
  //   { field: "status" },
  //   { field: "company" },
  //   { field: "address" },
  // ]
  );

  const defaultColDef: ColDef = {
    flex: 1,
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

