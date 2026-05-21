"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, Flame, Zap } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
  analysisId: string;
};

const features = [
  "Full AI rewrite of all resume sections",
  "Before/after comparison for every job entry",
  "Beautiful PDF ready to send",
  "Skills section optimized for ATS",
  "Education section polished",
  "Permanent link to your results",
];

export function PaywallModal({ open, onClose, analysisId }: Props) {
  const storeId = process.env.NEXT_PUBLIC_LEMONSQUEEZY_STORE_ID;
  const variantId = process.env.NEXT_PUBLIC_LEMONSQUEEZY_PRODUCT_VARIANT_ID;

  const checkoutUrl = `https://store.lemonsqueezy.com/checkout/buy/${variantId}?checkout[custom][analysis_id]=${analysisId}&checkout[success_url]=${encodeURIComponent(
    `${process.env.NEXT_PUBLIC_APP_URL}/result/${analysisId}?paid=true`
  )}`;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-2 rounded-xl bg-red-100 dark:bg-red-900/30">
              <Flame className="w-5 h-5 text-red-500" />
            </div>
            <DialogTitle className="text-xl">Unlock Full Roast</DialogTitle>
          </div>
          <DialogDescription className="text-base">
            Get your complete rewritten resume, ready to send.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 my-4">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-green-600" />
              </div>
              <span className="text-sm text-zinc-700 dark:text-zinc-300">{f}</span>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center mb-4">
          <div className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            $9
          </div>
          <p className="text-sm text-zinc-500 mt-1">One-time payment · No subscription</p>
        </div>

        <a href={checkoutUrl} className="block w-full">
          <Button className="w-full h-12 text-base font-semibold bg-red-500 hover:bg-red-600 text-white gap-2">
            <Zap className="w-4 h-4" />
            Unlock for $9
          </Button>
        </a>

        <p className="text-center text-xs text-zinc-400 mt-2">
          Secure payment via LemonSqueezy
        </p>
      </DialogContent>
    </Dialog>
  );
}
