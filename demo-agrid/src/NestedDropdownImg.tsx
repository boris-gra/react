// https://github.com/webzep/mui-nested-menu
import { ButtonProps } from '@mui/material/Button';
import Menu, { MenuProps } from '@mui/material/Menu';
import { forwardRef, useState } from 'react';
import {MenuItemData ,nestedMenuItemsFromObject} from 'mui-nested-menu';
// @ts-ignore
import React from "react";
import {Image_click, height} from "./suplements";

interface NestedDropdownProps {
    children?: React.ReactNode;
    menuItemsData?: MenuItemData;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    ButtonProps?: Partial<ButtonProps>;
    MenuProps?: Partial<MenuProps>;
}

export const NestedDropdownImg = forwardRef<HTMLDivElement | null, NestedDropdownProps>(function NestedDropdown(
    props,
    ref
) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
    const open = Boolean(anchorEl);

    const { menuItemsData: data, onClick, ButtonProps, MenuProps, ...rest } = props;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(e.currentTarget);
        onClick && onClick(e);
    };
    const handleClose = () => setAnchorEl(null);

    const menuItems = nestedMenuItemsFromObject({
        handleClose,
        isOpen: open,
        menuItemsData: data?.items ?? [],
    });

    return (
        <a ref={ref} {...rest}>
            <Image_click
                srs="img/menu.png"
                title={"menu"}
                height={height}
                onClick={handleClick}
            />
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose} {...MenuProps}>
                {menuItems}
            </Menu>
        </a>
    );
});
