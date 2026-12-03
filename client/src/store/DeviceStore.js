import { makeAutoObservable } from 'mobx';

export default class DeviceStore {
    constructor() {
        this._types = [
            {id: 1, name: 'Smartphones'},
            {id: 2, name: 'Laptops'},
            {id: 3, name: 'Tablets'},
            {id: 4, name: 'Headphones'},
            {id: 5, name: 'Accessories'},
        ];
        this._brands = [
            {id: 1, name: 'Apple'},
            {id: 2, name: 'Samsung'},
            {id: 3, name: 'Xiaomi'},
            {id: 4, name: 'Huawei'},
            {id: 5, name: 'Lenovo'},
        ];
        this._devices = [
            {id: 1, name: 'iPhone 13', price: 1000, rating: 4.5, img: 'https://via.placeholder.com/150'},
            {id: 2, name: 'MacBook Pro', price: 1500, rating: 4.7, img: 'https://via.placeholder.com/150'},
            {id: 3, name: 'iPad Pro', price: 1200, rating: 4.6, img: 'https://via.placeholder.com/150'},
            {id: 4, name: 'AirPods Pro', price: 200, rating: 4.8, img: 'https://via.placeholder.com/150'},
            {id: 5, name: 'Apple Watch', price: 300, rating: 4.9, img: 'https://via.placeholder.com/150'},
        ];
        this._selectedType = {};
        this._selectedBrand = {};
        makeAutoObservable(this);
    }
    setTypes(types) {
        this._types = types;
    }
    setBrands(brands) {
        this._brands = brands;
    }
    setDevices(devices) {
        this._devices = devices;
    }
    setSelectedType(type) {
        this._selectedType = type;
    }
    setSelectedBrand(brand) {
        this._selectedBrand = brand;
    }
    get selectedType() {
        return this._selectedType;
    }
    get selectedBrand() {
        return this._selectedBrand;
    }
    get types() {
        return this._types;
    }
    get brands() {
        return this._brands;
    }
    get devices() {
        return this._devices;
    }

}