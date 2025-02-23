import {height} from "./greed";
// @ts-ignore
import React from "react";
import {NestedDropdown} from "mui-nested-menu";
import {currentDate, verCount, verShort} from "./version";
import {menuItemsData} from "./menu";

const version = `ver 0.1.${verCount} ${verShort} compile ${currentDate} start ${new Date().toISOString().substring(0,16)}`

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
export function Image_click(props: { srs: string, title: string, height: number, onClick: () => void }) {
    return <img
        alt={props.title}
        src={props.srs}
        title={props.title}
        height={props.height}
        onClick={props.onClick}/>;
}

export function BarMenu(props: { className: string,
    onMenu: () => void, onHelp: () => Window, onRefresh: (url:string,title:string) => void }) {
    return <>
        <a className="Version right">{version}</a>
        <p className={props.className}>Trying to fetch ...</p>
        <nav>
            <ul className={"topmenu"}>
                <li>
                    <NestedDropdown
                        menuItemsData={menuItemsData(props.onRefresh)}
                        MenuProps={{elevation: 3}}
                        ButtonProps={{variant: "outlined"}}
                        onClick={props.onMenu}
                    />
                </li>
            </ul>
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
        </nav>
    </>;
}

