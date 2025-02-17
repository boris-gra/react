import {createRoot} from "react-dom/client";
// @ts-ignore
import React, {MouseEventHandler, StrictMode} from "react";
import { NestedDropdown } from 'mui-nested-menu';

import {GridExample} from "./greed";
import {returnJSON, Help_click} from "./suplements";
import {verCount,verShort,currentDate} from "./version";
import {menuItemsData} from "./menu";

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
const title = queryParams.get('title') ?? "Greed for json"
document.getElementById("title").innerHTML=title
console.log(title);
console.log(url);

const version=`ver 0.1.${verCount} ${verShort} compiled ${currentDate}`
export const height = 30
// Render GridExample
const root = createRoot(document.getElementById("root")!);

returnJSON(new URL(url))
    .then(json => {
            root.render(
                <StrictMode>
                    <a className="Version right">{version}</a>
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
                        <Help_click onClick={() => window.open("public/html/help.html")}/>
                    </nav>
                    <GridExample json={json}/>
                </StrictMode>
            )
        }
    );

