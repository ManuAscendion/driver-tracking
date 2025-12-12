let locations = {};

export default function handler(req, res) {
  const { driver, lat, lng } = req.query;

  // If no params → return all data
  if (!driver && !lat && !lng) {
    return res.status(200).json(locations);
  }

  // Missing parameters for update
  if (!driver || !lat || !lng) {
    return res.status(400).json({ error: "Missing params" });
  }

  locations[driver] = {
    lat: parseFloat(lat),
    lng: parseFloat(lng),
    t: Date.now(),
  };

  return res.status(200).json({ success: true });
}
