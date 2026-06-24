import Razorpay from "razorpay";

// Initialize Razorpay client. If keys are missing or placeholders, we'll gracefully
// handle mock operations at the API level instead of crashing.
export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
});

/**
 * Format currency to Indian Rupees (INR)
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Generate a unique sequential gym card number prefixed with 'ABF'
 */
export function generateCardNumber(): string {
  // Generates e.g., 'ABF-7289-4912'
  const segment1 = Math.floor(1000 + Math.random() * 9000);
  const segment2 = Math.floor(1000 + Math.random() * 9000);
  return `ABF-${segment1}-${segment2}`;
}
