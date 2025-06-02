export async function getSpeedLimit(lat: number, lng: number) {
  try {
    // Try Overpass API
    const overpassResponse = await fetch(
      `https://overpass-api.de/api/interpreter?data=[out:json];way(around:50,${lat},${lng})["maxspeed"];out;`
    );

    if (overpassResponse.ok) {
      const overpassData = await overpassResponse.json();
      const speedLimit = overpassData.elements?.[0]?.tags?.maxspeed || null;
      if (speedLimit) {
        return `${speedLimit}`;
      }
    }

    // Fallback to MapMyIndia or HERE Maps
    // Add additional API calls here if needed

    // Default speed limits
    const defaultSpeedLimits: { [key: string]: string } = {
      highway: '80',
      urban: '50',
      rural: '60',
    };

    return defaultSpeedLimits['urban']; // Default to urban roads
  } catch (error) {
    console.error('Error fetching speed limit:', error);
    return 'N/A';
  }
}