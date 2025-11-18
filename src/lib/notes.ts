export const reasonsToLove = [
  "I love how your a genius you are so incredibly smart",
  "I love how funny you are and i love your laugh you always have a way to make me smile",
  "I love how easy you are to talk to each conversation with you makes me happy",
  "I love how much you care about everyone around you"
];


export const categorizedNotes = {
  overwhelmed: {
    notes: [
      "Hey baby i love you so much and remember im so proud of you and i get all of the hard work you do can be overwhelming just know that ill always love you and be here to support you any way i can",
      "Hey my pretty girl you are awesome and you mean more to me then anything i love you so much",
      "Hey princess hug one of the stuffed animals i gave you and take a deep breath everything will be okay i promise",
      "Hey gorgeous i want you to know school or work doesnt define you and know matter what i will always love you and we are always and forever hoe"
    ],
  },
  stressed: {
    notes: [
      "Its okay to be stressed my love life is stressful and i promise when i see you again i will make all that stress melt away",
      "I understand why your stressed and its probably my fault or schools those are the main culprits LMAO but just know one day we will be together chillin in our living room maybe drinking a glass of wine and talking about everything we did and went through together to be able to spend the rest of our life together",
      "Hey baby let that stress melt away and know that i love you no matter what and think ab how happy we are together"
    ],
  },
  sad: {
    notes: [
      "Hey baby dont be sad i love you so much and i want you to think ab happy memories think ab the time we first kissed in that coke alley LMAO and the nights we just look eachother in the eyes full of love and when we hug and kiss and talk and how every day with you is the best day of my life good or bad bc im with you.",
      "Hey my beautiful lady dont be sad your a bad bitch no need to cry know who you are and you got this!",
      "Hey sweetheart im so sorry your sad and i hope its not my fault but i want you to know if i did something im an idiot and i will fix it i will never leave you i love you more then anything in this world"
    ],
  },
  "missing me": {
    notes: [
      "I miss you so much and i cant wait to see you again and continue to make memories together",
      "I miss you more then you will ever know and god i cant wait for the day we can wake up and spend each day together you mean so much to me",
      "Heyyyyyy shortayyy i miss yo hoe bag ass and i love you so much",
      "I miss you beyond belief and if im mean thats not the real me its my evil twin brother"
    ],
  },
};

export type NoteCategory = keyof typeof categorizedNotes;
export type Note = { text: string; };
