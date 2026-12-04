/**
 * Payment integration capability.
 * When STRIPE_SECRET_KEY is set on the published app, deposit links can be created.
 * Until then, admin marks deposits manually after approving a booking.
 */

export type DepositIntent = {
  mode: "manual" | "stripe_ready";
  message: string;
  checkoutUrl?: string;
};

export function paymentCapability(): {
  stripeConfigured: boolean;
  publishableKeyPresent: boolean;
} {
  return {
    stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY?.trim()),
    publishableKeyPresent: Boolean(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.trim(),
    ),
  };
}

export async function createDepositCheckout(options: {
  bookingId: string;
  amountCents: number;
  customerEmail: string;
  description: string;
}): Promise<DepositIntent> {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) {
    return {
      mode: "manual",
      message:
        "Stripe is not configured yet. Approve the booking and collect the deposit offline, or bind STRIPE_SECRET_KEY to enable checkout links.",
    };
  }

  // Placeholder for Stripe Checkout Session creation.
  // Wire with the Stripe SDK once the secret is bound — keep amount and booking id server-side.
  void options;
  return {
    mode: "stripe_ready",
    message:
      "Stripe secret is present. Connect Checkout Session creation to send deposit payment links.",
  };
}