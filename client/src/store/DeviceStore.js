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
            {id: 5, name: 'Lenovo'},
            {id: 6, name: 'Google'},
        ];
        this._devices = [
            {id: 1, name: 'iPhone 13', price: 1000, rating: 4.5, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/IPhone_13_vector.svg/500px-IPhone_13_vector.svg.png'},
            {id: 2, name: 'MacBook Pro', price: 1500, rating: 4.7, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20MacBook%20Pro%2C%20model%20A1278-8106.jpg?width=500'},
            {id: 3, name: 'iPad Pro', price: 1200, rating: 4.6, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/IPad_2017_tablet.jpg?width=500'},
            {id: 4, name: 'AirPods Pro', price: 200, rating: 4.8, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/AirPods_Pro_case.jpg?width=500'},
            {id: 5, name: 'AirPods Max', price: 200, rating: 4.8, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Apple_airpods_max_1.jpg/500px-Apple_airpods_max_1.jpg'},
            {id: 8, name: 'Apple Watch', price: 300, rating: 4.9, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Apple%20Watch%20Sport%20-%2038mm%20Space%20Gray%20%283768%29.jpg?width=500'},
            {id: 6, name: 'iPhone 14', price: 1000, rating: 4.5, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/IPhone_14_vector.svg/500px-IPhone_14_vector.svg.png'},
            {id: 7, name: 'MacBook Air', price: 1500, rating: 4.7, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Macbook%20Air.png?width=500'},
            {id: 14, name: 'AirPods Pro 2', price: 200, rating: 4.8, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/AirPods_Pro_2.jpg?width=500'},
            {id: 15, name: 'Google Pixel 7', price: 300, rating: 4.9, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Google_Pixel_7_back_%28Obsidian%29.svg/500px-Google_Pixel_7_back_%28Obsidian%29.svg.png'},
            {id: 16, name: 'Google Pixel 7 Pro', price: 1500, rating: 4.7, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Google_Pixel_7_Pro_back_%28Hazel%29.svg/500px-Google_Pixel_7_Pro_back_%28Hazel%29.svg.png'},
            {id: 17, name: 'Google Pixel 7a', price: 1200, rating: 4.6, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Pixel_7a_%282023%29.svg/500px-Pixel_7a_%282023%29.svg.png'},
            {id: 20, name: 'Mate 60 Pro', price: 1200, rating: 4.6, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Huawei%20Mate%2060%20%285%29.jpg?width=500'},
            {id: 18, name: 'Mate 60 Pro+', price: 1200, rating: 4.6, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/About_Huawei_Mate_60_Pro%2B_Black.jpg/500px-About_Huawei_Mate_60_Pro%2B_Black.jpg'},
            {id: 19, name: 'Mate 60 RS', price: 1200, rating: 4.6, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Back_view_of_Huawei_Mate_60_RS_Ultimate_Design_model.jpg/500px-Back_view_of_Huawei_Mate_60_RS_Ultimate_Design_model.jpg'},
            {id: 30, name: 'Galaxy S23', price: 1000, rating: 4.5, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Galaxy%20S23%20%28cropped%29.png?width=500'},
            {id: 31, name: 'Galaxy S23 Ultra', price: 1500, rating: 4.7, img: 'https://commons.wikimedia.org/wiki/Special:FilePath/Galaxy%20S23%20Ultra.png?width=500'},
            {id: 39, name: 'Galaxy Tab S9 Ultra', price: 300, rating: 4.9, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_Tab_S9.png/500px-Samsung_Galaxy_Tab_S9.png'},
            {id: 40, name: 'Galaxy Tab S9 Ultra 5G', price: 1000, rating: 4.5, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_Tab_S9.png/500px-Samsung_Galaxy_Tab_S9.png'},
            {id: 41, name: 'Galaxy Tab S9 Ultra 5G Pro', price: 1500, rating: 4.7, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_Tab_S9.png/500px-Samsung_Galaxy_Tab_S9.png'},
            {id: 42, name: 'IdeaPad 5 Pro', price: 1500, rating: 4.7, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Lenovo_IdeaPad_Flex14_laptop.jpg/500px-Lenovo_IdeaPad_Flex14_laptop.jpg'},
            {id: 43, name: 'IdeaPad 5 Pro+', price: 1500, rating: 4.7, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Lenovo_IdeaPad_Flex14_laptop_%28Leftside%29.jpg/500px-Lenovo_IdeaPad_Flex14_laptop_%28Leftside%29.jpg'},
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