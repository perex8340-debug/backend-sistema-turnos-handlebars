const { Router } = require('express');
const viewsController = require('../controllers/views.controller');

const router = Router();

router.get('/services', viewsController.getServicesView);
router.get('/availability', viewsController.getAvailabilityView);

module.exports = router;
