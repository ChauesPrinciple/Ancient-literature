(() => {
  'use strict';
  const chapters = [
  {
    "title": "The Drive",
    "questions": [
      {
        "term": "Simile",
        "before": {
          "prompt": "In The Epic of Gilgamesh, the grieving king “Roared like a lioness robbed of her whelps” (line 636). Which term names the comparison?",
          "options": [
            "Hyperbole",
            "Simile",
            "Personification",
            "Metaphor"
          ],
          "answer": 1,
          "why": "“Like” links the king’s roar to the cry of a lioness. The detail about her lost cubs makes the roar an expression of grief."
        },
        "after": {
          "prompt": "In Works and Days, Hesiod says of an idle man, “he is like the stingless drones who waste the labor of the bees” (line 170). Which term names the comparison?",
          "options": [
            "Personification",
            "Metaphor",
            "Hyperbole",
            "Simile"
          ],
          "answer": 3,
          "why": "“Like” links the idle man to drones. The next phrase, “eating without working,” tells us exactly which habit Hesiod wants us to notice."
        }
      },
      {
        "term": "Diction",
        "before": {
          "prompt": "Dante opens the Inferno with “the journey of our life” and then “I found myself within a forest dark” (lines 1–2). What does the shift from “our” to “I” invite us to do?",
          "options": [
            "Hear two travelers taking turns telling the story.",
            "Identify the group that helped Dante find the path.",
            "Recognize a shared experience in one traveler’s predicament.",
            "Decide when Dante became separated from his companions."
          ],
          "answer": 2,
          "why": "“Our” gives readers a place in the journey before “I” puts a single traveler in the forest. The change in pronouns lets the episode speak to both."
        },
        "after": {
          "prompt": "In the Popol Vuh, the gods make “four perfect men” and then decide, “These men were too perfect” (lines 29–30, 35). How does adding “too” change the judgment?",
          "options": [
            "It makes the creators’ success a possible threat to them.",
            "It suggests that one of the four men surpassed the others.",
            "It implies that the men lost the abilities they were given.",
            "It signals that the men have begun to boast of their abilities."
          ],
          "answer": 0,
          "why": "“Too” marks a limit the creators think the men have crossed. The next sentence, “They knew overmuch,” tells us what troubles the gods."
        }
      },
      {
        "term": "Heroic System",
        "before": {
          "prompt": "A reader using Becker argues that Gilgamesh can risk death because he expects his reputation to survive him. Which phrase from his speech before the cedar expedition best supports that claim (The Epic of Gilgamesh, lines 284–94)?",
          "options": [
            "“Who, O my friend, is unconquered by death?”",
            "“I’ll be your protector, marching in front of you!”",
            "“Your own mouth shall tell others that you feared the onslaught of battle”",
            "“Whereas I, if I should fall, will have established my name forever.”"
          ],
          "answer": 3,
          "why": "“Fall” allows for his death, while “forever” gives his name a future. That pairing explains why the danger of the expedition can make it worth taking."
        },
        "after": {
          "prompt": "A reader using Becker argues that Gilgamesh wants the whole community to help preserve Enkidu’s standing after death. Which promise most directly supports that claim (The Epic of Gilgamesh, lines 640–45)?",
          "options": [
            "“Friend, I will give you a magnificent funeral”",
            "“I will make all the people of Uruk lament in your honor”",
            "“I myself for your sake will cover myself in dust”",
            "“I will put on the skin of a lion and range over the desert”"
          ],
          "answer": 1,
          "why": "“All the people of Uruk” names the community, and “in your honor” tells us what its mourning will do for Enkidu. An elaborate funeral alone leaves the participants unspecified."
        }
      },
      {
        "term": "Metafiction",
        "before": {
          "prompt": "At the height of a fight in Don Quixote, the narrator says “the author of the history leaves this battle impending” because he “could find nothing more written” (lines 2582–83). What makes this interruption metafictional?",
          "options": [
            "The search for material to finish the story becomes part of the story.",
            "A delay in the action gives the reader time to fear for the knight.",
            "The narrator makes fun of the dangers knights face in romances.",
            "The reader has to weigh two fighters’ conflicting accounts of a duel."
          ],
          "answer": 0,
          "why": "The fight stops because the written account stops. By making the missing account a problem for the narrator, Cervantes draws attention to how the book gets made."
        },
        "after": {
          "prompt": "In Don Quixote, the bachelor reports that readers find a tale “out of place” in the knight’s history. Don Quixote replies that “the author of my history was no sage” (lines 14129–33). What makes this exchange metafictional?",
          "options": [
            "A second speaker gives the reader a different view of the knight.",
            "The knight insults a writer in the language of chivalric romance.",
            "A character joins a debate about how his own story was put together.",
            "The knight’s complaint raises doubts about his judgment of strangers."
          ],
          "answer": 2,
          "why": "“My history” makes the knight both the subject of the book and a critic of its author’s choices. The debate concerns what belongs in the very story we are reading."
        }
      },
      {
        "term": "Juxtaposition",
        "before": {
          "prompt": "In Works and Days, Zeus arranges for the “sheer, hopeless snare” to be delivered “as a gift” (lines 27–28). Which essay claim best uses those two descriptions to examine a modern issue?",
          "options": [
            "The divine messenger helps explain why celebrity endorsements attract audiences to new products.",
            "The sequence of events offers a way to compare ancient gift customs with modern sales promotions.",
            "Calling a trap a gift helps explain how a “free” trial can hide the cost of automatic renewal.",
            "Zeus’s choice of gifts suggests that shoppers value a product more when it comes from a powerful brand."
          ],
          "answer": 2,
          "why": "The recipient sees a gift while the reader sees a trap. A free trial that renews for a fee gives the essay a specific case in which to test the gap between a promise and its cost."
        },
        "after": {
          "prompt": "In Don Quixote, the knight sees “monstrous giants” where Sancho sees “windmills” (lines 2398–2405). Which essay claim best uses those two descriptions to examine a modern issue?",
          "options": [
            "The friends’ unequal status helps explain why online audiences prefer advice from well-known commentators.",
            "The competing labels show how a misleading caption can turn an ordinary video into apparent evidence of danger.",
            "The knight’s taste for adventure explains why dramatic videos draw more viewers than technical demonstrations.",
            "The exchange invites a comparison of the way travelers once shared news and the way people share it online."
          ],
          "answer": 1,
          "why": "Both men look at the same objects. One label turns them into a threat. The claim about captions gives the writer a way to examine how a description can change what viewers think they see."
        }
      }
    ],
    "model": {
      "term": "Personification",
      "definition": "A figure of speech that gives an idea, object, or force the actions or qualities of a person.",
      "work": "Works and Days",
      "author": "Hesiod",
      "quote": "The better path is to go by on the other side towards Justice; for Justice beats Outrage when she comes at length to the end of the race.",
      "location": "Course lines 114–115, translated by Hugh G. Evelyn-White",
      "href": "modules/module-2-cosmogonies/05-hesiod-works-and-days-text.html#line-114",
      "explanation": "Hesiod gives Justice a rival and a finish line. The words “at length” leave room for Outrage to lead for much of the race. What happens to the people who need Justice while they wait?",
      "topic": "If a school overturns a suspension after a student has missed final exams, has Justice won? Use Hesiod’s race to argue what a fair appeals process owes students while they wait."
    },
    "intro": "modules/module-1-introductions/03-chapter-one-introduction-the-drive.html"
  },
  {
    "title": "The Warrior",
    "questions": [
      {
        "term": "Epithet",
        "before": {
          "prompt": "In Book I of the Iliad, “swift-footed Achilles rose and spoke” (line 44). Later, “Swift-footed Achilles spoke in reply” (line 59). How does “swift-footed” work here?",
          "options": [
            "A simile compares his speaking pace to a race.",
            "An epithet identifies the speaker by a familiar trait.",
            "A kenning replaces the speaker’s name with a compound.",
            "A metaphor presents the argument as a footrace."
          ],
          "answer": 1,
          "why": "The description travels with Achilles’ name even when he stands up to speak. Speed helps identify him. Neither passage describes a race."
        },
        "after": {
          "prompt": "In the Iliad, “The goddess, bright-eyed Athene, replied” (Book I, line 128). Later, “Bright-eyed Athene departed with those words” (Book V, line 442). How does “bright-eyed” work here?",
          "options": [
            "A metaphor presents Athene as a source of light.",
            "A simile compares Athene’s eyes to stars.",
            "An epithet identifies a characteristic of the goddess.",
            "A kenning stands in place of the goddess’s name."
          ],
          "answer": 2,
          "why": "Athene keeps the same description as the scene and her actions change. Each time it accompanies her name, helping a listener recognize her."
        }
      },
      {
        "term": "Dharma",
        "before": {
          "prompt": "In the Bhagavad Gita, Krishna says, “Let right deeds be Thy motive, not the fruit which comes from them. And live in action! Labour!” (chapter II, lines 370–372). Which choice best explains how Arjuna can fulfill his dharma?",
          "options": [
            "Wait to act until he knows which choice will bring victory.",
            "Choose the task that earns the highest praise for his family.",
            "Withdraw from action to free himself from wanting a reward.",
            "Do what duty requires without making a reward his motive."
          ],
          "answer": 3,
          "why": "The word “motive” directs attention to why Arjuna acts. “Labour!” rules out walking away from the task as a way to escape desire."
        },
        "after": {
          "prompt": "In the Bhagavad Gita, Krishna says, “such earthly duty do Free from desire, and thou shalt well perform Thy heavenly purpose” (chapter III, lines 511–513). Which reading of dharma accounts for both parts of his advice?",
          "options": [
            "Carrying out his obligations without seeking personal gain serves a larger order.",
            "Leaving earthly obligations behind allows Arjuna to pursue his spiritual aims.",
            "Choosing the action he most desires reveals the duty assigned to him.",
            "Winning recognition from others shows that he has served his higher purpose."
          ],
          "answer": 0,
          "why": "The verb “do” keeps earthly obligations in force. The phrase “Free from desire” links the way Arjuna acts to his “heavenly purpose.”"
        }
      },
      {
        "term": "Comitatus",
        "before": {
          "prompt": "In Beowulf, Wiglaf reminds the warriors of the lord “Who gave us these ring-treasures” (section XXXVI, line 2877). Which detail most directly shows that the bond of comitatus placed an obligation on them in return?",
          "options": [
            "“He was hot for the battle” (line 2845)",
            "“the youthful champion might charge in the battle” (line 2865)",
            "“We promised in the hall the lord of us all” (line 2875)",
            "“Wiglaf uttered many a right-saying” (line 2870)"
          ],
          "answer": 2,
          "why": "“We promised” makes the commitment collective. Wiglaf reminds the men of what they pledged to the lord who armed them. His own eagerness for battle would tell us about just one warrior."
        },
        "after": {
          "prompt": "In Beowulf, Wiglaf points to “the liegelord who gave you the jewels” (section XXXIX, line 3214). Which detail most directly shows how the warriors failed to keep their side of the comitatus bond?",
          "options": [
            "“The ornament-armor wherein ye are standing” (line 3215)",
            "“Too few of protectors Came round the king at the critical moment.” (lines 3236–3237)",
            "“He waxed the weaker when with weapon I smote on” (line 3234)",
            "“I life-protection but little was able” (line 3229)"
          ],
          "answer": 1,
          "why": "The king gave the men valuables and armor. In return they owed him protection, but “Too few of protectors” came when he needed them. Wiglaf’s own limits in battle are a separate issue."
        }
      },
      {
        "term": "Metaphor",
        "before": {
          "prompt": "In Hamlet, Guildenstern says he cannot play a pipe. Hamlet tells him, “You would play upon me” and “you would seem to know my stops” (3.2, lines 2262–2263). What does the pipe metaphor suggest about Guildenstern’s questions?",
          "options": [
            "He expects to draw out the answers he wants as a player produces notes.",
            "He wants Hamlet to teach him how to perform for the court.",
            "He is waiting for Hamlet to tell him when to stop speaking.",
            "He hopes to accompany Hamlet as an equal partner in a performance."
          ],
          "answer": 0,
          "why": "The “stops” are openings a player controls to change the pitch. Hamlet resents the assumption that a questioner can control what comes out of him just as easily."
        },
        "after": {
          "prompt": "In Hamlet, Rosencrantz is a sponge that “soaks up the King's countenance, his rewards, his authorities” (4.2, lines 2720–2721). Hamlet adds, “it is but squeezing you and, sponge, you shall be dry again” (lines 2724–2725). What does the metaphor suggest about court service?",
          "options": [
            "Royal favor lets Rosencrantz hold on to influence as his duties grow.",
            "Rosencrantz absorbs the blame for decisions the king wishes to hide.",
            "Rosencrantz can use his knowledge to set the terms of his service.",
            "The king can extract what Rosencrantz has gathered and leave him empty."
          ],
          "answer": 3,
          "why": "The sponge first “soaks up” royal favors. Then “squeezing” puts control in the king’s hands. The same sponge that seemed full can end up dry."
        }
      },
      {
        "term": "Diction",
        "before": {
          "prompt": "In The Song of Roland, Oliver urges Roland to sound the horn for help. Roland replies, “A fool I should be found” and “In France the Douce would perish my renown” (laisse LXXXIII, lines 1197–1198). Which essay claim best connects his diction to an athlete’s decision about reporting an injury?",
          "options": [
            "The word “fool” suggests Roland doubts his judgment, much as an athlete might misread an injury.",
            "The word “renown” makes asking for help a threat to reputation, a fear that may keep athletes quiet about injuries.",
            "The reference to “France” suggests Roland trusts distant authorities, much as athletes may rely on league officials for protection.",
            "The verb “perish” signals Roland’s fear of physical harm, much as athletes fear that playing hurt will worsen an injury."
          ],
          "answer": 1,
          "why": "What Roland says would “perish” is his reputation. That gives the essay a specific reason to investigate why an athlete might conceal an injury. Evidence about athletes would still have to come from research."
        },
        "after": {
          "prompt": "In The Song of Roland, Roland refuses to call for aid, insisting, “Never by me shall men reproach my clan” (laisse LXXXV, line 1223). Which essay claim best uses his diction to examine why a worker might hesitate to report a safety problem?",
          "options": [
            "“Never” stresses Roland’s commitment to procedure, much as workers may wait for a supervisor’s approval.",
            "The phrase “by me” suggests Roland doubts anyone will hear his warning, much as workers may distrust reporting systems.",
            "The words “reproach my clan” make blame a group concern, a pressure that may discourage workers from exposing a team’s mistakes.",
            "The reference to “men” shows that Roland trusts his peers’ judgment, much as workers may prefer advice from experienced coworkers."
          ],
          "answer": 2,
          "why": "The verb “reproach” names a public judgment, and “my clan” extends its cost to others. The modern parallel is fear of bringing blame on one’s group. An essay would need research on how that pressure affects reporting."
        }
      }
    ],
    "model": {
      "term": "Simile",
      "definition": "A comparison that uses “like” or “as” to show how one thing resembles another.",
      "work": "The Iliad",
      "author": "Homer, translated by A. S. Kline",
      "quote": "Then Teucer would scurry back, like a child to its mother, taking shelter again behind Ajax’s shining shield.",
      "location": "Book VIII, lines 1319–1320",
      "href": "modules/module-6-the-iliad/04-the-iliad.html#line-1319",
      "explanation": "Ajax moves his shield aside so Teucer can shoot. The word “again” makes shelter part of their routine. Comparing the archer to a child returning to its mother lets us see how much his skill in battle depends on the care another warrior provides.",
      "topic": "How might the image of Teucer sheltering behind Ajax help explain why a firefighter who relies on a partner’s protection can still be seen as brave?"
    },
    "intro": "modules/module-6-the-iliad/02-chapter-two-introduction-the-warrior.html"
  },
  {
    "title": "The Woman",
    "questions": [
      {
        "term": "Simile",
        "before": {
          "prompt": "In Medea, the Nurse describes her mistress glaring at the servants. “She’s just like a bull / or lioness with cubs” (lines 215–16). Which term best describes the Nurse’s phrasing?",
          "options": [
            "An epithet that gives Medea a lasting title",
            "A simile that lets us picture the look Medea gives them",
            "A metaphor that turns the servants into cubs",
            "An allusion to a particular story about a lioness"
          ],
          "answer": 1,
          "why": "“Like” asks us to see the resemblance between Medea’s glare and an animal’s warning look. The Nurse is telling us what it feels like to approach her."
        },
        "after": {
          "prompt": "In Medea, Jason plans to haul in his sails “like a skilled helmsman on a ship” (lines 621–24). What device does the phrase in quotation marks use?",
          "options": [
            "An allusion to the name of the ship Jason sailed",
            "A metaphor equating Medea’s voice with a storm",
            "An epithet that gives Jason his official rank",
            "A simile comparing Jason’s defense to steering a ship"
          ],
          "answer": 3,
          "why": "“Like” compares Jason’s handling of the argument to a helmsman’s handling of a ship. The storm comes in the next lines. The comparison lets Jason cast himself as the skillful one."
        }
      },
      {
        "term": "Frame Narrative",
        "before": {
          "prompt": "In One Thousand and One Nights, the Wazir fears his daughter will meet the fate of the bull and the ass. After she asks what happened, he begins, “KNOW, O my daughter, that there was once a merchant” (lines 359–62). What does “O my daughter” tell us about the frame narrative?",
          "options": [
            "The merchant’s family learns why the Wazir is angry with his daughter.",
            "The daughter has taken over the telling of the animal tale.",
            "The Wazir is using the merchant’s story to warn Scheherazade.",
            "The Wazir is describing a merchant whom Scheherazade remembers meeting."
          ],
          "answer": 2,
          "why": "The Wazir is still addressing Scheherazade when he introduces the merchant. The danger she faces in the outer story gives him a reason to tell the inner one."
        },
        "after": {
          "prompt": "In One Thousand and One Nights, the king agrees to hear a story. Scheherazade begins, “IT hath reached me, O auspicious King, that there was a fisherman” (lines 575–80). What does the address to the king reveal about the frame narrative?",
          "options": [
            "Scheherazade keeps the listener in the royal chamber present as she introduces the fisherman.",
            "The fisherman is asking his ruler for permission to tell a story.",
            "The king has begun to narrate the fisherman’s adventures to Scheherazade.",
            "Scheherazade identifies the king as the source of the story she is repeating."
          ],
          "answer": 0,
          "why": "The king has just given Scheherazade permission to speak. “O auspicious King” names her listener in the outer story, while “there was a fisherman” opens the tale he will hear."
        }
      },
      {
        "term": "Diction",
        "before": {
          "prompt": "In The Wife of Bath’s Tale, a reader argues that the knight describes what women want in marriage in the language of political power. Which words from his answer at court offer the strongest evidence (lines 1043–48)?",
          "options": [
            "“sovereignty” and “mastery”",
            "“husband” and “lover”",
            "“desire” and “wish”",
            "“generally” and “self-same”"
          ],
          "answer": 0,
          "why": "“Sovereignty” and “mastery” name powers a ruler might exercise. The knight applies them to the relationship between a woman and her husband or lover."
        },
        "after": {
          "prompt": "At the end of The Wife of Bath’s Tale, the knight leaves a decision to his wife. Which pair of words from their exchange most clearly presents that choice as a transfer of authority (lines 1236–44)?",
          "options": [
            "“lady” and “wife”",
            "“pleasant” and “honour”",
            "“governance” and “mastery”",
            "“dear” and “love”"
          ],
          "answer": 2,
          "why": "He places himself in her “governance.” She asks if she has won “mastery.” Both speakers use the language of ruling to describe who gets to decide."
        }
      },
      {
        "term": "Juxtaposition",
        "before": {
          "prompt": "In Medea, men say women live “safe and secure at home” while men go to war. Medea would rather stand “three times in battle” than “give birth once” (lines 287–91). What does placing those risks side by side allow her to challenge?",
          "options": [
            "The belief that soldiers fight to keep their families safe",
            "The expectation that a mother should give birth more than once",
            "The assumption that women have trained to use a shield",
            "The claim that staying home spares women physical danger"
          ],
          "answer": 3,
          "why": "Childbirth belongs to the supposedly safe life at home. By setting one birth beside three battles, Medea makes the danger left out of the men’s account hard to miss."
        },
        "after": {
          "prompt": "In The Book of the City of Ladies, Novella lectures from her father’s chair but has a “little curtain drawn in front of her” to avoid distracting the students (lines 124–28). What tension does the juxtaposition of chair and curtain bring out?",
          "options": [
            "Her father wants her to teach a subject she would rather study privately.",
            "Her learning earns her a public role while her appearance is treated as a problem.",
            "Her students question her knowledge of the law whenever they can see her.",
            "Her skill as a teacher depends on keeping her identity secret from her students."
          ],
          "answer": 1,
          "why": "The chair shows that Novella is qualified to take her father’s place. The explanation for the curtain shifts attention from what she knows to what the audience might see."
        }
      },
      {
        "term": "Point of View",
        "before": {
          "prompt": "The Wife of Bath asks, “Who wrote the histories, tell me who?” and imagines women writing the stories instead (Prologue, lines 698–701). Which essay claim best uses her point of view to examine a school’s current history curriculum?",
          "options": [
            "The Wife’s interest in writers shows why a history course should teach the biographies of its textbook authors.",
            "The Wife’s question proves that women who write school histories judge men more harshly than men judge women.",
            "The Wife’s question gives us a way to test whose experiences disappear when a textbook draws only on accounts by male officials.",
            "The Wife’s remarks show that a history book with equal numbers of male and female authors will give a balanced account."
          ],
          "answer": 2,
          "why": "She asks how changing the people who tell the story might change the story itself. A student could test that claim by comparing an official account with accounts by women who lived through the same event."
        },
        "after": {
          "prompt": "In The Book of the City of Ladies, Christine cannot reconcile what she knows of women with what scholars write. She admits, “Yet I still argued vehemently against women” (lines 29–34). Which essay claim best uses her point of view to examine how a school handles reports of bias today?",
          "options": [
            "Christine’s self-doubt helps explain why a student might discount her own experience when respected staff repeatedly deny a pattern of bias.",
            "Christine’s admission shows that students who report bias are likely to change their accounts if questioned.",
            "Christine’s respect for scholars suggests that adding more senior staff to a review panel will settle disagreements about bias.",
            "Christine’s experience establishes that firsthand reports are always more reliable than findings from a school investigation."
          ],
          "answer": 0,
          "why": "“Yet” marks the gap between what Christine has observed and what she finds herself arguing. Her account lets a writer examine how the authority of other voices can shape a student’s confidence in her own testimony."
        }
      }
    ],
    "model": {
      "term": "Personification",
      "definition": "A writer gives an idea a human role, letting it speak or act as a person.",
      "work": "The Book of the City of Ladies",
      "author": "Christine de Pizan",
      "quote": "Lady Reason explains that some men who blame women do it with good intentions, though good intentions are no excuse for error.",
      "location": "Excerpt {7}, lines 146–47",
      "href": "modules/module-14-the-book-of-the-city-of-ladies/03-the-book-of-the-city-of-ladies.html#line-146",
      "explanation": "Christine can ask a woman named Reason to weigh what men have written about women. The verb “explains” gives Reason the role of a teacher. Here she separates a writer’s intentions from the accuracy of his claims. That distinction gives Christine a way to question a respected writer without having to prove that he meant harm.",
      "topic": "How could Lady Reason’s distinction between good intentions and errors help a school assess a well-meant recommendation letter that relies on gender stereotypes?"
    },
    "intro": "modules/module-11-medea/02-chapter-three-introduction-the-women.html"
  }
];
  const works = [
  {
    "title": "The Popol Vuh",
    "href": "modules/module-2-cosmogonies/04-the-popol-vuh-text.html"
  },
  {
    "title": "Hesiod, Works and Days",
    "href": "modules/module-2-cosmogonies/05-hesiod-works-and-days-text.html"
  },
  {
    "title": "Gilgamesh",
    "href": "modules/module-3-gilgamesh/03-gilgamesh-text.html"
  },
  {
    "title": "The Inferno",
    "href": "modules/module-4-the-inferno/03-the-inferno-text.html"
  },
  {
    "title": "Don Quixote",
    "href": "modules/module-5-don-quixote/03-don-quixote-text.html"
  },
  {
    "title": "The Iliad",
    "href": "modules/module-6-the-iliad/04-the-iliad.html"
  },
  {
    "title": "The Bhagavad Gita",
    "href": "modules/module-7-the-bhagavad-gita/03-the-bhagavad-ghita.html"
  },
  {
    "title": "Beowulf",
    "href": "modules/module-8-beowulf/03-beowulf.html"
  },
  {
    "title": "The Song of Roland",
    "href": "modules/module-9-song-of-roland/03-the-song-of-roland.html"
  },
  {
    "title": "Hamlet",
    "href": "modules/module-10-hamlet/03-hamlet-text.html"
  },
  {
    "title": "Medea",
    "href": "modules/module-11-medea/04-medea-text.html"
  },
  {
    "title": "One Thousand and One Nights",
    "href": "modules/module-12-one-thousand-and-one-nights/03-one-thousand-and-one-nights.html"
  },
  {
    "title": "The Wife of Bath",
    "href": "modules/module-13-the-wife-of-bath/03-the-wife-of-bath-text.html"
  },
  {
    "title": "The Book of the City of Ladies",
    "href": "modules/module-14-the-book-of-the-city-of-ladies/03-the-book-of-the-city-of-ladies.html"
  }
];
  const glossary = {
  "Abject": "term-abject",
  "Allegory": "term-allegory",
  "Alliteration": "term-alliteration",
  "Allusion": "term-allusion",
  "Anathema": "term-anathema",
  "Antagonist": "term-antagonist",
  "Apostrophe": "term-apostrophe",
  "Archetype": "term-archetype",
  "Aristeia": "term-aristeia",
  "Canto": "term-canto",
  "Catharsis": "term-catharsis",
  "Chevalier": "term-chevalier",
  "Chivalric": "term-chivalric",
  "Climax": "term-climax",
  "Comitatus": "term-comitatus",
  "Courtly Love": "term-courtly-love",
  "Cultural Area": "term-cultural-area",
  "Denouement": "term-denouement",
  "Deus Ex Machina": "term-deus-ex-machina",
  "Dharma": "term-dharma",
  "Diction": "term-diction",
  "Didactic": "term-didactic",
  "Epithet": "term-epithet",
  "Exposition": "term-exposition",
  "Feudalism": "term-feudalism",
  "Figure Fulfillment": "term-figure-fulfillment",
  "Foreshadowing": "term-foreshadowing",
  "Frame Narrative": "term-frame-narrative",
  "Hauberk": "term-hauberk",
  "Hero": "term-hero",
  "Heroic System": "term-heroic-system",
  "Hubris": "term-hubris",
  "Hyperbole": "term-hyperbole",
  "Imagery": "term-imagery",
  "In medias res": "term-in-medias-res",
  "Intertextuality": "term-intertextuality",
  "Irony": "term-irony",
  "Juxtaposition": "term-juxtaposition",
  "Karma": "term-karma",
  "Kenning": "term-kenning",
  "Largesse": "term-largesse",
  "MacGuffin": "term-macguffin",
  "Metafiction": "term-metafiction",
  "Metaphor": "term-metaphor",
  "Metonymy": "term-metonymy",
  "Monotheistic": "term-monotheistic",
  "Motif": "term-motif",
  "Narrator": "term-narrator",
  "Orientalism": "term-orientalism",
  "Parody": "term-parody",
  "Personification": "term-personification",
  "Point of View": "term-point-of-view",
  "Polytheistic": "term-polytheistic",
  "Post-Traumatic Stress Disorder": "term-post-traumatic-stress-disorder",
  "Propaganda": "term-propaganda",
  "Protagonist": "term-protagonist",
  "Redress": "term-redress",
  "Satire": "term-satire",
  "Semiotics": "term-semiotics",
  "Simile": "term-simile",
  "Soliloquy": "term-soliloquy",
  "Subtext": "term-subtext",
  "Symbolic": "term-symbolic",
  "Syncretic": "term-syncretic",
  "Syndesis": "term-syndesis",
  "Themis": "term-themis",
  "Vassal": "term-vassal",
  "Verisimilitude": "term-verisimilitude",
  "Wergild": "term-wergild",
  "Zero Sum": "term-zero-sum"
};
  const linkBase = 'https://docs.google.com/forms/d/e/1FAIpQLSecpDTX4TtOZbtSuqpHXIHWeHdEw75HJuwqQYTKnfFaU3AsXA/viewform';
  const key = 'engl2310.glossary.v1';
  const $ = id => document.getElementById('gl-' + id);
  const stage = $('stage');
  const escape = s => String(s ?? '').replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
  const roman = ['I','II','III'];
  const labels = {before:'Before', after:'After'};
  const phases = Object.keys(labels);
  const idFor = (i, phase) => (i+1) + '-' + phase;
  const code = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), x => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x % 32]).join('');
  const newRecord = () => ({version:1,code:code(),answers:{},scores:{},notes:{}});
  const keys = chapters.flatMap((_,i) => phases.map(p => idFor(i,p)));
  const fieldNames = ['term','guess','mode','definition','author','work','where','quote','reading','etymology','issue','claim','peer','verifier','response'];
  const valid = r => r?.version === 1 && typeof r.code === 'string' && /^[A-Z0-9]{8}$/.test(r.code)
    && [r.answers,r.scores,r.notes].every(d => d && typeof d === 'object' && !Array.isArray(d))
    && Object.entries(r.notes).every(([n,v]) => ['1','2','3'].includes(n) && v && typeof v === 'object'
        && Object.entries(v).every(([k,s]) => fieldNames.includes(k) && typeof s === 'string' && s.length <= 6000))
    && Object.entries(r.answers).every(([k,a]) => keys.includes(k) && Array.isArray(a) && a.length === 5
        && a.every(x => x === null || (Number.isInteger(x) && x >= 0 && x <= 3)))
    && Object.entries(r.scores).every(([k,n]) => keys.includes(k) && r.answers[k]?.every(Number.isInteger)
        && n === tally(chapters[Number(k[0])-1],k.slice(2),r.answers[k]));
  function tally(ch,p,a) { return ch.questions.reduce((n,q,i) => n + Number(a[i] === q[p].answer),0); }
  let record = newRecord(), temporary = false;
  try {
    const saved = localStorage.getItem(key);
    if (saved) {
      const r = JSON.parse(saved);
      if (!valid(r)) throw Error('Unreadable record');
      record = r;
    }
  } catch { temporary = true; }
  function save() {
    $('code').textContent = record.code;
    if (!temporary) try { localStorage.setItem(key, JSON.stringify(record)); } catch { temporary = true; }
    $('storage').textContent = temporary ? 'Storage is unavailable. Download your work below before leaving this page.' : '';
  }
  function download(name,contents,type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([contents], {type}));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  function goTo(el) { el.focus({preventScroll:true}); el.scrollIntoView({block:'start'}); }
  function heading(s) { return '<h2 tabindex="-1" id="gl-heading">' + escape(s) + '</h2>'; }
  function chart(i) {
    const [a,b] = phases.map(p => record.scores[idFor(i,p)]);
    const delta = b-a;
    const rows = phases.map((p,j) => {
      const score = [a,b][j];
      return '<div class="gl-bar '+p+'"><span>'+labels[p]+'</span><span class="gl-track" aria-hidden="true"><i style="width:'+((score || 0)*20)+'%"></i></span><strong>'+(score == null ? 'Pending' : score+' / 5')+'</strong></div>';
    }).join('');
    const diff = a == null || b == null ? '' : '<p class="gl-delta">'+(delta === 0 ? 'No change' : Math.abs(delta)+' point'+(Math.abs(delta)===1?'':'s')+(delta>0?' higher':' lower'))+' after reading</p>';
    return '<figure class="gl-chart" aria-label="Chapter '+roman[i]+' scores">'+rows+diff+'</figure>';
  }
  function overview() {
    document.title = 'Glossary assignment | Ancient Literature';
    const cards = chapters.map((ch,i) => {
      const links = phases.map(p => {
        const k = idFor(i,p), done = record.scores[k] != null;
        const label = done ? 'Review '+p : record.answers[k]?.some(Number.isInteger) ? 'Continue '+p : labels[p]+' reading';
        return '<a class="gl-action '+(p==='before'?'gl-primary':'')+'" href="#'+k+'" aria-label="'+label+', chapter '+roman[i]+'">'+label+'</a>';
      }).join('');
      return '<section class="gl-chapter"><div><p class="gl-overline">Chapter '+roman[i]+'</p><h3>'+ch.title+'</h3><div class="gl-row">'+links+'</div></div>'+chart(i)+'</section>';
    }).join('');
    stage.innerHTML = '<p class="gl-overline">Assignments · Literary analysis</p>'+heading('Glossary assignment')+
      '<p class="gl-lede">What changes when you read a word in context? Try five questions before each chapter. After reading, use a new passage to test what you learned and develop a claim for your essay.</p>'+
      cards+'<p class="gl-fine">Each question is worth one point. The chart compares your first scores. Your glossary entry is for writing practice and has no automatic grade.</p>';
  }
  function review(ch,p,a) {
    return '<details class="gl-review"><summary>Review answers and textual clues</summary>'+ch.questions.map((q,j) => {
      const item = q[p], ok = item.answer === a[j];
      return '<section><h4>'+(j+1)+'. <a href="../glossary.html#'+glossary[q.term]+'">'+escape(q.term)+'</a> · '+(ok?'Correct':'Revisit')+'</h4><p>'+escape(item.prompt)+'</p>'+
        (ok?'':'<p><b>Your choice</b> '+escape(item.options[a[j]])+'</p>')+
        '<p><b>Best answer</b> '+escape(item.options[item.answer])+'</p><p>'+escape(item.why)+'</p></section>';
    }).join('')+'</details>';
  }
  function example(m) {
    return '<details class="gl-example"><summary>See a worked example from '+escape(m.work)+'</summary>'+
      '<p><strong>'+escape(m.term)+'</strong> — '+escape(m.definition)+'</p><blockquote>“'+escape(m.quote)+'”</blockquote>'+
      '<p><a href="../'+escape(m.href)+'">'+escape(m.author)+', <em>'+escape(m.work)+'</em>, '+escape(m.location)+'</a></p>'+
      '<p>'+escape(m.explanation)+'</p><p><strong>Possible paper topic</strong> '+escape(m.topic)+'</p></details>';
  }
  const fields = {
    term:'Term, image or motif', guess:'Before reading, what do you think it means? What would you look for?',
    mode:'Entry type', definition:'Define the term in your own words or describe the recurring detail.',
    author:'Author or translator', work:'Assigned text', where:'Course lines, page or passage',
    quote:'Quote the passage exactly.', reading:'Which word or detail changes how you read the passage? Explain what it reveals and how your first impression changed.',
    etymology:'Word history and source, if useful', issue:'Name one specific situation today. Who is affected, and how?',
    claim:'Write a claim someone could dispute. How does the language in the passage help us understand that situation?',
    peer:'Peer check, if available. Ask a reader to verify the quotation and location, then offer a different reading.',
    verifier:'Verified by (initials, optional)', response:'What will you revise or defend after the check?'
  };
  function notes(i,p) {
    const ch=chapters[i], n=record.notes[i+1] ??= {};
    const opts = a => a.map(x => '<option value="'+escape(x)+'"></option>').join('');
    function field(k, list) {
      const input = ['term','author','work','where','verifier'].includes(k);
      const attrs = ' id="gl-d-'+k+'" data-note="'+k+'"';
      const ctl = k === 'mode' ? '<select'+attrs+'>'+['Definition','Identification'].map(x => '<option'+(n[k]===x?' selected':'')+'>'+x+'</option>').join('')+'</select>' :
        input ? '<input'+attrs+' type="text" maxlength="320" value="'+escape(n[k])+'"'+(list?' list="gl-list-'+k+'"':'')+'>'+(list?'<datalist id="gl-list-'+k+'">'+opts(list)+'</datalist>':'') :
        '<textarea'+attrs+' rows="3" maxlength="6000">'+escape(n[k])+'</textarea>';
      return '<div class="gl-field"><label for="gl-d-'+k+'">'+fields[k]+'</label>'+ctl+'</div>';
    }
    const shared = field('term',Object.keys(glossary))+'<p class="gl-fine"><a target="_blank" rel="noopener" href="../glossary.html">Consult the glossary ↗</a></p>';
    const entryFields = p==='before' ? shared + field('guess') :
      (n.guess?'<blockquote><b>Before reading</b><br>'+escape(n.guess)+'</blockquote>':'')+
      '<p>Choose a word to define or identify a recurring image, object or idea. You may use any assigned reading. Keep the same work for the essay and anthology.</p>'+
      example(ch.model)+field('mode')+shared+field('definition')+field('work',works.map(w=>w.title))+
      '<p id="gl-source" class="gl-fine"></p>'+field('author')+field('where')+field('quote')+field('reading')+field('etymology')+
      '<h4>From observation to an argument</h4>'+field('issue')+field('claim')+
      '<p>Find two scholarly or critical sources that could test your claim. Use the <a href="bibliography.html">MLA bibliography</a> as a starting point. Check the <a href="final-literary-analysis-essay.html">essay requirements</a> before drafting.</p>'+
      '<h4>Verify the evidence</h4>'+field('peer')+field('verifier')+field('response');
    return '<section class="gl-notes"><p class="gl-overline">Literary analysis · GEA</p><h3>'+(p==='before'?'Start your glossary entry':'Turn your entry into a claim')+'</h3>'+
      (p==='before'?'<p>Pick one term that caught your attention. Make a prediction now. You’ll see it again after you read.</p>':'')+
      entryFields+'<div class="gl-row"><button type="button" id="gl-entry">Download entry</button><span id="gl-saved" role="status">Your notes stay on this device.</span></div></section>';
  }
  function connectNotes(i) {
    const n = record.notes[i+1];
    if ($('d-mode') && !n.mode) n.mode=$('d-mode').value;
    function source() {
      if (!$('source')) return;
      const w = works.find(v => v.title === n.work);
      $('source').innerHTML = w ? '<a target="_blank" rel="noopener" href="../'+escape(w.href)+'">Check the passage in '+escape(w.title)+' ↗</a>' : '';
    }
    source();
    stage.querySelectorAll('[data-note]').forEach(el => el.addEventListener('input',()=>{
      n[el.dataset.note]=el.value;
      save();
      $('saved').textContent = temporary ? 'Download to keep these notes.' : 'Saved on this device.';
      if (el.dataset.note === 'work') source();
    }));
    $('entry').onclick = () => download('glossary-chapter-'+roman[i]+'.txt',
      ['Glossary entry · Chapter '+roman[i],...fieldNames.filter(k=>n[k]?.trim()).map(k=>fields[k]+'\n'+n[k])].join('\n\n'),'text/plain;charset=utf-8');
  }


  function activity(i,p) {
    const k=idFor(i,p), ch=chapters[i], label='Chapter '+roman[i]+' - '+labels[p];
    const score=record.scores[k], done=score!=null;
    const answers=record.answers[k] ??= Array(5).fill(null);
    const back = p==='after' ? '<a href="#'+idFor(i,'before')+'">Before reading</a>' : '<a href="../'+ch.intro+'">Start chapter '+roman[i]+' →</a>';
    document.title = label+' | Glossary assignment';
    stage.innerHTML = '<p class="gl-overline">Glossary assignment · Chapter '+roman[i]+'</p>'+heading(ch.title+' · '+labels[p]+' reading')+
      (done ? '<div class="gl-result"><div><h3>First score &nbsp;'+score+' / 5</h3><p>Review the clues, then work on your entry below.</p></div>'+chart(i)+'</div>' :
        '<p class="gl-lede">'+(p==='before'?'Try the questions before looking up the terms. You can work from the passages here.':'Apply the same skills to new passages, then return to your entry below.')+'</p>')+
      '<div id="gl-quiz"></div><div id="gl-report"></div>'+notes(i,p)+
      '<nav class="gl-row gl-next" aria-label="Continue reading">'+back+'<a href="#chapters">Compare chapters</a></nav>';
    connectNotes(i);
    const quiz=$('quiz');
    function run(a,j,practice=false,focus=true) {
      const item=ch.questions[j][p];
      quiz.innerHTML='<form class="gl-question"><div class="gl-meter"><span>'+(practice?'Practice · ':'')+'Question '+(j+1)+' of 5</span>'+
        '<progress value="'+(j+1)+'" max="5" aria-label="Question number"></progress></div>'+
        '<fieldset><legend tabindex="-1">'+escape(item.prompt)+'</legend>'+
        item.options.map((s,n)=>'<label class="gl-choice"><input type="radio" required name="choice" value="'+n+'" '+(n===a[j]?'checked':'')+'><span>'+escape(s)+'</span></label>').join('')+'</fieldset>'+
        '<div class="gl-row">'+(j?'<button type="button" id="gl-prev">Back</button>':'')+
        '<button class="gl-primary">'+(j===4?(practice?'Check practice':'See my score'):'Next question →')+'</button>'+
        (practice?'<button id="gl-cancel" class="gl-link" type="button">End practice</button>':'')+'</div></form>';
      if(focus) goTo(quiz.querySelector('legend'));
      quiz.querySelector('form').onchange = e => {
        a[j]=Number(e.target.value);
        if(!practice) save();
      };
      if (j) $('prev').onclick=()=>run(a,j-1,practice);
      if (practice) $('cancel').onclick=()=>activity(i,p);
      quiz.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        a[j] = Number(e.target.elements.choice.value);
        if(!practice) save();
        if(j<4) return run(a,j+1,practice);
        if(a.includes(null)) return run(a,a.indexOf(null),practice);
        const total=tally(ch,p,a);
        if(practice) {
          quiz.innerHTML='<h3 tabindex="-1">Practice score &nbsp;'+total+' / 5</h3><p>Your first score is unchanged.</p>'+review(ch,p,a)+'<button id="gl-finish">Back to first score</button>';
          $('finish').onclick=()=>{activity(i,p);goTo($('heading'));};
          goTo(quiz.querySelector('h3'));
        } else {
          record.scores[k]=total;
          save();
          activity(i,p);
          goTo($('heading'));
        }
      };
    }
    if(!done) {
      run(answers,Math.max(0,answers.indexOf(null)),false,false);
      return;
    }
    quiz.innerHTML=review(ch,p,answers)+'<button id="gl-practise" type="button" class="gl-link">Practice again without changing this score</button>';
    $('practise').onclick=()=>run(Array(5).fill(null),0,true);
    $('report').innerHTML='<section class="gl-send"><h3>Record this score</h3>'+
      '<p>Opening Google Forms shares your reading code <b>'+record.code+'</b>, <b>'+label+'</b> and <b>'+score+' / 5</b> with Google. Your answers and draft stay here. If your class is using the form, check the fields and choose <b>Submit</b> once in the form to send your score to your instructor.</p>'+
      '<button id="gl-open" type="button" class="gl-primary">Open Google Form here</button><div id="gl-embed"></div></section>';
    $('open').onclick = () => {
      const url=new URL(linkBase);
      url.search=new URLSearchParams({usp:'pp_url','entry.1960702370':record.code,'entry.676877194':label,'entry.878170287':String(score)});
      $('embed').innerHTML='<p><a target="_blank" rel="noreferrer noopener" href="'+escape(url.href)+'">Open in a separate tab ↗</a></p>'+
        '<p class="gl-fine">Look for Google’s confirmation. If the form is unavailable, keep your score here and return later.</p>';
      url.searchParams.set('embedded','true');
      const frame=document.createElement('iframe');
      frame.title=label+' glossary score · Google Forms';
      frame.referrerPolicy='no-referrer';
      frame.src=url.href;
      $('embed').appendChild(frame);
      $('open').hidden=true;
      $('embed').querySelector('a').focus();
    };
  }
  function render(move=true) {
    const value=location.hash.slice(1);
    const selected=keys.includes(value)?'#'+value:'#chapters';
    document.querySelectorAll('.sidebar nav a[href^="#"]').forEach(link=>{
      const active=link.getAttribute('href')===selected;
      link.classList.toggle('active-link',active);
      if(active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    if(keys.includes(value)) activity(Number(value[0])-1,value.slice(2));
    else overview();
    if(move) goTo($('heading'));
    save();
  }
  $('backup').onclick=()=>download('glossary-work.json',JSON.stringify(record,null,2),'application/json');
  $('restore').onclick=()=>$('file').click();
  $('file').onchange=async e=>{
    const f=e.target.files[0];
    if(!f) return;
    e.target.value='';
    try {
      if(f.size>1500000) throw Error('size');
      const r=JSON.parse(await f.text());
      if(!valid(r)) throw Error('format');
      if(!confirm('Replace your scores and drafts on this device with the file? Download your current work first if you need it.'))return;
      record=r;render(false);
      $('msg').textContent='Work restored. Open All chapters to compare scores.';
    } catch { $('msg').textContent='Choose a valid glossary work file. Your current work is unchanged.'; }
  };
  $('code-form').onsubmit=e=>{
    e.preventDefault();
    const value=$('new-code').value.trim().toUpperCase();
    if(!/^[A-Z0-9]{8}$/.test(value)) return;
    if(!confirm('Use this reading code for future submissions? Your local work will stay here. Earlier submissions will keep their original code.'))return;
    record.code=value;
    $('new-code').value='';
    render(false);
    $('msg').textContent='Reading code updated.';
  };
  $('clear').onclick=()=>{
    if(!confirm('Clear all six activities and drafts on this device? Download a copy first. Submitted Google Forms will stay with your instructor.'))return;
    record=newRecord();
    temporary=false;
    $('new-code').value='';
    $('msg').textContent='Local work cleared.';
    render(false);
  };
  window.addEventListener('hashchange',()=>{ if (location.hash !== '#main-content') render(); });
  window.addEventListener('storage',e=>{
    if(e.key!==key || !e.newValue) return;
    try {
      const latest=JSON.parse(e.newValue);
      if(!valid(latest))return;
      if(stage.contains(document.activeElement)&&document.activeElement.matches('textarea,input,select')) {
        temporary=true;
        $('storage').textContent='Your work changed in another tab. Download a copy of these edits and reload before continuing.';
        return;
      }
      record=latest;render(false);
    } catch {}
  });
  render(false);
})();
