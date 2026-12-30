import type { Locale } from './content.types'

export interface ArticleSection {
  heading?: string
  paragraphs?: string[]
  quote?: string
  cite?: string
}

export interface ArticleSource {
  label: string
  href: string
}

export interface Article {
  slug: string
  title: string
  dek: string
  date: string
  readTime: string
  sections: ArticleSection[]
  sourcesHeading: string
  sources: ArticleSource[]
}

const english: Article = {
  slug: 'abracadabra-ai-and-the-human-desire-to-play-god',
  title: 'Abracadabra: AI and the Human Desire to Play God',
  dek: 'An atheist’s reflection on words, creation, and the strange power of a prompt.',
  date: '30 December 2026',
  readTime: '8 min read',
  sections: [
    {
      paragraphs: [
        '“Let there be light.”',
        'I don’t believe a god spoke the universe into existence. I’m an atheist. But that line has stayed with me—not as a report of what happened, but as a picture of what people have wanted language to do: speak, and make something appear.',
        'I think that wish is older than any religion that later claimed it. It is the wish to stop being only a creature of the world and start rearranging the world. We cannot create something from nothing. We keep inventing ways to pretend we can.',
      ],
    },
    {
      heading: 'A new fire',
      paragraphs: [
        'The Greeks told a version of this story without requiring me to believe it. In the myth, Prometheus steals fire from the gods and gives it to human beings, so they can learn crafts and arts. Adrienne Mayor, writing in Lapham’s Quarterly, reads that gift as the beginning of a long human habit: using a stolen technique to make tools, writing, mathematics, medicine, and the rest of civilisation. The price, in the story, is punishment. Fire makes people more capable and more dangerous at the same time.',
        'That is closer to how I see AI than the biblical scene is. Not a miracle. A theft of technique. A new fire.',
      ],
    },
    {
      heading: 'The invention beneath the inventions',
      paragraphs: [
        'Language sits underneath that fire. In 1999, Todd Siler wrote that without language, “every other invention and innovation may never have existed—including humor.” Guy Deutscher put the same intuition more carefully: “Language is mankind’s greatest invention—except, of course, that it was never invented.”',
        'I would not say words are the only thing people ever created. Tools came before language, and a rocket is not a sentence. What I do believe is narrower, and stronger. Language is how an idea leaves one mind and becomes common property. Without that, mathematics, physics, and engineering could not accumulate. A person can invent a gesture. A culture invents a tradition of invention.',
      ],
    },
    {
      heading: 'Words that do things',
      paragraphs: [
        'Philosophers later noticed something else about words. J. L. Austin argued that many utterances do not merely describe the world. They do something in it: a promise, a warning, a request. Speech-act theory begins from that ordinary fact.',
        'A prompt is a request that a machine treats as an instruction. “Make me a city that has never existed” is not a description of a city. It is an attempt to bring one into view.',
      ],
    },
    {
      heading: 'Abracadabra',
      paragraphs: [
        'That is why abracadabra keeps pulling at me. People like to say it means “I create as I speak.” The gloss is beautiful and, as far as I can tell, unproven. The word’s origin is obscure. One early use was not a shout at all, but a written charm against fever, copied so that the letters dwindled line by line.',
        'I still want the word, as a metaphor rather than a translation. We type a sentence and ask for an image, a draft, a melody, a diagram, a piece of code. A first version appears. We answer it with another sentence. The gap between wanting and seeing has collapsed. Image tools now do this in ordinary language, and they improve when the instruction is concrete rather than magical.',
        'It feels like an incantation. It is not one. The system does not understand a vocation. It does not want what we want. It produces a plausible continuation of a request, using human-made material, infrastructure, electricity, and labour. We supply the intention; the system produces possibilities; we decide what to keep and what the result means.',
      ],
    },
    {
      heading: 'The desire behind the prompt',
      paragraphs: [
        'This is where Massimo Recalcati’s La legge del desiderio becomes useful to me, and where I have to be honest about the distance between us. I do not share the book’s religious horizon. Recalcati is not writing about machines. What I take from him is a distinction our tools are bad at making: desire is not the same as the next wish.',
        'A system that can satisfy the sentence in front of us can easily flatter appetite. It cannot tell us whether that sentence was worth speaking. A prompt can say “make this”. It cannot say “this is what my life is for”. When the cost of a first version falls to almost nothing, the scarce thing is no longer production. It is measure.',
      ],
    },
    {
      heading: 'Not gods—authors of consequences',
      paragraphs: [
        'So I don’t think we are becoming gods. I think we have built a machine that lets us act out an old fantasy at the speed of a chat window. Genesis imagined a word that made light. Prometheus imagined a stolen craft that made a civilisation. Abracadabra imagined a charm that made illness retreat. None of those stories has to be true for them to describe us. We want speech to do more than name the world. We want it to change what is possible in it.',
        'AI grants a thin version of that wish. Something appears. Then the human part begins, which no model can finish: deciding what deserved to be asked for, what should be kept, and what should never have been called into the world at all.',
      ],
    },
  ],
  sourcesHeading: 'Sources and further reading',
  sources: [
    { label: 'Adrienne Mayor, “Prometheus’ Toolbox” — Lapham’s Quarterly', href: 'https://www.laphamsquarterly.org/technology/prometheus-toolbox' },
    { label: 'Todd Siler, Edge discussion on inventions', href: 'https://edge.org/discourse/invention.html' },
    { label: 'Guy Deutscher, The Unfolding of Language', href: 'https://books.google.com/books/about/The_Unfolding_of_Language.html?hl=en&id=0NoiEi2pPeMC&output=html_text' },
    { label: 'Stanford Encyclopedia of Philosophy, “Speech Acts”', href: 'https://plato.stanford.edu/entries/speech-acts/' },
    { label: 'British Library, “The Tree of Knowledge”', href: 'https://www.bl.uk/stories/blogs/posts/the-tree-of-knowledge-magic-spells-from-a-jewish-potion-book' },
    { label: 'Massimo Recalcati, La legge del desiderio — Einaudi', href: 'https://www.einaudi.it/catalogo-libri/psicologia/psicoanalisi/la-legge-del-desiderio-massimo-recalcati-9788806267131/' },
    { label: 'UNESCO, Guidance for generative AI', href: 'https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research' },
    { label: 'OpenAI Academy, Creating images with ChatGPT', href: 'https://openai.com/academy/image-generation/' },
  ],
}

