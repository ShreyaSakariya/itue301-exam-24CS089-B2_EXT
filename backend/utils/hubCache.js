const NodeCache = require('node-cache');

// In-memory cache with a 60-second TTL for hub listings
const hubCache = new NodeCache({ stdTTL: 60 });

module.exports = hubCache;
