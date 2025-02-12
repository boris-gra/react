// @ts-ignore
import React, {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {GridExample} from "./greed";
import {returnJSON} from "./fetchJSON";
import {verCount,verShort,currentDate} from "./version";

// if (process.env["NODE_ENV"] === 'production')
//     window.console.log = () => {}  # block all console.log

// https://stackoverflow.com/questions/45194598/using-process-env-in-typescript
console.log(process.env["NODE_ENV"])
// console.log(process.env["VITE_SOME_KEY"])
console.log(process.env.NODE_ENV)
// console.log(process.env.VITE_SOME_KEY)

// const urlD = "https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"
const urlD = "https://www.ag-grid.com/example-assets/olympic-winners.json"

// https://karoldabrowski.com/blog/getting-parameters-from-url-in-a-react-application/
const queryParams = new URLSearchParams(window.location.search);
const url = queryParams.get('url') ?? urlD
console.log(url);

const version=`ver 0.1.${verCount} ${verShort} compiled ${currentDate}`
// Render GridExample
const root = createRoot(document.getElementById("root")!);
returnJSON(new URL(url))
    .then(json => {
            root.render(
                <StrictMode>
                    <div className="Version">{version}</div>
                    <GridExample json={json}/>
                </StrictMode>
            )
        }
    );

