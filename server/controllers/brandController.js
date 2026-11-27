const {Brand} = require("../models/models");


class BrandController {
    async createBrand(req, res) {
        const {name} = req.body;
        const brand = await Brand.create({name});
        return res.json(brand);
    }
    async getAllBrands(req, res) {
        const allBrands = await Brand.findAll()
        return res.json(allBrands);
    }
}

module.exports = new BrandController();
