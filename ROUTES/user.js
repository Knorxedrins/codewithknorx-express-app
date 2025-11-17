const express = require ('express')
const router = express.Router()

const getApi = require('../CONTROLLERS/usercontroller')

const get2 = require('../CONTROLLERS/usercontroller')

router.route('/api')
.get(getApi)

router.route('/')
.get(get2)

module.exports = router