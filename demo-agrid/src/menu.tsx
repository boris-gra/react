import {MenuItemData } from 'mui-nested-menu';
// @ts-ignore
import React from "react";
import {Image_help} from "./suplements";

export function menuItemsData(newGreed: (url:string, title:string) => void): MenuItemData  {
    return  {
        label: 'menu',
        items: [
            {
                label: 'Help',
                // leftIcon: <Help />,
                rightIcon: <Image_help/>,
                callback: () => window.open("html/help.html"),
            },
            {
                label: 'Olympic winners',
                callback: (event, item) => newGreed("https://www.ag-grid.com/example-assets/olympic-winners.json", item.label),
            },
            {
                label: 'Clients',
                callback: (event, item) => newGreed("https://query-gra.koyeb.app/bd/supabase/jsonPG/public.v_persons/ and status <> 'client'", item.label),
            },
            {
                label: 'Soudproofing)',
                delay: 300,
                items: [
                    {
                        label: 'Today',
                        callback: (event, item) => newGreed("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_history/ and  date(write_date)=current_date  order by id desc", item.label),
                    },
                    {
                        label: 'Month',
                        callback: (event, item) => newGreed("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_history/ and  date(write_date)>=cast(TO_CHAR(NOW(), 'yyyy-mm-01')as date) order by id desc", item.label),
                    },
                    {
                        label: 'Year (working)',
                        callback: (event, item) => newGreed("https://query-gra.koyeb.app/bd/daas_nma/jsonPG/v_users_working/   and  date(date_last)>=cast(TO_CHAR(NOW(), 'yyyy-01-01') as date) order by tests_count desc ", item.label),
                        disabled: false,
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
                                callback: (event, item) => newGreed("https://query-gra.koyeb.app/bd/vpn-gra/jsonPG/bigquery-public-data.country_codes.country_codes", item.label),
                                sx: {color: '#FF0000'},
                                disabled: false,
                            },
                            {
                                label: 'Country codes start "A"',
                                callback: (event, item) => newGreed("https://query-gra.koyeb.app/bd/vpn-gra/jsonPG/bigquery-public-data.country_codes.country_codes / and starts_with(alpha_2_code,'A')", item.label),
                                disabled: false,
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
    }
}