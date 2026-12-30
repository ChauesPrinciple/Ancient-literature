document.addEventListener('DOMContentLoaded', function () {
    // Embedded Glossary Data (Extracted from glossary.html)
    // This approach avoids CORS issues with local file:// access
    const glossaryData = {
        "Abject": "Abject is defined as being \"brought low, miserable; craven, degraded, despicable, self-abasing.\" Abjection is a \"state of misery or degradation.\" However, these definitions are somewhat ambiguous and intangible. Thus, it is useful to consider how abjection is expressed. Religious abhorrence, incest, women's bodies, human sacrifice, bodily waste, and death are examples of the abject because they are part of us but also something we wish to push away.",
        "Allegory": "A literary mode that attempts to convert abstract concepts, values, beliefs, or historical events into characters or other tangible elements in a narrative. Examples include Gulliver’s Travels, Allegory of the Cave, and Paradise Lost.",
        "Alliteration": "According to Baldick, “The repetition of the same sounds—usually initial consonants of words or of stressed syllables—in any sequence of neighboring words” (Baldick 6). Alliteration is typically used to convey a specific tone or message.",
        "Allusion": "When a text references, incorporates, or responds to an earlier piece (including literature, art, music, film, events, etc.). T.S. Eliot’s The Waste Land (1922) offers an extensive example of allusion in literature. According to Baldick, “The technique of allusion is an economical means of calling upon the history or the literary tradition that author and reader are assumed to share” (7).",
        "Anathema": "The first definition of anathema in the dictionary is a detested person or thing. Another definition of anathema is a formal ecclesiastical curse of excommunication or a formal denunciation of a doctrine. Anathema is also the person or thing so cursed.",
        "Antagonist": "A character in a text whom the protagonist opposes. The antagonist is often (though not always) the villain of a story. This does not always mean that the antagonist is “bad” or “evil”, however.",
        "Apostrophe": "This figure of speech refers to an address to “a dead or absent person, or an abstraction or inanimate object” and is “usually employed for emotional emphasis, can become ridiculous [or humorous] when misapplied” (Baldick 17).",
        "Archetype": "“a resonant figure of mythic importance, whether a personality, place, or situation, found in diverse cultures and different historical periods” (Mikics 24). Archetypes differ from allegories because they tend to reference broader or commonplace (often termed “stock”) character types, plot points, and literary conventions. Paying attention to archetypes can help readers identify what an author may posit as “universal truths” about life, society, human interaction, etc. based on what other authors or participants in a culture may have said about them.",
        "Aristeia": "‘aristeia’ comes from the Greek adjective, ‘aristos,’ meaning ‘best.’ Similarly, ‘aristeuo’ means ‘to be the best.’ Following this etymology, ‘aristeia’ would mean ‘the moment of being the best,’ or ‘moment of glory.’",
        "Canto": "A major division of an epic or other long narrative poem. An Italian term, derived from the Latin cantus (“song”), it probably originally indicated a portion of a poem that could be sung or chanted by a minstrel at one sitting.",
        "Catharsis": "meaning “cleansing” in Greek, refers to a literary theory first developed by the philosopher Aristotle, who believed that cleansing our emotions was the purpose of a good story, especially a tragedy. Catharsis applies to any form of art or media that makes us feel strong negative emotions, but that we are nonetheless drawn to – we may seek out art that creates these emotions because the experience purges the emotions from our system. We can feel something intense, then walk out of the theater feeling better afterwards. Catharsis is roughly synonymous with the idea of “blowing off steam.”",
        "Chevalier": "A knight. The French word recalls the knight’s role as a warrior on horseback.",
        "Chivalric": "or the chivalric code, is a code of conduct associated with the medieval institution of knighthood. Chivalry arose from an idealized German custom. It developed first in the north of France among horse soldiers who served in Charlemagne’s heavy cavalry. It was originally conceived of as an aristocratic warrior code (the term derives from the French term chevalerie, meaning horse soldiery) involving gallantry, individual training, and service to others.",
        "Climax": "the highest point of tension or drama in a narrative’s plot. Often, climax is also when the main problem of the story is faced and solved by the main character or protagonist.",
        "Comitatus": "a relationship that benefited both noblemen and freemen. According to the comitatus relationship, noblemen provided the freemen with land in exchange for protection and loyalty. For freemen, it was an opportunity to rise in social status while the nobility gained protection and loyalty. Eventually, the freemen became known as thanes. The thane must agree to defend the king or nobleman to his death if necessary. In return, the nobility shared their wealth and provided weapons. Perhaps more important is the mutual respect, friendship, and honor that the nobility and thanes shared.",
        "Courtly Love": "a medieval European literary conception of love that emphasized nobility and chivalry. Medieval literature is filled with examples of knights setting out on adventures and performing various services for ladies because of their “courtly love.” This kind of love is originally a literary fiction created for the entertainment of the nobility, but as time passed, these ideas about love changed and attracted a larger audience.",
        "Cultural Area": "in anthropology, geography, and other social sciences, a contiguous geographic area within which most societies share many traits in common. Delineated at the turn of the 20th century, it remains one of the most widely used frameworks for the description and analysis of cultures.",
        "Denouement": "The “falling action” of a narrative, when the climax and central conflicts are resolved, and a resolution is found. In a play, this is typically the last act and, in a novel, it might include the final chapters.",
        "Deus Ex Machina": "According to Taaffe, “Literally, in Latin, the ‘god from the machine’; a deity in Greek and Roman drama who was brought in by stage machinery to intervene in the action; hence, any character, event, or device suddenly introduced to resolve the conflict” (43).",
        "Dharma": "is the underlying nature of reality, the cosmic law that powers all things through right action. Dharma describes this immutable force, as well as the duty expected from everyone to contribute to the order of reality through that individual’s right action.",
        "Diction": "Word choice, or the specific language an author, narrator, or speaker uses to describe events and interact with other characters.",
        "Didactic": "Didacticism is a philosophy that emphasizes instructional and informative qualities in literature and other types of art. The term has its origin in the Ancient Greek word διδακτικός, \"related to education and teaching\", and signified learning in a fascinating and intriguing manner.",
        "Epithet": "According to Taaffe, “An adjective, noun, or phrase expressing some characteristic quality of a thing or person or a descriptive name applied to a person, as Richard the Lion-Hearted” (Taaffe 58). An epithet usually indicates some notable quality about the individual whom it addresses, but it can also be used ironically to emphasize qualities that individual might lack.",
        "Exposition": "Usually located at the beginning of a text, this is a detailed discussion introducing characters, setting, background information, etc. readers might need to know to understand the text that follows. This section is particularly rich for analysis because it contains a lot of important information in a relatively small space.",
        "Feudalism": "A comprehensive hierarchical system of social, political, and economic relationships in the Middle Ages. It was a top-down power system claiming God as authority, where land was exchanged for loyalty and military service.",
        "Figure Fulfillment": "When one figure, image, or event acts as a stand-in for, or a promise of, a later figure, image, or event, which will fulfill the promise of the former.",
        "Foreshadowing": "gives the audience hints or signs about the future. It suggests what is to come through imagery, language, and/or symbolism. It does not directly give away the outcome, but rather, suggests it.",
        "Frame Narrative": "a story that an author encloses around the central narrative to provide background information and context. This is typically referred to as a “story within a story” or a “tale within a tale.” Frame stories are usually located in a distinct place and time from the narratives they surround. Examples of stories with frame narratives include Canterbury Tales, Frankenstein, and Paradise Lost.",
        "Hauberk": "A coat of armor made of interlocking metal rings, worn to protect the torso and often the arms and thighs.",
        "Hero": "A person, typically a man, who is admired or idealized for courage, outstanding achievements, or noble qualities.",
        "Heroic System": "a theory of human behavior based on the premise that the fear of death is the motivating principle of human behavior. Becker's \"ideal-real\" social science combined psychology with a mythico-religious perspective to provide a model that would ensure the fullest liberation of man.",
        "Hubris": "the sort of pride that is so inflated that it blinds, even destroys a character, even an entire people. Many characters in classical literature and Shakespeare's plays are so prideful that it destroys them; so is Satan in Milton's Paradise Lost.",
        "Hyperbole": "exaggerated language, description, or speech that is not meant to be taken literally but is used for emphasis. For instance, “I’ve been waiting here for ages” or “This bag weighs a ton.”",
        "Imagery": "is language used by poets, novelists, and other writers to create images in the mind of the reader. Imagery includes figurative and metaphorical language to improve the reader’s experience through their senses.",
        "In medias res": "Beginning in “the middle of things,” or when an author begins a text during action. This often functions to both incorporate the reader directly into the narrative and secure his or her interest in the narrative that follows.",
        "Intertextuality": "is not a literary or rhetorical device, but rather a fact about literary texts – the fact that they are all intimately interconnected. This applies to all texts: novels, works of philosophy, newspaper articles, films, songs, paintings, etc. To understand intertextuality, it’s crucial to understand this broad definition of the word “text.” Every text is affected by all the texts that came before it, since those texts influenced the author’s thinking and aesthetic choices. Remember: every text (again in the broadest sense) is intertextual.",
        "Irony": "\"A. . . perception of inconsistency, [usually but not always humorous], in which an apparently straightforward statement or event is undermined by its context so as to give it a very different significance. . . [V]erbal irony. . . involves a discrepancy between what is said and what is really meant. . . .[S]tructural irony. . . involves the use of a naive or deluded hero or unreliable narrator whose view of the world differs widely from the true circumstances recognized by the author and readers. . . . [In] dramatic irony. . . the audience knows more about a character's situation than a character does foreseeing an outcome contrary to a character's expectations, and thus ascribing a sharply different sense to the character's own statements\".",
        "Juxtaposition": "is the placement of two or more things side by side, often to bring out their differences. Imagine a man walking a well-groomed dog on a pink leash on one hand and a rough Rottweiler on a spiked collar on the other hand. The juxtaposition could be shocking, humorous, or just plain strange. Regardless, this literary term calls attention to two distinctly different things by placing them right beside one another or juxtaposing them.",
        "Karma": "(in Hinduism and Buddhism) the sum of a person's actions in this and previous states of existence, viewed as deciding their fate in future existences.",
        "Kenning": "is a figure of speech in which two words are combined to form a poetic expression that refers to a person or a thing.",
        "Largesse": "Generosity in giving gifts, or the gifts themselves. A ruler might show largesse by rewarding a loyal follower.",
        "MacGuffin": "an object or device in a movie or a book that serves merely as a trigger for the plot.",
        "Metafiction": "fiction in which the author self-consciously alludes to the artificiality or literariness of a work by parodying or departing from novelistic conventions (especially naturalism) and traditional narrative techniques.",
        "Metaphor": "a figure of speech that refers to one thing by another in order to identify similarities between the two (and therefore define each in relation to one another).",
        "Metonymy": "a figure of speech that substitutes a quality, idea, or object associated with a certain thing for the thing itself. For instance, referring to a woman as “a skirt” or the sea as “the deep” is an example of metonymy. Using metonymy can not only evoke a specific tone (determined by the attribute being emphasized or the thing to which it refers), but also comment on the importance of the specific element that is doing the substituting.",
        "Monotheistic": "defined by the Encyclopedia Britannica as belief in the existence of one God or in the oneness of God. The Oxford Dictionary of the Christian Church gives a more restricted definition: \"belief in one personal and transcendent God\", as opposed to polytheism and pantheism. A distinction may be made between exclusive monotheism, and both inclusive monotheism and pluriform monotheism which, while recognizing many distinct gods, postulate some underlying unity.",
        "Motif": "is a symbolic image or idea that appears frequently in a story. Motifs can be symbols, sounds, actions, ideas, or words. Motifs strengthen a story by adding images and ideas to the theme present throughout the narrative.",
        "Narrator": "the person telling the story, and it determines the point of view that the audience will experience. Every work of fiction has one! The narrator can take many forms: it may be a character inside the story (like the protagonist) telling it from his own point of view. It may be a completely neutral observer or witness sharing what he sees and experiences. It may be outside the story but has access to a character’s or characters’ thoughts and feelings. Or it may be an all-knowing presence who knows everything about the whole story, its setting, its characters, and even all its history.",
        "Orientalism": "the representation of Asia, especially the Middle East, in a stereotyped way that is regarded as embodying a colonialist attitude.",
        "Parody": "a narrative work or writing style that mocks or mimics another genre or work. Typically, parodies exaggerate and emphasize elements from the original work to ridicule, comment on, or criticize their message.",
        "Personification": "The artistic representation of a concept, quality, or idea in the form of a person. Personification can also refer to “a person who is considered a representative type of a particular quality or concept” (Taaffe 120). Many classical deities are good examples of personifications. For instance, the Greek god Ares is a personification of war.",
        "Point of View": "what the character or narrator telling the story can see (his or her perspective). The author chooses “who” is to tell the story by determining the point of view. Depending on who the narrator is, he/she will be standing at one point and seeing the action. This viewpoint will give the narrator a partial or whole view of events as they happen.",
        "Polytheistic": "the worship of or belief in multiple deities usually assembled into a pantheon of gods and goddesses, along with their own religions and rituals. It is a type of theism. Within theism, it contrasts with monotheism, the belief in a singular God. Polytheists do not always worship all the gods equally, but can be henotheists, specializing in the worship of one particular deity. Other polytheists can be kathenotheists, worshiping different deities at different times.",
        "Post-Traumatic Stress Disorder": "a condition of persistent mental and emotional stress occurring because of injury or severe psychological shock, typically involving disturbance of sleep and constant vivid recall of the experience, with dulled responses to others and to the outside world.",
        "Propaganda": "a form of communication aimed towards influencing the attitude of a population toward some cause or position. Propaganda is information that is not impartial and used primarily to influence an audience and further an agenda, often by presenting facts selectively to encourage a particular synthesis or using loaded messages to produce an emotional rather than rational response to the information presented. Propaganda can be used as a form of ideological or commercial warfare.",
        "Protagonist": "The primary character in a text, often positioned as “good” or the character with whom readers are expected to identify. Protagonists usually oppose an antagonist.",
        "Redress": "to put right, esp. by compensation; make reparation for. Another definition of redress is to correct or adjust. Redress is also to make compensation for a wrong.",
        "Satire": "The formal definition of satire is “the use of humor, irony, exaggeration, or ridicule to expose and criticize people’s stupidity or vices.” It’s an extremely broad category. The “or” in the definition is key – most satires are humorous, ironic, and exaggerated, but they only have to be one of these things to count as satire.",
        "Semiotics": "the study of signs and symbols, what they mean, and how they are used.",
        "Simile": "a figure of speech that compares two people, objects, elements, or concepts using \"like\" or \"as\".",
        "Soliloquy": "is a kind of monologue, or an extended speech by one character. In a soliloquy, though, the speech is not given to another character, and there is no one around to hear it. Instead of another character, the soliloquy is delivered to a surrogate, to the audience, or to no one in particular.",
        "Subtext": "According to Baldick, “Any meaning or set of meanings which is implied rather than explicitly stated in a literary work, especially in a play” (Baldick 249). For example, while not explicitly part of the plot, a novel may deal heavily with religious ideas and themes from both Christianity and Buddhism. They are a subtext that runs beneath the plot and influences it.",
        "Symbolic": "of or relating to a symbol or symbols. Another definition of symbolic is serving as a symbol. Symbolic is also characterized by the use of symbols or symbolism.",
        "Syncretic": "of or relating to the tendency to combine or attempt to combine the characteristic teachings, beliefs, or practices of differing systems of religion or philosophy. Another definition of syncretic is of or relating to the historical tendency of languages to reduce their use of inflection, as in the development of Old English with all its case endings into Modern English.",
        "Syndesis": "the state of being bound, linked, or connected.",
        "Themis": "(Greek: “Order”) in Greek religion, personification of justice, goddess of wisdom and good counsel, and the interpreter of the gods' will.",
        "Vassal": "A person bound to a lord by a pledge of loyalty and service. In heroic verse the word can also praise a warrior’s courage.",
        "Verisimilitude": "means ‘the quality of resembling reality.’ A work of art, or any part of a work of art, has verisimilitude if it seems realistic. The word verisimilitude is derived from the Latin words verum and similis meaning “truth” and “similar.”",
        "Wergild": "In ancient Germanic law, the amount of compensation paid by a person committing an offense to the injured party or, in case of death, to his family.",
        "Zero Sum": "relating to or denoting a situation in which whatever is gained by one side is lost by the other. \"Altruism is not a zero-sum game.\"",
        // Preserve the original annotation targets and selectable text of the literary readings.
        ...(document.body.classList.contains('reading-leaf') ? {} : {
            "Agon": "A contest. In Greek drama, an agon often takes the form of a formal debate in which opposing speakers present rival accounts of the same events.",
            "Alliterative Verse": "Verse whose structure depends on the recurrence of initial sounds in stressed syllables. In Old English poetry, alliteration binds the two halves of the line across a pause.",
            "Anagnorisis": "A recognition that changes a character’s understanding of an identity, a relationship or an action. In Aristotle’s account of tragedy it can coincide with a reversal of fortune.",
            "Analepsis": "A return in the telling to an event earlier than the point the narrative has reached. A flashback is one form of analepsis.",
            "Anaphora": "Repetition of a word or group of words at the beginning of successive clauses, sentences or lines.",
            "Antihero": "A central character who lacks qualities conventionally expected of a hero, such as courage, dignity or a commitment to public service.",
            "Antithesis": "The placing of opposed ideas in corresponding grammatical structures so that the balance of the phrasing emphasizes the contrast.",
            "Aside": "A speech that the audience hears but that one or more characters present onstage are understood to miss. An aside may be addressed to another character.",
            "Assonance": "The recurrence of the same or similar vowel sounds in nearby stressed syllables, often with different consonants.",
            "Asyndeton": "The omission of conjunctions where a reader would ordinarily expect them in a series of words, phrases or clauses.",
            "Binary Opposition": "A pair of contrasting terms through which a text or culture organizes meaning. One term may carry more authority or value than the other.",
            "Blank Verse": "Unrhymed iambic pentameter. The absence of end rhyme allows a sentence to run through several lines while the underlying meter continues.",
            "Caesura": "An audible pause within a line of verse. In some traditions it regularly divides the line into two parts. Punctuation may mark the pause.",
            "Catalogue": "An extended, ordered enumeration of people, places, objects or events. An epic catalogue can gather many separate histories into a single account.",
            "Chanson de Geste": "A medieval French epic poem about heroic deeds, often those of Charlemagne and his warriors. Its lines are grouped in units called laisses.",
            "Characterization": "The means by which a work gives a character distinctive qualities, through direct description or through speech, thought, conduct and the responses of others.",
            "Chiasmus": "A reversal of the order of corresponding words, ideas or grammatical structures in successive phrases, producing the pattern ABBA.",
            "Chorus": "In Greek drama, a group of performers who sing and dance, address the characters and comment on events. The chorus has a particular place and interest in the action.",
            "Conceit": "An elaborate comparison that develops a surprising likeness between apparently remote things, often by pursuing several implications of that likeness.",
            "Connotation": "The associations a word carries through its history, cultural use or immediate context in addition to what it denotes.",
            "Consonance": "The recurrence of consonant sounds in nearby words, often in the middle or at the end of syllables whose vowels differ.",
            "Cosmogony": "a tale that explains the origin of the world (or even universe) or explains how certain things came to be",
            "Couplet": "Two consecutive lines of verse that form a unit, often joined by rhyme and a common meter.",
            "Dactylic Hexameter": "The six-foot quantitative meter of Greek and Latin epic. A dactyl consists of one long syllable followed by two short ones. Two long syllables can replace it in the first five feet, and the final foot has two syllables.",
            "Denotation": "The person, object, action or concept to which a word or expression refers.",
            "Dialogism": "In Mikhail Bakhtin’s account of language, the way an utterance responds to earlier voices and anticipates replies. A single speaker’s words can carry several competing social perspectives.",
            "Diegesis": "The world of events, people and places represented in a narrative. In classical discussions of representation, the term can also mean telling a story in the narrator’s own voice.",
            "Dramatic Irony": "A difference between what the audience knows and what a character understands that gives a speech or action a second significance for the audience.",
            "Dramatic Monologue": "A poem in which an imagined speaker addresses a usually silent listener on a particular occasion, revealing aspects of the speaker’s character through the act of speaking.",
            "Ekphrasis": "A verbal representation of a work of visual art, real or imagined. In ancient rhetoric the term had the wider sense of a description vivid enough to bring its subject before the listener’s eyes.",
            "Elegy": "A poem of mourning or meditation on loss. In ancient Greek and Latin verse the term also designates poems written in elegiac couplets, whatever their subject.",
            "Embedded Narrative": "A story told within another narrative. The teller of the inner story may be a character in the surrounding one.",
            "Enjambment": "The continuation of a phrase or clause across a verse line ending without a corresponding syntactic pause.",
            "Epic": "A long narrative poem in an elevated style recounting deeds of consequence for a people or community, often against a background of war, travel or divine intervention.",
            "Epic Simile": "An extended comparison in which the poet develops a second scene in detail before returning to the main action. Also called a Homeric simile.",
            "Epiphany": "A sudden perception of the significance of a person, object or experience. The term originally referred to the manifestation of a deity.",
            "Epistolary Form": "A form of writing organized as a letter or a series of letters. The identity of the addressee helps determine what each writer reveals, assumes or conceals.",
            "Euphemism": "A mild or indirect expression substituted for one regarded as painful, offensive or taboo.",
            "Exemplum": "A brief illustrative story offered as evidence for a moral or practical claim, especially in a sermon or a work of instruction.",
            "Fable": "A short narrative, often featuring animals that speak and act like human beings, whose action conveys a practical or moral lesson.",
            "Fabliau": "A short comic tale in verse, associated especially with medieval France, in which trickery, sex, money and bodily appetites often overturn accepted social distinctions.",
            "Fabula": "In Russian Formalism, the sequence of events in their reconstructed chronological and causal order, distinguished from the order and manner of their presentation.",
            "Focalization": "The selection or restriction of narrative information according to what a particular observer can perceive or know. The observer and the narrator may be different figures.",
            "Foil": "A character whose contrasting qualities or choices bring a feature of another character into sharper relief.",
            "Genre": "A recognized kind of literary work whose conventions of form, subject or presentation shape the expectations of its audience.",
            "Hamartia": "In Aristotle’s account of tragedy, an error that contributes to a character’s fall. An error of judgment or ignorance of a crucial fact can have this effect without a permanent defect of character.",
            "Heroic Couplet": "A pair of rhymed lines in iambic pentameter. A closed heroic couplet completes its grammatical and rhetorical unit at the second line.",
            "Heteroglossia": "Mikhail Bakhtin’s term for the coexistence and interaction of different social languages within a language or literary work, including those of professions, generations and classes.",
            "Iambic Pentameter": "A meter of five iambic feet per line. In English the basic foot consists of an unstressed syllable followed by a stressed one, with variations possible within the line.",
            "Invocation": "An appeal for assistance or inspiration, often addressed by an epic poet to a Muse or deity at the beginning of a poem.",
            "Katabasis": "A descent, especially a living person’s journey into the world of the dead. The traveler may seek knowledge, recover someone or encounter the consequences of earthly actions.",
            "Laisse": "A group of verse lines of variable number in a chanson de geste. The lines of a laisse share a final vowel sound or, in later examples, a rhyme.",
            "Litotes": "An understatement that affirms something by denying its opposite. The restraint of the expression can intensify its force.",
            "Malapropism": "The comic substitution of a word for another that sounds similar but has a different meaning.",
            "Medieval Romance": "A narrative in verse or prose centered on adventure, often involving a quest, marvels or trials of a knight’s loyalty, courage and conduct in love.",
            "Meter": "The underlying pattern by which a poem organizes the movement of its lines. Depending on the tradition, it may regulate stresses, syllable counts or syllable lengths.",
            "Mimesis": "The representation of action or experience in art. In Aristotle’s account, a poet can represent what could happen according to probability or necessity.",
            "Mock Epic": "A work that applies the elevated language and conventions of epic to a comparatively slight subject for comic or satirical effect.",
            "Narratee": "The person or audience to whom a narrator addresses the story. This addressee may be named, implied or present as a character within the fiction.",
            "Onomatopoeia": "The use of words whose sound imitates or suggests the sound of what they describe.",
            "Oral Formula": "A group of words regularly used to express a recurring idea in a particular metrical position, available to a poet composing in performance.",
            "Oral Tradition": "Verbal art composed, performed or transmitted by word of mouth. A work can circulate in oral performance and in written versions at the same time.",
            "Oxymoron": "A compact expression that brings apparently contradictory terms into a single phrase.",
            "Paradox": "A statement or situation that appears self-contradictory yet may disclose a coherent meaning when its assumptions are examined.",
            "Parallelism": "The recurrence of a grammatical or rhetorical structure in successive units. A second unit may restate, extend or oppose the first.",
            "Paratext": "Material that frames a work and guides its reception, including titles, prefaces, dedications, notes and publishers’ descriptions.",
            "Peripeteia": "In Aristotle’s account of plot, a reversal in which an action produces the opposite of its expected result through the logic of the events themselves.",
            "Persona": "The identity or role assumed by a speaker or writer in a particular work. Its attitudes may differ from those of the historical author.",
            "Polyphony": "In Mikhail Bakhtin’s account of the novel, the interaction of independent voices whose positions retain their own authority even when they conflict with the author’s views.",
            "Polysyndeton": "The deliberate repetition of conjunctions between successive words, phrases or clauses where some could ordinarily be omitted.",
            "Prolepsis": "A departure from the current point in a narrative to recount an event that occurs later in the story. A prediction or hint can foreshadow an event without narrating it in advance.",
            "Prologue": "An opening section that precedes the main action or narrative. It may establish a speaker, introduce circumstances or explain the occasion for a story.",
            "Refrain": "A word, phrase, line or group of lines repeated at intervals in a poem or song, often at the ends of stanzas.",
            "Register": "A variety of language associated with a particular situation, audience or activity, marked by choices of vocabulary, grammar and level of formality.",
            "Revenge Tragedy": "A dramatic form in which the obligation to avenge a serious wrong, often a murder, drives the action and brings the avenger’s methods into question.",
            "Rhyme Scheme": "The pattern of end rhymes in a poem or stanza, conventionally recorded by assigning the same letter to lines that rhyme.",
            "Scansion": "The analysis of a line of verse by marking its stresses, syllable lengths, feet or other metrical divisions according to the verse tradition.",
            "Signified": "In Ferdinand de Saussure’s account of the linguistic sign, the concept associated with a sound pattern. The concept is distinct from any particular object to which the word refers.",
            "Signifier": "In Ferdinand de Saussure’s account of the linguistic sign, the mental impression of a sound pattern that a language associates with a concept.",
            "Situational Irony": "A meaningful discrepancy between the outcome of an event and the outcome that the circumstances give good reason to expect.",
            "Sjuzhet": "In Russian Formalism, the arrangement and presentation of events in a work, including shifts in order, omissions and delays. Also spelled syuzhet.",
            "Stanza": "A group of verse lines forming a unit within a poem, often marked by a recurring pattern of meter, line length or rhyme.",
            "Stichomythia": "A rapid exchange in verse drama in which speakers typically alternate single lines, often taking up and turning each other’s words against them.",
            "Symbol": "A figure, object, action or place that carries significance beyond its immediate role in a work. Its associations may depend on a cultural convention or develop through its use in the text.",
            "Synecdoche": "A figure of speech in which a part stands for a whole or a whole stands for a part.",
            "Terza Rima": "A sequence of three-line stanzas linked by rhyme. The middle rhyme of one stanza supplies the outer rhymes of the next, as in ABA BCB CDC.",
            "Theme": "A central idea or problem that a work develops through its particular treatment of a subject. Different voices within a work may offer competing responses to the same problem.",
            "Tragedy": "A serious dramatic work in which a course of action leads to profound suffering or loss. Different dramatic traditions give different weight to choice, circumstance and fate.",
            "Unreliable Narrator": "A narrator whose account or judgments the work gives its audience reason to question through contradictions, omissions or discrepancies with other evidence.",
            "Verbal Irony": "A use of language in which the attitude conveyed differs from, and may directly oppose, the apparent sense of the words."
        })
    };

    highlightTerms(glossaryData);

    function highlightTerms(glossaryData) {
        // Sort terms by length (descending) to match longest phrases first
        const terms = Object.keys(glossaryData).sort((a, b) => b.length - a.length);

        // Exclude these tags from replacement
        const excludeTags = ['SCRIPT', 'STYLE', 'A', 'TEXTAREA', 'INPUT', 'HEAD', 'TITLE', 'META', 'LINK', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'DT', 'DD', 'BUTTON', 'OPTION', 'SELECT'];

        // Walker to traverse text nodes
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function (node) {
                    if (excludeTags.includes(node.parentElement.tagName)) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    if (node.parentElement.closest('.glossary-term, #gl-work')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    // Filter out empty or whitespace-only nodes
                    if (!node.nodeValue.trim()) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    return NodeFilter.FILTER_ACCEPT;
                }
            }
        );

        const nodesToReplace = [];
        while (walker.nextNode()) {
            nodesToReplace.push(walker.currentNode);
        }

        const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const pattern = new RegExp(`\\b(${terms.map(escapeRegExp).join('|')})\\b`, 'gi');

        let tipNumber = 0;
        nodesToReplace.forEach(node => {
            let content = node.nodeValue;
            const fragment = document.createDocumentFragment();
            let lastIndex = 0;
            let match;
            
            // Reset pattern for this node
            pattern.lastIndex = 0;

            // Re-run regex to loop through matches
            while ((match = pattern.exec(content)) !== null) {
                // Text before match
                const before = content.slice(lastIndex, match.index);
                if (before) fragment.appendChild(document.createTextNode(before));

                // Match itself
                const matchedText = match[0];
                const termKey = terms.find(t => t.toLowerCase() === matchedText.toLowerCase());

                if (termKey) {
                    const span = document.createElement('span');
                    span.className = 'glossary-term';
                    span.textContent = matchedText;
                    span.dataset.term = termKey;
                    span.tabIndex = 0;
                    span.setAttribute('role', 'button');
                    span.setAttribute('aria-label', 'Glossary definition: ' + termKey);

                    // Tooltip
                    const tooltip = document.createElement('span');
                    tooltip.className = 'glossary-tooltip';
                    tooltip.id = 'glossary-definition-' + (++tipNumber);
                    span.setAttribute('aria-describedby', tooltip.id);
                    span.setAttribute('aria-controls', tooltip.id);
                    span.setAttribute('aria-expanded', 'false');
                    tooltip.innerHTML = `<strong>${termKey}</strong><br>${glossaryData[termKey]}`;
                    span.appendChild(tooltip);

                    fragment.appendChild(span);
                } else {
                    fragment.appendChild(document.createTextNode(matchedText));
                }

                lastIndex = pattern.lastIndex;
            }

            const after = content.slice(lastIndex);
            if (after) fragment.appendChild(document.createTextNode(after));

            if (node.parentNode) {
                node.parentNode.replaceChild(fragment, node);
            }
        });

        // Keep a shown tooltip inside the viewport (desktop; phones centre it with position: fixed)
        function placeTip(term) {
            const tip = term.querySelector('.glossary-tooltip');
            if (!tip) return;
            tip.classList.remove('below', 'scrollable');
            tip.style.maxHeight = '';
            tip.scrollTop = 0;
            tip.style.marginLeft = '';
            tip.style.removeProperty('--tip-shift');
            if (getComputedStyle(tip).position !== 'absolute') return;
            const r = tip.getBoundingClientRect();
            if (!r.width) return;
            if (r.top < 8) {
                const box = term.getBoundingClientRect();
                const below = innerHeight - box.bottom;
                tip.classList.toggle('below', below > box.top);
                const space = Math.max(box.top, below) - 10;
                if (r.height > space) {
                    tip.style.maxHeight = space + 'px';
                    tip.classList.add('scrollable');
                }
            }
            const vw = document.documentElement.clientWidth;
            let dx = 0;
            if (r.right > vw - 8) dx = vw - 8 - r.right;
            if (r.left + dx < 8) dx = 8 - r.left;
            if (dx) {
                tip.style.marginLeft = (parseFloat(getComputedStyle(tip).marginLeft) + dx) + 'px';
                tip.style.setProperty('--tip-shift', (-dx) + 'px');
            }
        }
        // Hover previews the definition. A click or keyboard activation pins it.
        // Closing must also work while the term still has focus or hover.
        let shown = null, pinned = false;
        const canHover = matchMedia('(hover: hover) and (min-width: 769px)');
        function closeTip() {
            if (!shown) return;
            shown.classList.remove('active');
            shown.setAttribute('aria-expanded', 'false');
            shown = null;
            pinned = false;
        }
        function openTip(term, pin) {
            if (term !== shown) closeTip();
            shown = term;
            pinned = pin;
            term.classList.add('active');
            term.setAttribute('aria-expanded', 'true');
            placeTip(term);
        }
        document.body.addEventListener('mouseover', e => {
            const term = e.target.closest('.glossary-term');
            if (canHover.matches && term && !term.contains(e.relatedTarget)) openTip(term, false);
        });
        document.body.addEventListener('mouseout', e => {
            if (shown && !pinned && shown.contains(e.target) && !shown.contains(e.relatedTarget)) closeTip();
        });
        document.body.addEventListener('focusout', e => {
            if (shown && shown.contains(e.target) && !shown.contains(e.relatedTarget)) closeTip();
        });
        document.body.addEventListener('click', e => {
            const term = e.target.closest('.glossary-term');
            if (!term || (term === shown && pinned)) closeTip();
            else openTip(term, true);
        });
        document.body.addEventListener('keydown', e => {
            const term = e.target.closest('.glossary-term');
            if (term && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                if (term === shown) closeTip();
                else openTip(term, true);
            } else if (e.key === 'Escape') closeTip();
            else if (term && term === shown && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
                const tip = term.querySelector('.glossary-tooltip');
                if (getComputedStyle(tip).overflowY === 'auto' && tip.scrollHeight > tip.clientHeight) {
                    e.preventDefault();
                    tip.scrollTop += e.key === 'ArrowDown' ? 48 : -48;
                }
            }
        });
        window.addEventListener('resize', closeTip);
    }
});

