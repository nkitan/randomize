"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Confetti from "react-confetti";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { parseItems, parsePickCount, pickRandomItems } from "@/lib/randomizer";

export default function Page() {
  const [items, setItems] = useState("");
  const [numToPick, setNumToPick] = useState("1");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiKey, setConfettiKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const parsedItems = parseItems(items);

  useEffect(() => {
    if (!showConfetti) {
      return;
    }

    // Safety net in case onConfettiComplete never fires (e.g. background tab).
    const timeoutId = window.setTimeout(() => setShowConfetti(false), 12000);
    
return () => window.clearTimeout(timeoutId);
  }, [showConfetti, confettiKey]);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeoutId = window.setTimeout(() => setCopied(false), 2000);
    
return () => window.clearTimeout(timeoutId);
  }, [copied]);

  const handleRandomize = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const itemList = parseItems(items);
    if (itemList.length === 0) {
      setError("Please enter at least one item.");
      setSelectedItems([]);
      setShowConfetti(false);
      
return;
    }

    const countResult = parsePickCount(numToPick, itemList.length);
    if (!countResult.ok) {
      setError(countResult.error);
      setSelectedItems([]);
      setShowConfetti(false);
      
return;
    }

    setError("");
    setSelectedItems(pickRandomItems(itemList, countResult.value));
    setConfettiKey((key) => key + 1);
    setShowConfetti(true);
  };

  const handleClear = () => {
    setItems("");
    setNumToPick("1");
    setSelectedItems([]);
    setError("");
    setShowConfetti(false);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (selectedItems.length === 0) {
      return;
    }

    try {
      await navigator.clipboard.writeText(selectedItems.join("\n"));
      setCopied(true);
    } catch {
      setError("Couldn't copy to the clipboard. Your browser may be blocking clipboard access.");
    }
  };

  return (
    <>
      {showConfetti && selectedItems.length > 0 && (
        <Confetti
          key={confettiKey}
          recycle={false}
          numberOfPieces={300}
          onConfettiComplete={() => setShowConfetti(false)}
        />
      )}
      <div className="w-full max-w-6xl p-4 md:p-8">
        <div className="mb-8 flex items-center justify-center gap-4">
          <h1 className="text-gradient text-5xl font-bold md:text-7xl">
            Randomizer
          </h1>
          {showConfetti && selectedItems.length > 0 && (
            <Button
              type="button"
              onClick={() => setShowConfetti(false)}
              className="inline-flex rounded-xl"
              variant="outline"
            >
              Stop Confetti
            </Button>
          )}
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <Card className="glass-card rounded-2xl">
            <CardHeader>
              <CardTitle>Enter Items</CardTitle>
              <CardDescription>
                Enter your items, one per line, and choose how many to pick.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleRandomize} noValidate>
              <CardContent className="space-y-4">
                <div className="grid w-full gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor="items">Items</Label>
                    <span className="text-xs text-muted-foreground" aria-live="polite">
                      {parsedItems.length} {parsedItems.length === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <Textarea
                    id="items"
                    placeholder="What are we randomizing today?
Pizza toppings
Movie night picks
Weekend destinations"
                    value={items}
                    onChange={(event) => {
                      setItems(event.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "randomizer-error" : undefined}
                    className="textarea-glass min-h-[150px] rounded-xl transition-all duration-300 hover:border-accent focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div className="grid w-full gap-1.5">
                  <Label htmlFor="numToPick">Number to pick</Label>
                  <Input
                    id="numToPick"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    step="1"
                    max={Math.max(parsedItems.length, 1)}
                    value={numToPick}
                    onChange={(event) => {
                      setNumToPick(event.target.value);
                      if (error) setError("");
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "randomizer-error" : undefined}
                    className="glass-card rounded-xl transition-all duration-300 hover:border-accent focus:ring-2 focus:ring-accent"
                  />
                </div>
                {error && (
                  <p id="randomizer-error" role="alert" className="text-sm text-red-500">
                    {error}
                  </p>
                )}
              </CardContent>
              <CardFooter className="flex flex-wrap justify-center gap-4">
                <Button
                  type="submit"
                  className="inline-flex rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg transition-transform hover:scale-105"
                >
                  Pick
                </Button>
                <Button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex rounded-xl"
                  variant="outline"
                >
                  Clear
                </Button>
              </CardFooter>
            </form>
          </Card>
          <Card className="glass-card rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between gap-2">
              <CardTitle>Selected Items</CardTitle>
              {selectedItems.length > 0 && (
                <Button
                  type="button"
                  onClick={handleCopy}
                  variant="outline"
                  size="sm"
                  className="rounded-lg"
                >
                  {copied ? "Copied" : "Copy"}
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div aria-live="polite" className="sr-only">
                {selectedItems.length > 0
                  ? `${selectedItems.length} selected: ${selectedItems.join(", ")}`
                  : "No items selected yet."}
              </div>
              {selectedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-muted-foreground"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <p className="mt-4 text-muted-foreground">
                    No items selected yet.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2" aria-label="Selected items">
                  {selectedItems.map((item, index) => (
                    <li
                      key={`${index}-${item}`}
                      className="animate-fade-in rounded-lg bg-white/10 p-3"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Everything runs locally in your browser. Nothing you type is uploaded.
        </p>
      </div>
    </>
  );
}
