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

function getWindow(url:String,title:string) {
    return window.open(`${window.location.origin}?url=${url}&title=${title}`,"_self");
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
            callback: (event,item) => getWindow("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'",item.label),
        },
        {
            label: 'Soudproofing)',
            delay: 300,
            items: [
                {
                    label: 'Today',
                    callback: (event,item) => getWindow("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_history/ and  date(write_date)=current_date  order by id desc",item.label),
                },
                {
                    label: 'Month',
                    callback: (event,item) => getWindow("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_history/ and  date(write_date)>=cast(TO_CHAR(NOW(), 'yyyy-mm-01')as date) order by id desc",item.label),
                },
                {
                    label: 'Year',
                    callback: (event,item) => getWindow("",item.label),
                    disabled: true,
                },
            ],
        },
        {
            label: 'Bigquery Google',
            items: [
                {
                    label: 'Country',
                    items: [
                        {
                            label: 'Country codes',
                            callback: (event,item) => getWindow("https://query-gra.koyeb.app/?q=https://query-gra.koyeb.app/bd/vpn-gra/jsonPG/bigquery-public-data.country_codes.country_codes",item.label),
                            sx: { color: '#FF0000' },
                            disabled: true,
                        },
                        {
                            label: 'Country codes start "A"',
                            callback: (event,item) => getWindow("https://query-gra.koyeb.app/?q=https://query-gra.koyeb.app/bd/vpn-gra/jsonPG/bigquery-public-data.country_codes.country_codes / and starts_with(alpha_2_code,'A')",item.label),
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