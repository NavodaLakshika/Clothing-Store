const nodemailer = require('nodemailer');

// For now, we'll just log email sending
// In production, you'd set up actual SMTP credentials

const sendOrderConfirmation = async (toEmail, orderData) => {
  console.log(`[Email] Would send order confirmation to ${toEmail}`);
  console.log(`[Email] Order ID: ${orderData._id}, Total: $${orderData.total}`);
  
  // Return success for now
  return true;
};

module.exports = { sendOrderConfirmation };