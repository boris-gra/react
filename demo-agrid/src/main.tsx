import {createRoot} from "react-dom/client";
// @ts-ignore
import React, {StrictMode} from "react";
import {GridExample} from "./greed";

// if (process.env["NODE_ENV"] === 'production')
//     window.console.log = () => {}  # block all console.log

// https://stackoverflow.com/questions/45194598/using-process-env-in-typescript
console.log(process.env["NODE_ENV"])
// console.log(process.env["VITE_SOME_KEY"])
console.log(process.env.NODE_ENV)
// console.log(process.env.VITE_SOME_KEY)

// Render GridExample
const root = createRoot(document.getElementById("root")!);
root.render(
    <StrictMode>
        <div className="fullscreen" >
            <GridExample />
        </div>
    </StrictMode>
)

