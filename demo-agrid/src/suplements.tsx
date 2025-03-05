import {height} from "./greed";
// @ts-ignore
import React from "react";
import {parse, compareAsc} from 'date-fns' // , format
import {NestedDropdownImg} from "./NestedDropdownImg";
// import {NestedDropdown} from "mui-nested-menu";
import {currentDate, verCount, verShort} from "./version";
import {menuItemsData} from "./menu";
// import IconButton from '@mui/material/IconButton';

const version = `ver 0.1.${verCount} ${verShort} compile ${currentDate} start ${new Date().toISOString().substring(0, 16)}`

// export async function suplements(uri:URL, jsonf:Function) {
//     const response = await fetch(uri);
//     const json = await response.json();
//     jsonf(json);
// }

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
    className: string,
    onMenu: () => void, onHelp: () => Window, onRefresh: (url: string, title: string) => void
}) {
    return <>
        <a className="Version right">{version}</a>
        <p className={props.className}>Trying to fetch ...</p>
        <div className="bar">
            <NestedDropdownImg
                menuItemsData={menuItemsData(props.onRefresh)}
                MenuProps={{elevation: 3}}
                ButtonProps={{variant: "outlined"}}
                onClick={props.onMenu}
            />
            <a className="buttons">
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
            </a>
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
    let dateFormat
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


