// Image helper utility to ensure images load correctly
export const getImageUrl = (imageFilename) => {
  if (!imageFilename) return null;
  
  // Remove any leading slashes or paths
  const cleanFilename = imageFilename.replace(/^\/+/, '').split('/').pop();
  
  // Construct the full URL
  const imageUrl = `http://localhost:5001/uploads/${cleanFilename}`;
  
  return imageUrl;
};

export const handleImageError = (e, imageFilename) => {
  console.error('Image failed to load:', e.target.src);
  console.error('Expected filename:', imageFilename);
  
  // Try alternative URL formats
  const alternatives = [
    `http://localhost:5001/uploads/${imageFilename}`,
    `http://localhost:5001/${imageFilename}`,
  ];
  
  let attempt = 0;
  const tryNext = () => {
    if (attempt < alternatives.length) {
      e.target.src = alternatives[attempt];
      attempt++;
    } else {
      // If all attempts fail, show a placeholder or keep trying
      console.error('All image load attempts failed');
    }
  };
  
  // Don't hide the image, just try alternatives
  e.target.onerror = tryNext;
};

