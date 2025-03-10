import {parse, compareAsc} from 'date-fns' // , format
// @ts-ignore
import React from "react";
// import {MenuItemData} from "mui-nested-menu";
// import {menuItemsData} from "./menu";
import {NestedDropdownImg} from "./NestedDropdownImg"; // mui-nested-menu
import {currentDate, verCount, verShort} from "./version";
import {MenuItemData} from "mui-nested-menu";

// import {menuItemsData} from "https://storage.googleapis.com/public-gra/menus/menu.tsx";
// has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
// const cors = require('cors');
// const express = require('express');
// const app = express();
// app.use(cors());
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with
// https://stackoverflow.com/questions/34607252/es6-import-module-from-url
// https://medium.com/@vincent.bocquet/dynamic-import-in-javascript-a-simple-guide-a808cff86458

const queryParams = new URLSearchParams(window.location.search);
const menuUrl = queryParams.get('menuUrl') ?? queryParams.get('menu')
    // ?? "https://storage.googleapis.com/public-gra/menus/menu-gra.tsx"
    //--- not work ?? "https://drive.google.com/uc?export=download&id=14mhEWz1cwlPzIno1zRTO3JbCKVwF7Q0t"
    ?? `${window.location.origin}/menu-load.tsx`
let menuItems = (string):MenuItemData => {return null};
import(menuUrl) // dynamic import
    .then((module) => {
        menuItems = module.menuItemsData
        console.log(menuItems)
    })
    .catch((error) => console.log(`Error= ${error}`));
const version = `ver 0.1.${verCount} ${verShort} compile ${currentDate} start ${new Date().toISOString().substring(0, 16)}`
export const height = 25

// https://stackoverflow.com/questions/7346563/loading-local-json-file
export async function returnJSON(uri: URL) {
    try {
        const response = await fetch(uri);
        return await response.json();
    } catch (error) {
        console.error('Error: ', error);
        alert('Error:' + error + '\nURL:' + decodeURI(uri.toString()))
        return [{}]
    }
}


export function Image_help() {
    return <img
        alt={"Help"}
        src={"img/help.png"}
        height={height * 0.5}
    />;
}

export function Image_click(props: {
    srs: string,
    title: string,
    height: number,
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
}) {
    return <img
        alt={props.title}
        src={props.srs}
        title={props.title}
        height={props.height}
        onClick={props.onClick}/>;
}

export function BarMenu(props: {
    caption: string, remark: string, onMenu: () => void,
    onHelp: () => Window, onRefresh: (url: string, title: string) => void
}) {
    return <>
        <a className="Version right">{version}</a>
        <p id="caption">{props.caption}</p>
        <p className="Try">{props.remark}</p>
        <div className="bar" >
            <NestedDropdownImg
                menuItemsData={menuItems(props.onRefresh)}
                MenuProps={{elevation: 3}}
                ButtonProps={{variant: "outlined"}}
                onClick={props.onMenu}
            />
            <Image_click
                srs="img/help.png"
                title={"Help"}
                height={height}
                onClick={props.onHelp}
            />
            <Image_click
                srs="img/refresh.png"
                title={"refresh"}
                height={height}
                onClick={() => props.onRefresh("", "")}
            />
        </div>
    </>;
}

export function filterParams(filterLocalDateAtMidnight: Date, cellValue: string) {
    const cellDate = strToDate(cellValue)
    const dateOnly = new Date(cellDate.getFullYear(), cellDate.getMonth(), cellDate.getDate())
    return compareAsc(dateOnly, filterLocalDateAtMidnight)
}

function strToDate(cellValue: string) {
    if (cellValue === '' || cellValue === undefined) return new Date()
    let dateFormat:string
    if (cellValue.indexOf(".") == 2 && cellValue.length == 10)
        dateFormat = "dd.MM.yyyy"
    else if (cellValue.indexOf("/") == 2 && cellValue.length == 10)
        dateFormat = "dd/MM/yyyy"
    else if (cellValue.indexOf("-") == 2 && cellValue.length == 10)
        dateFormat = "dd-MM-yyyy"
    else if (cellValue.indexOf("/") == 4 && cellValue.length > 18)
        dateFormat = "yyyy/MM/dd'T'HH:mm:ss"
    else if (cellValue.indexOf(".") == 4 && cellValue.length > 18)
        dateFormat = "yyyy.MM.dd'T'HH:mm:ss"
    else dateFormat = "yyyy-MM-dd'T'HH:mm:ss"
    if (cellValue.length > 19) cellValue = cellValue.substring(0, 10) // delete all after second
    return parse(cellValue, dateFormat, new Date()) // https://date-fns.org/v1.28.5/docs/parse
}

export function dateComparator(date1: string, date2: string) {
    return compareAsc(strToDate(date1), strToDate(date2))
}


// export async function suplements(uri:URL, jsonf:Function) {
//     const response = await fetch(uri);
//     const json = await response.json();
//     jsonf(json);
// }
