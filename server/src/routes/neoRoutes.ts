import { Router } from 'express';

const router = Router();

router.get('/neo', async (req, res) => {
  try {
    const { start_date, end_date, sort_by } = req.query;

    if (!start_date || !end_date) {
      return res.status(400).json({
        error: 'start_date and end_date are required',
      });
    }

    const apiKey = process.env.API_KEY || 'DEMO_KEY';
    const nasaUrl = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${start_date}&end_date=${end_date}&api_key=${apiKey}`;

    const response = await fetch(nasaUrl);

    if (!response.ok) {
      throw new Error(`NASA API error: ${response.status}`);
    }

    const data: any = await response.json();

    const processedObjects: any[] = [];

    for (const date in data.near_earth_objects) {
      const objects = data.near_earth_objects[date];
      for (const obj of objects) {
        const closeApproach = obj.close_approach_data[0];
        processedObjects.push({
          id: obj.id,
          name: obj.name,
          size: obj.estimated_diameter.kilometers.estimated_diameter_max,
          closeness: parseFloat(closeApproach.miss_distance.kilometers),
          velocity: parseFloat(closeApproach.relative_velocity.kilometers_per_hour),
          date: closeApproach.close_approach_date,
        });
      }
    }

    if (sort_by === 'size') {
      processedObjects.sort((a, b) => b.size - a.size);
    } else if (sort_by === 'closeness') {
      processedObjects.sort((a, b) => a.closeness - b.closeness);
    } else if (sort_by === 'velocity') {
      processedObjects.sort((a, b) => b.velocity - a.velocity);
    } else {
      processedObjects.sort((a, b) => a.closeness - b.closeness);
    }

    res.json({
      count: processedObjects.length,
      objects: processedObjects,
    });
  } catch (error) {
    console.error('Error fetching NASA data:', error);
    res.status(500).json({ error: 'Failed to fetch NASA data' });
  }
});

export default router;