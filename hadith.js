// Hadith of the day for the screensaver (see the screensaver section of
// index.html). One is shown per day, in this order, cycling back to the
// start after the last one.
//
// Themed list: self-development and building character (anger, patience,
// humility, honesty, contentment, inner strength), and relationships
// (husband and wife, parents, family and ties of kinship, neighbours,
// friends and brotherhood). There are no authentic hadith about getting
// on with in-laws as such; the ones on kinship, parents and "the loved
// ones of his father" cover that side of family life.
//
// Selected from the English translations in the public-domain
// fawazahmed0/hadith-api dataset (github.com/fawazahmed0/hadith-api):
// Sahih al-Bukhari and Sahih Muslim, plus entries from Jami' at-Tirmidhi,
// Sunan Abi Dawud, Sunan Ibn Majah and Sunan an-Nasa'i graded Sahih by
// Al-Albani (one, Tirmidhi 2378 on choosing friends, is graded Hasan,
// also an accepted grade). Chosen by hand; near-duplicates across
// collections removed. Text is the dataset's own translation with only
// punctuation and obvious typos tidied; where the Prophet's words sit
// inside a longer narration, only his words (or the short exchange) are
// quoted.
//
// References: Bukhari, Tirmidhi, Abu Dawud, Ibn Majah and Nasa'i use the
// standard hadith numbers (as on sunnah.com). Sahih Muslim is given as
// book and hadith number (sunnah.com's "in-book reference"), because the
// dataset doesn't carry Muslim's usual numbering.
//
// To add or change one, edit the list below: each entry is
// { text: "...", source: "..." }.
var HADITH_LIST = [
  {
    "text": "The finest act of goodness is that a person should treat kindly the loved ones of his father.",
    "source": "Sahih Muslim, Book 45, Hadith 14"
  },
  {
    "text": "The most despicable amongst persons in the eye of Allah is one who tries to fall into dispute with others (for nothing but only to display his knowledge and power of argumentation).",
    "source": "Sahih Muslim, Book 47, Hadith 6"
  },
  {
    "text": "Learn enough about your lineage to facilitate keeping your ties of kinship. For indeed keeping the ties of kinship encourages affection among the relatives, increases the wealth, and increases the lifespan.",
    "source": "Jami' at-Tirmidhi 1979"
  },
  {
    "text": "Nothing is placed on the Scale that is heavier than good character. Indeed the person with good character will have attained the rank of the person of fasting and prayer.",
    "source": "Jami' at-Tirmidhi 2003"
  },
  {
    "text": "May Allah's mercy be on him who is lenient in his buying, selling, and in demanding back his money.",
    "source": "Sahih al-Bukhari 2076"
  },
  {
    "text": "He who wants to publicise (his deeds), Allah will publicise (his humility), and he who makes a hypocritical display (of his deeds), Allah will make a display of him.",
    "source": "Sahih Muslim, Book 55, Hadith 60"
  },
  {
    "text": "None of you will have faith till he wishes for his (Muslim) brother what he likes for himself.",
    "source": "Sahih al-Bukhari 13"
  },
  {
    "text": "The strong is not the one who overcomes the people by his strength, but the strong is the one who controls himself while in anger.",
    "source": "Sahih al-Bukhari 6114"
  },
  {
    "text": "Indeed, among the greatest types of Jihad is a just statement before a tyrannical ruler.",
    "source": "Jami' at-Tirmidhi 2174"
  },
  {
    "text": "It is sufficient evil for a man to look down on his Muslim brother.",
    "source": "Sunan Ibn Majah 4213"
  },
  {
    "text": "Whoever was given his share of gentleness, then he has been given a share of good. And whoever has been prevented from his share of gentleness, then he has been prevented from his share of good.",
    "source": "Jami' at-Tirmidhi 2013"
  },
  {
    "text": "Giving charity to a poor person is charity, and (giving) to a relative is two things, charity and upholding the ties of kinship.",
    "source": "Sunan an-Nasa'i 2582"
  },
  {
    "text": "Allah has revealed to me that you should be humble towards one another and should not wrong one another.",
    "source": "Sunan Ibn Majah 4214"
  },
  {
    "text": "Every good is charity. Indeed among the good is to meet your brother with a smiling face, and to pour what is left in your bucket into the vessel of your brother.",
    "source": "Jami' at-Tirmidhi 1970"
  },
  {
    "text": "There is (at times) some sort of shade upon my heart, and I seek forgiveness from Allah a hundred times a day.",
    "source": "Sahih Muslim, Book 48, Hadith 52"
  },
  {
    "text": "One of the things people have learnt from the words of the earliest prophecy is: If you have no shame, do what you like.",
    "source": "Sunan Abi Dawud 4797"
  },
  {
    "text": "The whole world is a provision, and the best object of benefit of the world is the pious woman.",
    "source": "Sahih Muslim, Book 17, Hadith 76"
  },
  {
    "text": "While a person was going along the path he found a thorny branch upon it. He pushed it to a side and Allah approved (this action) of his and (as a mark of appreciation) granted him pardon.",
    "source": "Sahih Muslim, Book 45, Hadith 166"
  },
  {
    "text": "Allah is gentle, likes gentleness, and gives for gentleness what he does not give for harshness.",
    "source": "Sunan Abi Dawud 4807"
  },
  {
    "text": "Anjasha, drive slowly; do not break the vessels of glass, meaning the weak women.",
    "source": "Sahih Muslim, Book 43, Hadith 98"
  },
  {
    "text": "Verily Allah does not look to your faces and your wealth but He looks to your heart and to your deeds.",
    "source": "Sahih Muslim, Book 45, Hadith 42"
  },
  {
    "text": "Verily, when a Muslim visits his brother in Islam he is supposed to remain in the fruit garden of Paradise until he returns.",
    "source": "Sahih Muslim, Book 45, Hadith 51"
  },
  {
    "text": "Women may be married for four reasons: for her property, her ranks, her beauty and her religiosity. So get the one who is religious and prosper (lit. may your hands cleave to the dust).",
    "source": "Sunan Abi Dawud 2047"
  },
  {
    "text": "The severer of the tie of kinship would not get into Paradise.",
    "source": "Sahih Muslim, Book 45, Hadith 21"
  },
  {
    "text": "Al-Fuhsh is not present in anything but it mars it, and Al-Haya' is not present in anything but it beautifies it.",
    "source": "Jami' at-Tirmidhi 1974"
  },
  {
    "text": "One who brings peace between people is not a liar, he says something good, or reports something good.",
    "source": "Jami' at-Tirmidhi 1938"
  },
  {
    "text": "There is no gulp that brings greater reward with Allah than a gulp of anger that a man swallows (suppresses), seeking thereby the Face of Allah.",
    "source": "Sunan Ibn Majah 4189"
  },
  {
    "text": "No man earns anything better than that which he earns with his own hands, and what a man spends on himself, his wife, his child and his servant, then it is charity.",
    "source": "Sunan Ibn Majah 2138"
  },
  {
    "text": "The best alms is that which you give when you are rich, and you should start first to support your dependants.",
    "source": "Sahih al-Bukhari 5356"
  },
  {
    "text": "You will be rewarded for whatever you spend for Allah's sake even if it were a morsel which you put in your wife's mouth.",
    "source": "Sahih al-Bukhari 56"
  },
  {
    "text": "Wealth is not in having many possessions, but rather (true) wealth is feeling sufficiency in the soul.",
    "source": "Sahih al-Bukhari 6446"
  },
  {
    "text": "Whoever believes in the Last Day, let him treat his neighbour well. Whoever believes in Allah and Last Day, let him honor his guest. Whoever believes in Allah and the Last Day, let him say something good or else remain silent.",
    "source": "Sunan Ibn Majah 3672"
  },
  {
    "text": "No people sit in a gathering remembering Allah, But the angels surround them, mercy covers them, tranquility descends upon them and Allah remembers them before those who are with Him.",
    "source": "Sunan Ibn Majah 3791"
  },
  {
    "text": "The believer is to the believer like parts of a building, each one of them supporting the other.",
    "source": "Jami' at-Tirmidhi 1928"
  },
  {
    "text": "The son of Adam (i.e. man) grows old and so also two (desires) grow old with him, i.e., love for wealth and (a wish for) a long life.",
    "source": "Sahih al-Bukhari 6421"
  },
  {
    "text": "Do not laugh a lot, for laughing a lot deadens the heart.",
    "source": "Sunan Ibn Majah 4193"
  },
  {
    "text": "Beware of Zann (suspicion), for indeed Zann is the falsest of speech.",
    "source": "Jami' at-Tirmidhi 1988"
  },
  {
    "text": "He who is not merciful to others, will not be treated mercifully.",
    "source": "Sahih al-Bukhari 6013"
  },
  {
    "text": "Verily, there are one hundred (parts of) mercy for Allah, and it is one part of this mercy by virtue of which there is mutual love between the people and ninety-nine reserved for the Day of Resurrection.",
    "source": "Sahih Muslim, Book 50, Hadith 23"
  },
  {
    "text": "Do good deeds properly, sincerely and moderately and know that your deeds will not make you enter Paradise, and that the most beloved deed to Allah is the most regular and constant even if it were little.",
    "source": "Sahih al-Bukhari 6464"
  },
  {
    "text": "The similitude of believers in regard to mutual love, affection, fellow-feeling is that of one body; when any limb of it aches, the whole body aches, because of sleeplessness and fever.",
    "source": "Sahih Muslim, Book 45, Hadith 84"
  },
  {
    "text": "Nothing is heavier on the believer's Scale on the Day of Judgment than good character. For indeed Allah, Most High, is angered by the shameless obscene person.",
    "source": "Jami' at-Tirmidhi 2002"
  },
  {
    "text": "When anyone of you is fasting, let him not utter evil or ignorant speech. If anyone speaks to him in an ignorant manner, let him say: 'I am fasting.'",
    "source": "Sunan Ibn Majah 1691"
  },
  {
    "text": "Indeed Allah, Most High said: 'O son of Adam! Devote yourself to My worship, I will fill your chest with riches and alleviate your poverty. And if you do not do so, then I will fill your hands with problems and not alleviate your poverty.",
    "source": "Jami' at-Tirmidhi 2466"
  },
  {
    "text": "The best of you - or among the best of you - are those who pay off their debts in the best manner.",
    "source": "Sunan Ibn Majah 2423"
  },
  {
    "text": "A man's spending on his family is a deed of charity.",
    "source": "Sahih al-Bukhari 4006"
  },
  {
    "text": "He who likes that his sustenance should be expanded and his age may be lengthened should join the tie of kinship.",
    "source": "Sahih Muslim, Book 45, Hadith 24"
  },
  {
    "text": "Al-Wasil is not the one who recompenses the good done to him by his relatives, but Al-Wasil is the one who keeps good relations with those relatives who had severed the bond of kinship with him.",
    "source": "Sahih al-Bukhari 5991"
  },
  {
    "text": "Do not hate one another, nor be jealous of one another; and do not desert one another, but O Allah's worshipers! Be Brothers! And it is unlawful for a Muslim to desert his brother Muslim (and not to talk to him) for more than three nights.",
    "source": "Sahih al-Bukhari 6076"
  },
  {
    "text": "Allah says: 'I am the Most Self-Sufficient and I have no need for an associate. Thus he who does an action for someone else's sake as well as Mine will have that action renounced by Me to him whom he associated with Me.'",
    "source": "Sunan Ibn Majah 4202"
  },
  {
    "text": "Three things follow the bier of a dead man. Two of them come back and one is left with him: the members of his family, wealth and his good deeds. The members of his family and wealth come back and the deeds alone are left with him.",
    "source": "Sahih Muslim, Book 55, Hadith 8"
  },
  {
    "text": "One who looks after the orphan whether he is his relative or not, I and he would be together in Paradise like this, and Malik (explained it) with the gesture by drawing his index finger and middle finger close together.",
    "source": "Sahih Muslim, Book 55, Hadith 52"
  },
  {
    "text": "Indeed the most wholesome of what you consume is from your earnings, and indeed your children are from your earnings.",
    "source": "Jami' at-Tirmidhi 1358"
  },
  {
    "text": "The believer is the one from whom their (people's) wealth and lives are safe, and the Muhajir is the one who forsakes mistakes and sins.",
    "source": "Sunan Ibn Majah 3934"
  },
  {
    "text": "It is not lawful for the Muslim to shun his brother for more than three (days); they come face to face and this one turns away, and that one turns away. The best of them is the one who initiates the Salam.",
    "source": "Jami' at-Tirmidhi 1932"
  },
  {
    "text": "There is a Sadaqa to be given for every joint of the human body; and for every day on which the sun rises there is a reward of a Sadaqa (i.e. charitable gift) for the one who establishes justice among people.",
    "source": "Sahih al-Bukhari 2707"
  },
  {
    "text": "A believer is not stung twice (by something) out of one and the same hole.",
    "source": "Sahih al-Bukhari 6133"
  },
  {
    "text": "The most complete of the believers in faith is the one with the best character among them. And the best of you are those who are best to your women.",
    "source": "Jami' at-Tirmidhi 1162"
  },
  {
    "text": "If the son of Adam were to possess two valleys of riches. He would long for the third one. And the stomach of the son of Adam is not filled but with dust. And Allah returns to him who repents.",
    "source": "Sahih Muslim, Book 12, Hadith 152"
  },
  {
    "text": "Gabriel impressed upon me (kind treatment) towards the neighbour (so much) that I thought as if he would confer upon him the (right) of inheritance.",
    "source": "Sahih Muslim, Book 45, Hadith 182"
  },
  {
    "text": "There is no believing servant who supplicates for his brother behind his back (in his absence) that the Angels do not say: The same be for you too.",
    "source": "Sahih Muslim, Book 48, Hadith 119"
  },
  {
    "text": "The best among you are the best in character (having good manners).",
    "source": "Sahih al-Bukhari 6035"
  },
  {
    "text": "Whoever does not give up forged speech and evil actions, Allah is not in need of his leaving his food and drink (i.e. Allah will not accept his fasting).",
    "source": "Sahih al-Bukhari 1903"
  },
  {
    "text": "Worship the Most Merciful and spread (the greeting of) peace.",
    "source": "Sunan Ibn Majah 3694"
  },
  {
    "text": "Whoever is not grateful to the people, he is not grateful to Allah.",
    "source": "Jami' at-Tirmidhi 1954"
  },
  {
    "text": "The tie of kinship is suspended to the Throne and says: He who unites me Allah would unite him and he who severed me Allah would sever him.",
    "source": "Sahih Muslim, Book 45, Hadith 19"
  },
  {
    "text": "He has succeeded who accepts Islam, and is provided with what is sufficient and is made content by Allah.",
    "source": "Jami' at-Tirmidhi 2348"
  },
  {
    "text": "Allah said, 'O son of Adam! Spend, and I shall spend on you.",
    "source": "Sahih al-Bukhari 5352"
  },
  {
    "text": "Verily Allah is kind and He loves kindness and confers upon kindness which He does not confer upon severity.",
    "source": "Sahih Muslim, Book 45, Hadith 99"
  },
  {
    "text": "If you were not to commit sins, Allah would have swept you out of existence and would have replaced you by another people who have committed sin, and then asked forgiveness from Allah, and He would have granted them pardon.",
    "source": "Sahih Muslim, Book 50, Hadith 12"
  },
  {
    "text": "None of you should say: 'O Allah, forgive me if You wish; O Allah, be merciful to me if You wish,' but he should always appeal to Allah with determination, for nobody can force Allah to do something against His Will.",
    "source": "Sahih al-Bukhari 6339"
  },
  {
    "text": "A Muslim is a brother of another Muslim. So he should neither oppress him nor hand him over to an oppressor. And whoever fulfilled the needs of his brother, Allah will fulfill his needs.",
    "source": "Sahih al-Bukhari 6951"
  },
  {
    "text": "A believing man should not hate a believing woman; if he dislikes one of her characteristics, he will be pleased with another.",
    "source": "Sahih Muslim, Book 17, Hadith 81"
  },
  {
    "text": "A person said: Allah's Messenger, who amongst the people is most deserving of my good treatment? He said: Your mother, again your mother, again your mother, then your father, then your nearest relatives.",
    "source": "Sahih Muslim, Book 45, Hadith 2"
  },
  {
    "text": "Allah, the Mighty and Sublime, said: 'Those who love each other for the sake of My Majesty shall be upon podiums of light, and they will be admired by the Prophets and the martyrs.",
    "source": "Jami' at-Tirmidhi 2390"
  },
  {
    "text": "If you were to rely upon Allah with the required reliance, then He would provide for you just as a bird is provided for, it goes out in the morning empty, and returns full.",
    "source": "Jami' at-Tirmidhi 2344"
  },
  {
    "text": "A man is upon the religion of his friend, so let one of you look at whom he befriends.",
    "source": "Jami' at-Tirmidhi 2378"
  },
  {
    "text": "The one who eats and is grateful is like the status of the patient fasting person.",
    "source": "Jami' at-Tirmidhi 2486"
  },
  {
    "text": "A strong believer is better and is more lovable to Allah than a weak believer, and there is good in everyone, (but) cherish that which gives you benefit (in the Hereafter) and seek help from Allah and do not lose heart.",
    "source": "Sahih Muslim, Book 46, Hadith 52"
  },
  {
    "text": "Charity does not decrease wealth, no one forgives another except that Allah increases his honor, and no one humbles himself for the sake of Allah except that Allah raises his status.",
    "source": "Sahih Muslim, Book 45, Hadith 90"
  },
  {
    "text": "The young should greet the old, the passer by should greet the sitting one, and the small group of persons should greet the large group of persons.",
    "source": "Sahih al-Bukhari 6231"
  },
  {
    "text": "Being honorable is wealth and noble character is piety.",
    "source": "Sunan Ibn Majah 4219"
  },
  {
    "text": "He is not one of us who does not have mercy upon our young, nor knows the honor of our elders.",
    "source": "Jami' at-Tirmidhi 1920"
  },
  {
    "text": "Verily, Allah would say on the Day of Resurrection: Where are those who have mutual love for My Glory's sake? Today I shall shelter them in My shadow when there is no other shadow but the shadow of Mine.",
    "source": "Sahih Muslim, Book 45, Hadith 46"
  },
  {
    "text": "A Muslim is the one who avoids harming Muslims with his tongue and hands. And a Muhajir (emigrant) is the one who gives up (abandons) all what Allah has forbidden.",
    "source": "Sahih al-Bukhari 10"
  },
  {
    "text": "A man said to the Prophet (peace be upon him), 'Advise me!' He said, 'Do not become angry and furious.'",
    "source": "Sahih al-Bukhari 6116"
  },
  {
    "text": "Indeed, Allah, is Hayy, Generous, when a man raises his hands to Him, He feels too shy to return them to him empty and rejected.",
    "source": "Jami' at-Tirmidhi 3556"
  },
  {
    "text": "The best of you is the best to his wives, and I am the best of you to my wives.",
    "source": "Jami' at-Tirmidhi 3895"
  },
  {
    "text": "Never a believer is stricken with discomfort, hardship or illness, grief or even with mental worry that his sins are not expiated for him.",
    "source": "Sahih Muslim, Book 45, Hadith 66"
  },
  {
    "text": "Whoever takes the wrongdoer's side in a dispute or supports wrongdoing, he will remain subject to the wrath of Allah until he gives it up.",
    "source": "Sunan Ibn Majah 2320"
  }
];
