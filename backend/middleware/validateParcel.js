// Validates POST /parcels body before any database call
const validateParcel = (req, res, next) => {
  const body = req.body || {};
  const { destinationCity, weightKg, serviceType } = body;

  if (typeof destinationCity !== 'string' || destinationCity.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'destinationCity must be a non-empty string',
    });
  }

  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg)) {
    return res.status(400).json({
      success: false,
      message: 'weightKg must be a valid number',
    });
  }

  const allowedServiceTypes = ['standard', 'express'];
  if (serviceType !== undefined && !allowedServiceTypes.includes(serviceType)) {
    return res.status(400).json({
      success: false,
      message: 'serviceType must be standard or express',
    });
  }

  next();
};

module.exports = validateParcel;
