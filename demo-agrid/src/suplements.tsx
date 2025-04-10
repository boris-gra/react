import {parse, compareAsc} from 'date-fns' // , format
// @ts-ignore
import React from "react";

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
// https://muhimasri.com/blogs/how-to-save-files-in-javascript/
// https://storage.googleapis.com/public-gra/menus/menu-gra.js
export async function downloadFile(url, filename) {
    try {
        console.log(`downloadFile ${url}`)
        const response = await fetch(url, {
            headers: {
                Accept:
                    "application/json, text/plain,application/zip, image/png, image/jpeg, image/*",
            },
        });
        if (!response.ok) {
            alert( new Error(`HTTP error! status: ${response.status}`));
        }
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        saveFile(blobUrl, filename);
        URL.revokeObjectURL(blobUrl);
    } catch (err) {
        console.error("Error in fetching and downloading file:", err);
    }
}

function saveFile(url, filename) {
    console.log(`saveFile ${url}`)
    const a = document.createElement("a");
    a.href = url;
    a.download = filename || "file-name";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}


// export async function suplements(uri:URL, jsonf:Function) {
//     const response = await fetch(uri);
//     const json = await response.json();
//     jsonf(json);
// }

export async function MenuMy() {
    return 'MenuMy'
}

// https://www.sitepoint.com/delay-sleep-pause-wait/
// https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch https://doka.guide/js/fetch/
// https://learn.javascript.ru/fetch#zagolovki-zaprosa
async function getMenu(url) {
    let rez = 'MenuMy'
    // let url = 'https://raw.githubusercontent.com/borisgra/cors/refs/heads/main/menu-git.js'
    await fetch(url)
        .then(response => response.text())
        .then(result => rez = result)
    // console.log(rez);
    return rez
}