import { loadStripe } from '@stripe/stripe-js';

// Vite exposes env vars via `import.meta.env`. Use `VITE_` prefix for custom vars.
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || "";
if (!stripeKey) {
  console.warn(
    "VITE_STRIPE_PUBLISHABLE_KEY is not defined. Stripe will not be initialized."
  );
}

export const stripePromise = stripeKey ? loadStripe(stripeKey) : null;
