import { ButtonProps } from '@mui/material/Button';
import Menu, { MenuProps } from '@mui/material/Menu';
import { forwardRef, useState } from 'react';
import {MenuItemData ,nestedMenuItemsFromObject} from 'mui-nested-menu';
// @ts-ignore
import React from "react";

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

    function Image_click(props: {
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

    return (
        <a ref={ref} {...rest}>
            <Image_click
                srs="img/menu.png"
                title={"menu"}
                height={40}
                onClick={handleClick}
            />
            <Menu anchorEl={anchorEl} open={open} onClose={handleClose} {...MenuProps}>
                {menuItems}
            </Menu>
        </a>
    );
});
