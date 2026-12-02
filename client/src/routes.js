import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Auth from '../pages/Auth';
import Shop from '../pages/Shop';
import Devices from '../pages/Devices';
import DevicePage from '../pages/DevicePage';
import Admin from '../pages/Admin';
import Basket from '../pages/Basket';
import { ADMIN_ROUTE, LOGIN_ROUTE, REGISTRATION_ROUTE, SHOP_ROUTE, DEVICE_ROUTE, BASKET_ROUTE } from './utils/constants';

export const authRoutes = [
    {
        path: ADMIN_ROUTE,
        Component: Admin,
    },
    {
        path: BASKET_ROUTE,
        Component: Basket,
    },
]

export const publicRoutes = [
    {
        path: LOGIN_ROUTE,
        Component: Auth,
    },
    {
        path: REGISTRATION_ROUTE,
        Component: Auth,
    },
    {
        path: SHOP_ROUTE,
        Component: Shop,
    },
    {
        path: DEVICE_ROUTE + '/:id',
        Component: DevicePage,
    },
]