// ============================================
// MOBILE NAVIGATION TOGGLE
// Added: 2026-03-14
// Purpose: Enable sidebar navigation on mobile devices
// Content Impact: NONE (functionality enhancement only)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const brand = document.querySelector('.sidebar .brand');
    const sidebar = document.querySelector('.sidebar');
    
    if (!brand || !sidebar) return; // Graceful degradation if elements don't exist
    
    // The site name no longer opens the menu (changed 2026-12-24): the
    // Menu button is the one control for it.

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768 && 
            sidebar.classList.contains('expanded') && 
            !sidebar.contains(e.target)) {
            sidebar.classList.remove('expanded');
        }
    });
});

// ============================================
// VISIBLE MOBILE NAV TOGGLE (HAMBURGER)
// Added: 2026-06-28
// Purpose: Give the mobile sidebar a discoverable toggle button.
// Content Impact: NONE (UI affordance only)
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    const sidebar = document.querySelector('.sidebar');
    const brand = sidebar ? sidebar.querySelector('.brand') : null;
    if (!sidebar || !brand) return;

    const toggle = document.createElement('button');
    toggle.className = 'nav-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'sidebar-nav');
    toggle.innerHTML = '<span class="nav-toggle-icon" aria-hidden="true">\u2630</span><span class="nav-toggle-label">Menu</span>';

    // Place the toggle right after the brand block
    brand.insertAdjacentElement('afterend', toggle);

    // Tag the inner <nav> so aria-controls resolves
    const nav = sidebar.querySelector('nav');
    if (nav && !nav.id) nav.id = 'sidebar-nav';

    toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        const expanded = sidebar.classList.toggle('expanded');
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });

    // Marks that the Menu button exists, so the phone layout can hide the
    // links behind it and keep the bar in view while scrolling.
    sidebar.classList.add('has-toggle');

    // Escape closes the menu and returns focus to the button.
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sidebar.classList.contains('expanded')) {
            sidebar.classList.remove('expanded');
            toggle.focus();
        }
    });

    // Keep aria state in sync if other handlers collapse the sidebar
    const observer = new MutationObserver(function () {
        toggle.setAttribute('aria-expanded',
            sidebar.classList.contains('expanded') ? 'true' : 'false');
    });
    observer.observe(sidebar, { attributes: true, attributeFilter: ['class'] });
});