const italian: Article = {
  slug: english.slug,
  title: 'Abracadabra: l’AI e il desiderio umano di fare Dio',
  dek: 'Una riflessione atea sulle parole, sulla creazione e sullo strano potere di un prompt.',
  date: '30 dicembre 2026',
  readTime: '8 minuti di lettura',
  sections: [
    {
      paragraphs: [
        '«Sia la luce».',
        'Non credo che un dio abbia pronunciato queste parole dando origine all’universo. Sono ateo. Eppure quella frase mi è rimasta dentro: non come il resoconto di un fatto, ma come l’immagine di ciò che gli esseri umani hanno sempre voluto che il linguaggio sapesse fare — parlare e far comparire qualcosa.',
        'Penso che questo desiderio sia più antico di qualsiasi religione che in seguito lo abbia rivendicato. È il desiderio di smettere di essere soltanto creature del mondo e cominciare a ridisegnarlo. Non possiamo creare dal nulla. Continuiamo però a inventare modi per fingere di poterlo fare.',
      ],
    },
    {
      heading: 'Un nuovo fuoco',
      paragraphs: [
        'I Greci raccontavano una versione di questa storia senza obbligarmi a crederci. Nel mito, Prometeo ruba il fuoco agli dèi e lo consegna agli esseri umani, perché imparino arti e mestieri. La storica della scienza Adrienne Mayor, in un articolo per Lapham’s Quarterly, legge quel dono come l’inizio di un’abitudine umana: usare una tecnica sottratta agli dèi per costruire strumenti, scrittura, matematica, medicina e tutto ciò che chiamiamo civiltà. Nel racconto, il prezzo è la punizione. Il fuoco rende gli esseri umani più capaci e, allo stesso tempo, più pericolosi.',
        'È un’immagine dell’AI più vicina a me di quella biblica. Non un miracolo: una tecnica sottratta agli dèi. Un nuovo fuoco.',
      ],
    },
    {
      heading: 'L’invenzione sotto tutte le altre',
      paragraphs: [
        'Sotto quel fuoco c’è il linguaggio. Nel 1999 Todd Siler scriveva che, senza il linguaggio, «potrebbero non essere mai esistite tutte le altre invenzioni e innovazioni — compreso l’umorismo». Guy Deutscher esprime la stessa intuizione con un paradosso memorabile: «Il linguaggio è la più grande invenzione dell’umanità — tranne, naturalmente, il fatto che non è mai stato inventato».',
        'Non direi che le parole siano l’unica cosa creata dagli esseri umani. Gli strumenti sono venuti prima del linguaggio e un razzo non è una frase. La mia tesi è più precisa, e forse più forte: il linguaggio è il modo in cui un’idea esce da una mente e diventa patrimonio comune. Senza di esso, matematica, fisica e ingegneria non potrebbero accumularsi. Una persona può inventare un gesto. Una cultura inventa una tradizione dell’invenzione.',
      ],
    },
    {
      heading: 'Parole che fanno cose',
      paragraphs: [
        'In seguito, i filosofi hanno notato un altro aspetto delle parole. J. L. Austin sosteneva che molte frasi non si limitano a descrivere il mondo: fanno qualcosa al suo interno. Una promessa, un avvertimento, una richiesta. La teoria degli atti linguistici parte da questo fatto quotidiano.',
        'Un prompt è una richiesta che una macchina tratta come un’istruzione. «Creami una città che non è mai esistita» non descrive una città. Cerca di portarla alla vista.',
      ],
    },
    {
      heading: 'Abracadabra',
      paragraphs: [
        'Per questo continuo a tornare ad abracadabra. Si dice spesso che significhi «creo mentre parlo». È una traduzione bellissima e, per quanto ho potuto verificare, non dimostrata. L’origine della parola è incerta. Uno dei primi usi documentati non era un’esclamazione, ma un amuleto scritto contro la febbre, copiato riga dopo riga mentre le lettere si riducevano.',
        'Continuo comunque a volere quella parola, non come traduzione, ma come metafora. Scriviamo una frase e chiediamo un’immagine, una bozza, una melodia, un diagramma, del codice. Compare una prima versione. Le rispondiamo con un’altra frase. La distanza tra desiderare e vedere si è accorciata. Oggi gli strumenti per generare immagini lavorano con il linguaggio comune e migliorano quando l’istruzione è concreta, non magica.',
        'Sembra un’incantazione. Non lo è. Il sistema non comprende una vocazione. Non desidera ciò che desideriamo noi. Produce una continuazione plausibile della richiesta usando materiali creati da esseri umani, infrastrutture, elettricità e lavoro. Noi forniamo l’intenzione; il sistema produce possibilità; noi decidiamo cosa tenere e quale significato dare al risultato.',
      ],
    },
    {
      heading: 'Il desiderio dietro il prompt',
      paragraphs: [
        'È qui che La legge del desiderio di Massimo Recalcati mi è utile, ed è qui che devo essere chiaro sulla distanza tra noi. Non condivido l’orizzonte religioso del libro. Recalcati non sta scrivendo sulle macchine. Quello che raccolgo è una distinzione che i nostri strumenti faticano a fare: il desiderio non coincide con il prossimo desiderio da soddisfare.',
        'Un sistema capace di soddisfare la frase che ha davanti può facilmente lusingare l’appetito. Non può dirci se quella frase meritava di essere pronunciata. Un prompt può dire «fai questo». Non può dire «questo è ciò a cui serve la mia vita». Quando il costo di una prima versione scende quasi a zero, la cosa rara non è più la produzione. È la misura.',
      ],
    },
    {
      heading: 'Non dèi: autori delle conseguenze',
      paragraphs: [
        'Non penso quindi che stiamo diventando dèi. Penso che abbiamo costruito una macchina che ci permette di mettere in scena un’antica fantasia alla velocità di una finestra di chat. La Genesi immaginava una parola capace di creare la luce. Prometeo immaginava una tecnica rubata capace di costruire una civiltà. Abracadabra immaginava un incantesimo capace di far arretrare la malattia. Nessuna di queste storie deve essere vera per descriverci. Vogliamo che il linguaggio faccia più che nominare il mondo. Vogliamo che cambi ciò che nel mondo è possibile.',
        'L’AI ci concede una versione ridotta di quel desiderio. Qualcosa compare. Poi comincia la parte umana, quella che nessun modello può portare a termine: decidere cosa meritava di essere chiesto, cosa vale la pena conservare e cosa non avrebbe mai dovuto essere chiamato nel mondo.',
      ],
    },
  ],
  sourcesHeading: 'Fonti e approfondimenti',
  sources: [
    { label: 'Adrienne Mayor, “Prometheus’ Toolbox” — Lapham’s Quarterly', href: 'https://www.laphamsquarterly.org/technology/prometheus-toolbox' },
    { label: 'Todd Siler, discussione Edge sulle invenzioni', href: 'https://edge.org/discourse/invention.html' },
    { label: 'Guy Deutscher, The Unfolding of Language', href: 'https://books.google.com/books/about/The_Unfolding_of_Language.html?hl=en&id=0NoiEi2pPeMC&output=html_text' },
    { label: 'Stanford Encyclopedia of Philosophy, “Speech Acts”', href: 'https://plato.stanford.edu/entries/speech-acts/' },
    { label: 'British Library, “The Tree of Knowledge”', href: 'https://www.bl.uk/stories/blogs/posts/the-tree-of-knowledge-magic-spells-from-a-jewish-potion-book' },
    { label: 'Massimo Recalcati, La legge del desiderio — Einaudi', href: 'https://www.einaudi.it/catalogo-libri/psicologia/psicoanalisi/la-legge-del-desiderio-massimo-recalcati-9788806267131/' },
    { label: 'UNESCO, Linee guida sull’AI generativa', href: 'https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research' },
    { label: 'OpenAI Academy, creare immagini con ChatGPT', href: 'https://openai.com/academy/image-generation/' },
  ],
}

export function getArticle(lang: Locale): Article {
  return lang === 'it' ? italian : english
}
