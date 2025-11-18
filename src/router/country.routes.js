import { Router } from 'express';
import controller from '../controllers/country.controller.js';

const countryRouter = Router();

countryRouter
  .get('/', controller.findAll)
  .get('/:id', controller.findOne)
  .post('/', controller.create)
  .put('/:id', controller.update)
  .delete('/:id', controller.delete);

export { countryRouter };