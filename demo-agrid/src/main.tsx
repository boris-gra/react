// @ts-ignore
import React, {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {GridExample} from "./greed";
import {returnJSON} from "./fetchJSON";

// https://stackoverflow.com/questions/45194598/using-process-env-in-typescript
// console.log(process.env["NODE_ENV"])
// console.log(process.env.NODE_ENV)
// console.log(process.env.VITE_SOME_KEY)
// console.log(process.env["VITE_SOME_KEY"])
// const url = "https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"
const url = "https://www.ag-grid.com/example-assets/olympic-winners.json"

// Render GridExample
const root = createRoot(document.getElementById("root")!);
returnJSON(new URL(url))
    .then(json => {
            root.render(
                <StrictMode>
                    <GridExample json={json}/>
                </StrictMode>
            )
        }
    );

