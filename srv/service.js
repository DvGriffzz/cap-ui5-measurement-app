const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { Devices, Measurements} = this.entities

    this.before('DELETE', Devices, async (req) => {
        const deviceId = req.data.ID
        await DELETE.from(Measurements).where({device_ID: deviceId})
    })

    this.on('currentUser', (req) => {
        return {
            user: req.user.id,
            roles: req.user.roles
        }
    })
})