"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Card, Input } from "@/components/ui";
import { useProposal } from "@/context/ProposalContext";
import { MapPin, Search, ArrowRight, Info } from "lucide-react";
import type { Address } from "@/types";
import addresses from "@/data/addresses.json";

export default function AddressEntryPage() {
  const router = useRouter();
  const { dispatch } = useProposal();
  const [query, setQuery] = useState("");
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = useMemo(() => {
    if (query.length < 2) return [];
    return (addresses as Address[]).filter((addr) =>
      addr.formatted.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  function handleSelectAddress(address: Address) {
    setSelectedAddress(address);
    setQuery(address.formatted);
    setShowSuggestions(false);
  }

  function handleGetReport() {
    if (!selectedAddress) return;
    dispatch({ type: "SET_ADDRESS", payload: selectedAddress });
    router.push("/new-proposal/payment");
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-56px-44px)]">
      <div className="flex-1 space-y-4">
        {/* Address Search */}
        <Card padding="md">
          <h2 className="text-base font-semibold font-display text-fg-primary mb-3">
            Property Address
          </h2>
          <div className="relative">
            <Input
              label="Street Address"
              placeholder="Start typing an address..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
                setSelectedAddress(null);
              }}
              onFocus={() => setShowSuggestions(true)}
              trailingElement={<Search className="w-4 h-4 text-fg-quaternary" />}
            />
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-50 left-0 right-0 top-full mt-1 bg-bg-primary border border-border-secondary rounded-lg shadow-lg overflow-hidden">
                {suggestions.map((address) => (
                  <button
                    key={address.formatted}
                    type="button"
                    onClick={() => handleSelectAddress(address)}
                    className="w-full flex items-center gap-3 px-3 py-3 text-left active:bg-bg-secondary transition-colors min-h-[44px]"
                  >
                    <MapPin className="w-4 h-4 text-fg-quaternary shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-fg-primary">
                        {address.street}
                      </p>
                      <p className="text-xs text-fg-tertiary">
                        {address.city}, {address.state} {address.zip}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </Card>

        {/* Map Preview + Property Details */}
        {selectedAddress && (
          <Card padding="none" className="overflow-hidden">
            <div className="relative h-40 bg-gray-100">
              <Image
                src="/images/aerial-placeholder.svg"
                alt="Satellite view of property"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold font-display text-fg-primary">
                    {selectedAddress.street}
                  </h3>
                  <p className="text-sm text-fg-tertiary">
                    {selectedAddress.city}, {selectedAddress.state}{" "}
                    {selectedAddress.zip}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-success-50 text-success-700 rounded-full text-xs font-medium shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
                  Verified
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* What you get */}
        <Card padding="md">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-brand-50 rounded-lg flex items-center justify-center shrink-0">
              <Info className="w-4 h-4 text-brand-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-fg-primary">
                What you get for $20
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-fg-tertiary">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-fg-quaternary shrink-0" />
                  Instant Bid Perfect roof measurement report
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-fg-quaternary shrink-0" />
                  Total squares, pitch, complexity, and facet count
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-fg-quaternary shrink-0" />
                  Satellite aerial imagery
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-fg-quaternary shrink-0" />
                  Auto-generated Good / Better / Best proposal
                </li>
              </ul>
              <p className="mt-2 text-xs text-fg-brand-primary font-medium">
                Free Premium upgrade if the homeowner accepts
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Sticky Bottom CTA */}
      <div
        className="sticky bottom-0 bg-bg-primary border-t border-border-secondary px-4 py-3 -mx-4 mt-4"
        style={{ paddingBottom: "calc(12px + var(--safe-area-bottom, 0px))" }}
      >
        <Button
          variant="primary"
          size="xl"
          disabled={!selectedAddress}
          onClick={handleGetReport}
          rightIcon={<ArrowRight className="w-5 h-5" />}
          className="w-full"
        >
          Get Measurement Report — $20
        </Button>
      </div>
    </div>
  );
}
