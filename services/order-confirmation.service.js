import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  secure: true,
  host: "smtp.gmail.com",
  port: 465,
  auth: {
    user: process.env.NODEMAILER_USER_EMAIL,
    pass: process.env.NODEMAILER_USER_PASSWORD,
  },
});
const orderConfirmTemplate = (
    name,
    orderNumber,
    email
  ) => `<!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation - MotoLab PitShop</title>
      <style>
          body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
          }
          .header {
              background-color: #f7d117;
              padding: 20px;
              text-align: center;
              border-radius: 5px 5px 0 0;
          }
          .content {
              background-color: #f9f9f9;
              padding: 20px;
              border-radius: 0 0 5px 5px;
          }
          .logo {
              font-size: 24px;
              font-weight: bold;
              color: #000;
          }
          .order-container {
              margin: 25px 0;
              text-align: center;
          }
          .order-number {
              font-size: 24px;
              font-weight: bold;
              color: #000;
              margin-bottom: 10px;
          }
          .order-date {
              color: #666;
              font-size: 16px;
          }
          .confirmation-note {
              background-color: #fffde7;
              padding: 15px;
              border-radius: 5px;
              border-left: 4px solid #f7d117;
              margin: 20px 0;
          }
          .button {
              display: inline-block;
              background-color: #000;
              color: white;
              padding: 12px 24px;
              text-decoration: none;
              border-radius: 5px;
              font-weight: bold;
              margin: 15px 0;
          }
          .footer {
              margin-top: 20px;
              font-size: 12px;
              text-align: center;
              color: #666;
          }
          @media only screen and (max-width: 480px) {
              .header {
                  padding: 15px;
              }
              .content {
                  padding: 15px;
              }
              .order-number {
                  font-size: 20px;
              }
              .button {
                  padding: 10px 20px;
                  font-size: 14px;
              }
          }
      </style>
  </head>
  <body>
      <div class="header">
          <div class="logo">MotoLab PitShop</div>
      </div>
      <div class="content">
          <h1>Order Confirmation</h1>
          <p>Hello ${name},</p>
          <p>We've successfully received your order and it's now being processed.</p>
          
          <div class="order-container">
              <div class="order-number"> #${orderNumber}</div>
              <div class="order-date">${new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
              })}</div>
          </div>
          
          <div class="confirmation-note">
              You'll receive another email when your order ships. You can check your order status anytime in your account.
          </div>
          
          <center>
              <a href="https://motolabpitshop.vercel.app/your-account" class="button">VIEW ORDER HISTORY</a>
          </center>
          
          <p>Thank you for shopping with MotoLab PitShop!</p>
      </div>
      <div class="footer">
          <p>This email was sent to ${email}. If you have any questions, please contact our support team at support@motolabpitshop.com</p>
          <p>© ${new Date().getFullYear()} MotoLab PitShop. All rights reserved.</p>
      </div>
  </body>
  </html>`;
  
  export const sendOrderConfirmationEmail = async (
    customerName,
    orderNumber,
    email,
    subject = `Your MotoLab PitShop Order Confirmation`
  ) => {
    try {
      const htmlContent = orderConfirmTemplate(
        customerName,
        orderNumber,
        email
      );
  
      await transporter.sendMail({
        from: `MotoLab PitShop <${process.env.NODEMAILER_USER_EMAIL}>`,
        to: email,
        subject,
        html: htmlContent,
      });
      console.log("Order confirmation email sent successfully to:", email);
    } catch (error) {
      console.error("Error sending order confirmation email:", error);
      throw error;
    }
  };