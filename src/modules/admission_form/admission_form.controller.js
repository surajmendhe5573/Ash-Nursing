import Admission_formService from "./admission_form.service.js";
import { statusCode } from '../../utils/constants/statusCode.js';

export default class Admission_formController {
  constructor() {
    this.admission_formService =  Admission_formService;
  }

  submitApplication = async (req, res, next) => {
    try {
      const form = await this.admission_formService.submitApplication(req.body);
      res.success("Application submitted successfully", form, statusCode.CREATED);
    } catch (err) {
      next(err);
    }
  };

  uploadDocuments = async (req, res, next) => {
    try {
      const formId = req.params.applicationId;
      const files = req.files;

      const updatedForm = await this.admission_formService.uploadDocuments(formId, files);
      res.success("Documents uploaded successfully", updatedForm, statusCode.OK);
    } catch (err) {
      next(err);
    }
  };

  getAll = async (req, res, next) => {
    try {
      const forms = await this.admission_formService.getAll();
      res.success("All admission forms fetched successfully", forms, statusCode.OK);
    } catch (err) {
      next(err);
    }
  };
}
