import {createRoot} from "react-dom/client";
// @ts-ignore
import React, {MouseEventHandler, StrictMode} from "react";
import {NestedDropdown} from 'mui-nested-menu';

import {GridExample} from "./greed";
import {Image_click, newGreed} from "./suplements";
import {verCount, verShort, currentDate} from "./version";
import {menuItemsData} from "./menu";

// if (process.env["NODE_ENV"] === 'production')
//     window.console.log = () => {}  # block all console.log

// https://stackoverflow.com/questions/45194598/using-process-env-in-typescript
console.log(process.env["NODE_ENV"])
// console.log(process.env["VITE_SOME_KEY"])
console.log(process.env.NODE_ENV)
// console.log(process.env.VITE_SOME_KEY)

const version = `ver 0.1.${verCount} ${verShort} compiled ${currentDate}`
export const height = 30
// Render GridExample
const root = createRoot(document.getElementById("root")!);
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
        <div className="fullscreen" >
            <GridExample />
        </div>
    </StrictMode>
)

