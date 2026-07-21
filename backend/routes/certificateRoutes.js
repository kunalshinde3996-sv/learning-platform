const express = require('express');
const router = express.Router();

const {
  generateCertificate,
  getMyCertificates,
  getCertificateById,
} = require('../controllers/certificateController');

const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

router.post('/:courseId/generate', authMiddleware, roleMiddleware('student'), generateCertificate);
router.get('/me', authMiddleware, roleMiddleware('student'), getMyCertificates);
router.get('/:certificateId', authMiddleware, getCertificateById);

module.exports = router;