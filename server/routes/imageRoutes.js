import express from 'express';
import { 
  generateNewImage, 
  saveImage, 
  getImages, 
  getImageById 
} from '../controllers/imageController.js';

const router = express.Router();

router.post('/generate', generateNewImage);
router.post('/save', saveImage);
router.get('/', getImages);
router.get('/:id', getImageById);

export default router;