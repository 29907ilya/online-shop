const path = require('path');
const uuid = require('uuid');
const {Device, DeviceInfo} = require('../models/models');
const ApiError = require('../error/apiError')

class DeviceController {
    async createDevice(req, res, next) {
        try {
            const {name, price, brandId, typeId, info} = req.body;
            const {img} = req.files;
            const fileName = uuid.v4() + '.jpg';
            img.mv(path.resolve(__dirname, '..', 'static', fileName));
            const device = await Device.create({name, price, brandId, typeId, img: fileName});

            if (info) {
                const deviceInfo = JSON.parse(info);
                deviceInfo.forEach(async (item) => {
                    await DeviceInfo.create({
                        title: item.title,
                        description: item.description,
                        deviceId: device.id
                    })
                })
            }
            return res.json(device);
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
    }

    async getAllDevices(req, res, next) {
        try {
            let {brandId, typeId, limit, page} = req.query;
            page = Number(page) || 1;
            limit = Number(limit) || 9;
            const offset = (page - 1) * limit;
            let devices;
            if (brandId && typeId) {
                devices = await Device.findAndCountAll({where: {brandId, typeId}, limit, offset});
            } else if (brandId) {
                devices = await Device.findAndCountAll({where: {brandId}, limit, offset});
            } else if (typeId) {
                devices = await Device.findAndCountAll({where: {typeId}, limit, offset});
            } else {
                devices = await Device.findAndCountAll({limit, offset});
            }
            return res.json(devices);
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
    }

    async getOneDevice(req, res, next) {
        try {
            const {id} = req.params;
            const device = await Device.findOne({
                where: {id},
                include: [{model: DeviceInfo, as: 'info'}]
            });
            return res.json(device);
        } catch (error) {
            next(ApiError.badRequest(error.message))
        }
    }
}

module.exports = new DeviceController();
