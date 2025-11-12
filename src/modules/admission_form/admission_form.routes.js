import { Router } from 'express';
import Admission_formController from './admission_form.controller.js';
import uploadImageKit from '../../helpers/admissionDocument.upload.js';

const router = Router();
const admission_formController = new Admission_formController();

router.post('/application', admission_formController.submitApplication);
router.post('/documents/:applicationId', uploadImageKit, admission_formController.uploadDocuments);
router.get('/', admission_formController.getAll);

export default router;
