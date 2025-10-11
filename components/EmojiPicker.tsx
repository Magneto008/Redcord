"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Smile } from "lucide-react";
import { useState } from "react";
import { Input } from "./ui/input";

export default function EmojiPicker({
  onEmojiSelect,
}: {
  onEmojiSelect: (emoji: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredResults = emojiData
    .map((category) => {
      const filteredEmojis = category.emojis.filter((emoji) =>
        emoji.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return {
        ...category,
        emojis: filteredEmojis,
      };
    })
    .filter((category) => category.emojis.length > 0);

  return (
    <Popover onOpenChange={setIsOpen} open={isOpen}>
      <PopoverTrigger asChild>
        <Smile className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition" />
      </PopoverTrigger>
      <PopoverContent
        side="left"
        sideOffset={20}
        className="bg-white dark:bg-black border-none shadow-none drop-shadow-none mb-16"
      >
        <div className="h-78 flex flex-col gap-2">
          <div className="p-1">
            <Input
              placeholder="Search Emojis"
              className="w-full rounded-md border border-gray-600 bg-gray-200 dark:bg-gray-700 p-2 text-sm text-white placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex-grow overflow-y-auto">
            {filteredResults.map((category) => (
              <div key={category.categoryName} className="mb-3">
                <p className="sticky top-0 z-10 bg-white dark:bg-black py-1 text-sm font-bold text-gray-600 dark:text-gray-400">
                  {category.categoryName}
                </p>
                <div className="grid grid-cols-8 gap-1 pt-1">
                  {category.emojis.map((emoji) => (
                    <button
                      className="size-6 rounded-md text-xl hover:bg-gray-300 dark:hover:bg-gray-700"
                      key={emoji.character}
                      onClick={() => onEmojiSelect(emoji.character)}
                    >
                      {emoji.character}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

const emojiData = [
  {
    categoryName: "Smileys & Emotion",
    emojis: [
      { character: "😀", name: "grinning face" },
      { character: "😂", name: "face with tears of joy" },
      { character: "😍", name: "smiling face with heart-eyes" },
      { character: "🤔", name: "thinking face" },
      { character: "😊", name: "smiling face with smiling eyes" },
      { character: "🥳", name: "partying face" },
      { character: "😭", name: "loudly crying face" },
    ],
  },
  {
    categoryName: "People & Body",
    emojis: [
      { character: "👋", name: "waving hand" },
      { character: "👍", name: "thumbs up" },
      { character: "🙏", name: "folded hands" },
      { character: "💪", name: "flexed biceps" },
      { character: "👀", name: "eyes" },
      { character: "🧠", name: "brain" },
    ],
  },
  {
    categoryName: "Animals & Nature",
    emojis: [
      { character: "🐶", name: "dog face" },
      { character: "🐱", name: "cat face" },
      { character: "🦁", name: "lion" },
      { character: "🦋", name: "butterfly" },
      { character: "🌸", name: "cherry blossom" },
      { character: "🌎", name: "globe showing Americas" },
    ],
  },
  {
    categoryName: "Food & Drink",
    emojis: [
      { character: "🍎", name: "red apple" },
      { character: "🍕", name: "pizza" },
      { character: "🍔", name: "hamburger" },
      { character: "☕", name: "hot beverage" },
      { character: "🎂", name: "birthday cake" },
    ],
  },
  {
    categoryName: "Objects",
    emojis: [
      { character: "💻", name: "laptop" },
      { character: "📱", name: "mobile phone" },
      { character: "💡", name: "light bulb" },
      { character: "🚀", name: "rocket" },
      { character: "🎉", name: "party popper" },
    ],
  },
];
