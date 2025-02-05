// @ts-ignore
import React, { StrictMode} from "react";
import { createRoot } from "react-dom/client";
import { GridExample } from "./greed";

// Render GridExample
const root = createRoot(document.getElementById("root")!);
root.render(
    <StrictMode>
        <GridExample />
    </StrictMode>,
);