// ============================================
// SITE SWITCHER BUTTON
// Added: 2026-12-24
// Purpose: The site name becomes a real button that opens the list of
// sites on click, and closes on Escape or a click elsewhere. Without this
// script the list still opens on hover and focus, as before.
// Content Impact: NONE (the name and links are the page's own)
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    const brand = document.querySelector('.sidebar .brand');
    const title = brand ? brand.querySelector('h1') : null;
    const menu = brand ? brand.querySelector('.dropdown-menu') : null;
    if (!brand || !title || !menu) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'site-switch';
    button.setAttribute('aria-expanded', 'false');
    if (!menu.id) menu.id = 'site-switcher';
    button.setAttribute('aria-controls', menu.id);
    // The name is split by a line break, so read its words with a space.
    const words = Array.from(title.childNodes)
        .map(function (n) { return n.textContent.trim(); })
        .filter(Boolean).join(' ');
    button.setAttribute('aria-label', words + ', switch site');
    while (title.firstChild) button.appendChild(title.firstChild);
    title.appendChild(button);

    brand.removeAttribute('tabindex');
    brand.classList.add('has-switch');

    function setOpen(open) {
        brand.classList.toggle('open', open);
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    button.addEventListener('click', function () {
        setOpen(!brand.classList.contains('open'));
    });
    document.addEventListener('click', function (e) {
        if (!brand.contains(e.target)) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && brand.classList.contains('open')) {
            setOpen(false);
            button.focus();
            e.stopPropagation();
        }
    });
});

