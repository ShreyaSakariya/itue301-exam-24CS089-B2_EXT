const parcelEvents = require('../events/parcelEvents');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Listen for 'parcel-booked' events and simulate an async 2-second SMS notification
parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(
      `[NOTIFY] start ${new Date().toISOString()} - Sending SMS for ${trackingId} (${destinationCity}) to ${email}`
    );
    await delay(2000);
    console.log(
      `[NOTIFY] done ${new Date().toISOString()} - Notification sent for ${trackingId}`
    );
  } catch (err) {
    // Catch and log errors so background listener failures never crash the server
    console.error(`[NOTIFY] error ${new Date().toISOString()} -`, err.message);
  }
});
