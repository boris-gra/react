import {createRoot} from "react-dom/client";
// @ts-ignore
import React, {StrictMode} from "react";
import {BrowserRouter, Route, Routes} from "react-router-dom";
import {Greed} from "./greed";
import {MenuMy} from "./suplements";

// if (process.env["NODE_ENV"] === 'production')
//     console.log = () => {}  // block all console.log

// https://stackoverflow.com/questions/45194598/using-process-env-in-typescript
console.log(process.env.NODE_ENV)

const root = createRoot(document.getElementById("root")!);
root.render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>
)

// https://www.linkedin.com/pulse/react-routing-vite-melissa-vela-hdx2c/
function App() {
    return (
        <>

            <div style={{width: "100%", height: "100%"}}>
                <Routes>
                    <Route path="/" element={<Greed />} />
                    <Route path="/menu" element={<MenuMy />} />
                </Routes>
            </div>
        </>
    );

}