// ============================================
// READING PROGRESS BAR + BACK-TO-TOP
// Added: 2026-06-28
// Purpose: Reading aids for long article pages.
// Content Impact: NONE (UI elements injected at runtime)
// Activates only on pages with a .content-area (module/article pages).
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    const content = document.querySelector('.content-area');
    if (!content) return; // Skip homepage and non-article pages

    // Progress bar
    const bar = document.createElement('div');
    bar.className = 'reading-progress';
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    // Back-to-top button
    const toTop = document.createElement('button');
    toTop.className = 'back-to-top';
    toTop.type = 'button';
    toTop.setAttribute('aria-label', 'Back to top');
    toTop.innerHTML = '<span aria-hidden="true">\u2191</span>';
    document.body.appendChild(toTop);

    toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    let ticking = false;
    function update() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width = pct + '%';
        if (scrollTop > 400) {
            toTop.classList.add('visible');
        } else {
            toTop.classList.remove('visible');
        }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });

    update();
});

// ============================================
// LAZY-LOAD IMAGES
// Added: 2026-06-28
// Purpose: Defer offscreen images for faster first paint.
// Content Impact: NONE (adds loading attribute only)
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    const imgs = document.querySelectorAll('img:not([loading])');
    imgs.forEach(function (img, index) {
        // Leave the first image eager (likely above the fold)
        if (index === 0) return;
        img.setAttribute('loading', 'lazy');
        img.setAttribute('decoding', 'async');
    });
});

// The fourteen primary readings keep their native selection and annotations.
// The standalone Circle II lesson loads this same helper directly.
if (document.currentScript && document.querySelector('body:not(.reading-leaf) main')) {
    const guard = document.createElement('script');
    guard.src = new URL('teaching.js', document.currentScript.src).href;
    document.head.appendChild(guard);
}
