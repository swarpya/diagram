import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

app.post('/api/animation', (req, res) => {
  try {
    const animationCode = req.body;
    
    // Validate the animation code structure
    if (!animationCode.steps || !Array.isArray(animationCode.steps)) {
      throw new Error('Invalid animation format');
    }

    // Return the processed animation code
    res.json({
      success: true,
      data: animationCode
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});