const path = require('path');
const uuid = require('uuid');
const {Device} = require('../models/models');
const ApiError = require('../error/apiError')

class DeviceController {
    async createDevice(req, res, next) {
        try {
            const {name, price, brandId, typeId, info} = req.body;
            const {img} = req.files;
            const fileName = uuid.v4() + '.jpg';
            img.mv(path.resolve(__dirname, '..', 'static', fileName));
            const device = await Device.create({name, price, brandId, typeId, img: fileName});
            return res.json(device);
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
    }

    async getAllDevices(req, res, next) {
        try {
            const {brandId, typeId} = req.query;
            let devices;
            if (brandId && typeId) {
                devices = await Device.findAll({where: {brandId, typeId}});
            } else if (brandId) {
                devices = await Device.findAll({where: {brandId}});
            } else if (typeId) {
                devices = await Device.findAll({where: {typeId}});
            } else {
                devices = await Device.findAll();
            }
            return res.json(devices);
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
    }

    async getOneDevice(req, res) {

    }
}

module.exports = new DeviceController();
