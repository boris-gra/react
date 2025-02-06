// @ts-ignore
import React, {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {GridExample} from "./greed";
import {returnJSON} from "./fetchJSON";


// Render GridExample
const root = createRoot(document.getElementById("root")!);
returnJSON(new URL("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"))
    .then(x => {
            root.render(
                <StrictMode>
                    <GridExample json={x}/>
                </StrictMode>
            )
        }
    );

// fetchJSON(new URL ("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'") ,
//     json => console.log(json) )

// returnJSON(new URL ("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"))
//     .then(json => console.log(json) )

