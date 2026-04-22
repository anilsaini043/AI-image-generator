import axios from 'axios';

export async function generateImage(prompt) {
  try {
    console.log('🎨 Generating image for:', prompt);
    
    // Use a reliable, working endpoint
    const encodedPrompt = encodeURIComponent(prompt);
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true&seed=${Date.now()}`;
    
    console.log('Fetching from:', imageUrl);
    
    // Fetch the image
    const response = await axios({
      method: 'get',
      url: imageUrl,
      responseType: 'arraybuffer',
      timeout: 45000,
      headers: {
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
        'User-Agent': 'Mozilla/5.0'
      }
    });
    
    // Check if we got valid image data
    if (response.data && response.data.length > 1000) {
      const base64Image = Buffer.from(response.data, 'binary').toString('base64');
      const mimeType = 'image/png';
      const result = `data:${mimeType};base64,${base64Image}`;
      
      console.log(`✅ Success! Image size: ${(response.data.length / 1024).toFixed(2)} KB`);
      return result;
    } else {
      throw new Error('Image data too small');
    }
    
  } catch (error) {
    console.error('First attempt failed:', error.message);
    
    // Second attempt with different URL
    try {
      const encodedPrompt = encodeURIComponent(prompt);
      const backupUrl = `https://pollinations.ai/p/${encodedPrompt}?width=512&height=512&seed=${Date.now() + 1}`;
      
      console.log('Trying backup URL:', backupUrl);
      
      const backupResponse = await axios({
        method: 'get',
        url: backupUrl,
        responseType: 'arraybuffer',
        timeout: 45000
      });
      
      if (backupResponse.data && backupResponse.data.length > 1000) {
        const base64Image = Buffer.from(backupResponse.data, 'binary').toString('base64');
        console.log(`✅ Backup success! Size: ${(backupResponse.data.length / 1024).toFixed(2)} KB`);
        return `data:image/png;base64,${base64Image}`;
      }
      
      throw new Error('Backup failed');
      
    } catch (backupError) {
      console.error('All attempts failed');
      // Return a fallback image
      return getFallbackImage(prompt);
    }
  }
}

function getFallbackImage(prompt) {
  // Create a simple SVG fallback
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" fill="url(#grad)"/>
      <text x="256" y="230" font-size="28" fill="white" text-anchor="middle" font-family="Arial, sans-serif">✨ AI Generated</text>
      <text x="256" y="280" font-size="16" fill="#e0d4ff" text-anchor="middle" font-family="Arial, sans-serif">"${prompt.substring(0, 40)}"</text>
      <text x="256" y="320" font-size="12" fill="#c4b5fd" text-anchor="middle">Image would appear here</text>
    </svg>
  `;
  
  const base64Svg = Buffer.from(svg).toString('base64');
  return `data:image/svg+xml;base64,${base64Svg}`;
}