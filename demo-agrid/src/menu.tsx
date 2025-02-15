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

export const menuItemsData: MenuItemData = {
    label: 'menu',
    items: [
        {
            label: 'Help',
            leftIcon: <Help />,
            rightIcon: <Help />,
            callback: (event, item) => window.open("public/help.html"),
        },
        {
            label: 'Save',
            callback: (event, item) => console.log('Save clicked', event, item),
        },
        {
            label: 'Save As (300ms delay)',
            delay: 300,
            items: [
                {
                    label: 'This way delayed 300',
                    callback: (event, item) => console.log('Save As > Option 1 clicked', event, item),
                },
                {
                    label: 'Option 2 - disabled',
                    callback: (event, item) => console.log('Save As > Option 2 clicked', event, item),
                    disabled: true,
                },
            ],
        },
        {
            label: 'Export',
            items: [
                {
                    label: 'File Type 1',
                    items: [
                        {
                            label: 'Option 1',
                            callback: (event, item) => console.log('Export > FT1 > O1 clicked', event, item),
                            sx: { color: '#FF0000' },
                        },
                        {
                            label: 'Option 2',
                            callback: (event, item) => console.log('Export > FT1 > O2 clicked', event, item),
                        },
                    ],
                },
                {
                    label: 'File Type 2',
                    callback: (event, item) => console.log('Export > FT2 clicked', event, item),
                },
            ],
        },
    ],
};