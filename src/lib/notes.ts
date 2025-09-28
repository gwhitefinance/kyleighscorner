export const reasonsToLove = [
  "I love the way your eyes sparkle when you laugh.",
  "I love that you're the smartest person I know.",
  "I love how you care so deeply for the people around you.",
  "I love that I can be my complete self with you.",
  "I love your ambition and how you go after what you want."
];


export const categorizedNotes = {
  overwhelmed: {
    notes: [
      "Hey baby i love you so much and remember im so proud of you and i get all of the hard work you do can be overwhelming just know that ill always love you and be here to support you any way i can",
      "Hey my pretty girl you are awesome and you mean more to me then anything i love you so much",
      "Hey princess hug one of the stuffed animals i gave you and take a deep breath everything will be okay i promise",
      "Hey gorgeous i want you to know school or work doesnt define you and know matter what i will always love you and we are always and forever hoe"
    ],
    imageUrl: "https://picsum.photos/seed/overwhelmed/600/400"
  },
  stressed: {
    notes: [
      "Its okay to be stressed my love life is stressful and i promise when i see you again i will make all that stress melt away",
      "I understand why your stressed and its probably my fault or schools those are the main culprits LMAO but just know one day we will be together chillin in our living room maybe drinking a glass of wine and talking about everything we did and went through together to be able to spend the rest of our life together",
      "Hey baby let that stress melt away and know that i love you no matter what and think ab how happy we are together"
    ],
    imageUrl: "https/picsum.photos/seed/stressed/600/400"
  },
  sad: {
    notes: [
      "Hey baby dont be sad i love you so much and i want you to think ab happy memories think ab the time we first kissed in that coke alley LMAO and the nights we just look eachother in the eyes full of love and when we hug and kiss and talk and how every day with you is the best day of my life good or bad bc im with you.",
      "Hey my beautiful lady dont be sad your a bad bitch no need to cry know who you are and you got this!",
      "Hey sweetheart im so sorry your sad and i hope its not my fault but i want you to know if i did something im an idiot and i will fix it i will never leave you i love you more then anything in this world"
    ],
    imageUrl: "https://picsum.photos/seed/sad/600/400"
  },
  "missing me": {
    notes: [
      "I'm missing you like crazy too. Counting every second until I can see your beautiful face again.",
      "Just close your eyes and imagine I'm right there with you, holding your hand. I'm always with you in spirit.",
      "Distance means so little when someone means so much. And you, my dear, mean everything to me. I miss you more than words can express.",
    ],
    imageUrl: "https://picsum.photos/seed/missing-me/600/400"
  },
};

export type NoteCategory = keyof typeof categorizedNotes;
export type Note = { text: string; imageUrl: string };
