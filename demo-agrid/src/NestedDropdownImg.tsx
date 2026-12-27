// https://github.com/webzep/mui-nested-menu
import type { ButtonProps } from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import type { MenuProps } from '@mui/material/Menu';
import { forwardRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { nestedMenuItemsFromObject } from 'mui-nested-menu';
import type { MenuItemData } from 'mui-nested-menu';
import { Image_click, height } from './suplements';

interface NestedDropdownProps {
    children?: ReactNode;
    menuItemsData?: MenuItemData;
    onClick?: (e: MouseEvent<HTMLElement>) => void;
    ButtonProps?: Partial<ButtonProps>;
    MenuProps?: Partial<MenuProps>;
}

export const NestedDropdownImg = forwardRef<HTMLAnchorElement, NestedDropdownProps>(function NestedDropdown(
    props,
    ref
) {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const open = Boolean(anchorEl);

    // ButtonProps оставлен в интерфейсе для совместимости с меню, но не используется:
    // меню открывается по картинке, а не по кнопке MUI.
    const { menuItemsData: data, onClick, ButtonProps: _ButtonProps, MenuProps, ...rest } = props;

    const handleClick = (e: MouseEvent<HTMLImageElement>) => {
        setAnchorEl(e.currentTarget);
        onClick?.(e);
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
