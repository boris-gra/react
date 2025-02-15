import {MenuItemData } from 'mui-nested-menu';
// @ts-ignore
import React from "react";
import {height} from "./main";

function Help() {
    return <img
        alt={"Help"}
        src={"img/help.png"}
        height={height * 0.5}
    />;
}

function getWindow(url:String) {
    // console.log(window.location.origin)
    return window.open(`${window.location.origin}?url=${url}`,"_self");
}

export const menuItemsData: MenuItemData = {
    label: 'menu',
    items: [
        {
            label: 'Help',
            // leftIcon: <Help />,
            rightIcon: <Help />,
            callback: () => window.open("html/help.html"),
        },
        {
            label: 'Clients',
            callback: () => getWindow("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'"),
        },
        {
            label: 'BIGQUERY)',
            delay: 300,
            items: [
                {
                    label: 'Today',
                    callback: () => getWindow("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_history/ and  date(write_date)=current_date  order by id desc"),
                },
                {
                    label: 'Month',
                    callback: () => getWindow("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_history/ and  date(write_date)>=cast(TO_CHAR(NOW(), 'yyyy-mm-01')as date) order by id desc"),
                },
                {
                    label: 'Year',
                    callback: () => getWindow(""),
                    disabled: true,
                },
            ],
        },
        {
            label: 'Export',
            items: [
                {
                    label: 'Type 1',
                    items: [
                        {
                            label: 'Option 1',
                            callback: (event, item) => console.log('Export > FT1 > O1 clicked', event, item),
                            sx: { color: '#FF0000' },
                            disabled: true,
                        },
                        {
                            label: 'Option 1',
                            callback: (event, item) => console.log('Export > FT1 > O2 clicked', event, item),
                            disabled: true,
                        },
                    ],
                },
                {
                    label: 'Type 2',
                    callback: (event, item) => console.log('Export > FT2 clicked', event, item),
                    disabled: true,
                },
            ],
        },
    ],
};