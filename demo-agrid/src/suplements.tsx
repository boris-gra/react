import {height} from "./main";
// @ts-ignore
import React from "react";
import {refreshGreed} from "./greed";

export async function suplements(uri:URL, jsonf:Function) {
    const response = await fetch(uri);
    const json = await response.json();
    jsonf(json);
}

export async function returnJSON(uri:URL) {
    const response = await fetch(uri);
    return await response.json();
}


export function Help() {
    return <img
        alt={"Help"}
        src={"img/help.png"}
        height={height * 0.5}
    />;
}


export function Help_click(props: { onClick: () => void }) {
    return <img
        alt={"Help"}
        src={"img/help.png"}
        title={"help"}
        height={height}
        onClick={props.onClick}/>;
}

export function Image_click(props: { onClick: () => void }) {
    return <img
        alt={"refresh"}
        src={"img/refresh.png"}
        title={"refresh"}
        height={height}
        onClick={props.onClick}/>;
}

export function newGreed(url: String, title: string) {
    const queryParams = new URLSearchParams(window.location.search);
    const history = queryParams.get('history') ?? queryParams.get('hist') ?? queryParams.get('h')
    if (history === 'y' || history === 'yes')
        window.open(`${window.location.origin}?url=${url}&title=${title}&h=y`, "_self");
    else {
        if (title != "")
            document.getElementById("title").innerHTML = title
        refreshGreed(url)
    }
}

// suplements(new URL ("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'") ,
//     json => console.log(json) )

// returnJSON(new URL ("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"))
//     .then(json => console.log(json) )


// https://stackoverflow.com/questions/7346563/loading-local-json-file
// fetch("https://query-gra.koyeb.app/bd/neon/jsonPG/v_persons/%20and%20status%20%3C%3E%20'client'")
//     .then(response => response.json())
//     .then(json => console.log(json))

