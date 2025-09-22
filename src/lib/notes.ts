export const categorizedNotes = {
  overwhelmed: [
    "If you're feeling overwhelmed, just take a deep breath. You are strong, capable, and you've got this. I'm always here for you, no matter what.",
    "Take a small break, my love. Close your eyes for a moment. You're doing amazing, and it's okay to pause.",
    "I know it feels like a lot right now, but you handle everything with so much grace. You're my superhero.",
  ],
  stressed: [
    "Hey, let that stress melt away. Think about us and all the happy moments. I'm sending you a big, virtual hug right now.",
    "Don't let stress win! Remember how strong you are. You can get through anything. I believe in you completely.",
    "You are more than your stress. You are a brilliant, wonderful person. Let's do something fun later to forget all about it.",
  ],
  sad: [
    "I'm so sorry you're feeling sad, my love. Please know that my heart is with you. I wish I could be there to hold you tight.",
    "It's okay to be sad sometimes. Let your feelings out. I'm here to listen, to comfort you, and to remind you how much you are loved.",
    "Even on your saddest days, you are the light of my life. Thinking of you always and hoping you feel better soon.",
  ],
  "missing me": [
    "I'm missing you like crazy too. Counting every second until I can see your beautiful face again.",
    "Just close your eyes and imagine I'm right there with you, holding your hand. I'm always with you in spirit.",
    "Distance means so little when someone means so much. And you, my dear, mean everything to me. I miss you more than words can express.",
  ],
};

export type NoteCategory = keyof typeof categorizedNotes;
