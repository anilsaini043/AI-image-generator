import Image from '../models/ImageModel.js';
import { generateImage } from '../services/aiService.js';

export const generateNewImage = async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt || prompt.trim().length === 0) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    
    console.log(`📝 Generating image for: ${prompt}`);
    
    const imageUrl = await generateImage(prompt);
    
    // Verify the image URL is valid
    if (!imageUrl || imageUrl.length < 100) {
      throw new Error('Generated image URL is invalid');
    }
    
    console.log(`✅ Image generated successfully`);
    
    res.json({
      success: true,
      imageUrl: imageUrl,
      prompt: prompt
    });
    
  } catch (error) {
    console.error('❌ Generation error:', error.message);
    res.status(500).json({ 
      error: 'Failed to generate image. Please try again with a different prompt.' 
    });
  }
};

export const saveImage = async (req, res) => {
  try {
    const { title, prompt, imageUrl } = req.body;
    
    if (!imageUrl) {
      return res.status(400).json({ error: 'Image URL is required' });
    }
    
    const newImage = new Image({
      title: title || prompt.slice(0, 50),
      prompt: prompt,
      imageUrl: imageUrl
    });
    
    await newImage.save();
    console.log(`💾 Image saved: ${newImage.title}`);
    
    res.status(201).json(newImage);
    
  } catch (error) {
    console.error('❌ Save error:', error.message);
    res.status(500).json({ error: 'Failed to save image' });
  }
};

export const getImages = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const filter = req.query.filter || '';
    
    const query = filter 
      ? { $or: [
          { title: { $regex: filter, $options: 'i' } },
          { prompt: { $regex: filter, $options: 'i' } }
        ]}
      : {};
    
    const images = await Image.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);
    
    const total = await Image.countDocuments(query);
    
    res.json({
      images,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalImages: total
    });
    
  } catch (error) {
    console.error('❌ Get images error:', error.message);
    res.status(500).json({ error: error.message });
  }
};

export const getImageById = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);
    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }
    res.json(image);
  } catch (error) {
    console.error('❌ Get image error:', error.message);
    res.status(500).json({ error: error.message });
  }
};