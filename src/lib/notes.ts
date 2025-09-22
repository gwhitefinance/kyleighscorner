export const categorizedNotes = {
  overwhelmed: [
    "Hey baby i love you so much and remember im so proud of you and i get all of the hard work you do can be overwhelming just know that ill always love you and be here to support you any way i can",
    "Hey my pretty girl you are awesome and you mean more to me then anything i love you so much",
    "Hey princess hug one of the stuffed animals i gave you and take a deep breath everything will be okay i promise",
    "Hey gorgeous i want you to know school or work doesnt define you and know matter what i will always love you and we are always and forever hoe"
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
