"use client";

import { useState } from "react";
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
import Confetti from "react-confetti";

export default function Page() {
  const [items, setItems] = useState("");
  const [numToPick, setNumToPick] = useState(1);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const handleRandomize = () => {
    const itemList = items.split("\n").filter((item) => item.trim() !== "");
    if (itemList.length === 0) {
      setError("Please enter at least one item.");

      return;
    }
    if (numToPick > itemList.length) {
      setError("You can't pick more items than you have in the list.");

      return;
    }
    if (numToPick < 1) {
      setError("Pick at least one item.");

      return;
    }

    setError("");
    // Fisher-Yates: unbiased shuffle (sorting with a random comparator is biased).
    const shuffled = [...itemList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setSelectedItems(shuffled.slice(0, numToPick));
    setShowConfetti(true);
  };

  const handleClear = () => {
    setItems("");
    setNumToPick(1);
    setSelectedItems([]);
    setError("");
    setShowConfetti(false);
  };

  return (
    <>
      {showConfetti && selectedItems.length > 0 && <Confetti />}
      <div className="w-full max-w-6xl p-4 md:p-8">
        <div className="text-center mb-8 flex justify-center items-center gap-4">
          <h1 className="text-5xl md:text-7xl font-bold text-gradient">
            Randomizer
          </h1>
          {showConfetti && selectedItems.length > 0 && (
            <Button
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
            <CardContent className="space-y-4">
              <div className="grid w-full gap-1.5">
                <Label htmlFor="items">Items</Label>
                <Textarea
                  id="items"
                  placeholder="What are we randomizing today?
- Pizza toppings
- Movie night picks
- Weekend destinations"
                  value={items}
                  onChange={(e) => setItems(e.target.value)}
                  className="min-h-[150px] textarea-glass rounded-xl focus:ring-accent focus:ring-2 transition-all duration-300 hover:border-accent"
                />
              </div>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="numToPick">Number to pick</Label>
                <Input
                  id="numToPick"
                  type="number"
                  min="1"
                  value={numToPick}
                  onChange={(e) => setNumToPick(Number(e.target.value))}
                  className="glass-card rounded-xl focus:ring-accent focus:ring-2 transition-all duration-300 hover:border-accent"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
            </CardContent>
            <CardFooter className="flex justify-center space-x-4">
              <Button
                onClick={handleRandomize}
                className="inline-flex bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl shadow-lg transform transition-transform hover:scale-105"
              >
                Pick
              </Button>
              <Button
                onClick={handleClear}
                className="inline-flex rounded-xl"
                variant="outline"
              >
                Clear
              </Button>
            </CardFooter>
          </Card>
          <Card className="glass-card rounded-2xl">
            <CardHeader>
              <CardTitle>Selected Items</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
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
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <p className="text-muted-foreground mt-4">
                    No items selected yet.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {selectedItems.map((item, index) => (
                    <li
                      key={index}
                      className="p-3 bg-white/10 rounded-lg animate-fade-in"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
