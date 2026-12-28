import type { Language } from './hooks';

export const ARTIST = 'Leonard Ray Bailey';

export const HOME = {
  quote: 'Capturing beauty, emotion and individuality through art.',
  statement:
    'The paintings are expressive and rich in emotion. Through colour, texture and expression, I explore the emotions, depth and beauty that lie within.',
  eyes: 'The eyes are the window of the soul',
};

interface Biography {
  title: string;
  facts: [label: string, value: string][];
  text: string[];
}

export const BIOGRAPHY: Record<Language, Biography> = {
  en: {
    title: 'Artist biography',
    facts: [
      ['Born', 'Coffeeville, Mississippi, USA'],
      ['Artistic mediums', 'Acrylics, pastels and various mixed-media techniques'],
    ],
    text: [
      'Since childhood, Leonard has had a passion for drawing and painting. Growing up, he enjoyed watching his father, Aubrey, draw horses and various other animals, sparking his early interest in art.',
      'At a young age, Leonard felt that art school was too academic and structured, limiting his creative freedom. Instead, he chose to follow his own path, continuously developing and refining his artistic skills through self-study, exploration and experimentation.',
      'After spending his childhood and adolescence in Upstate New York, Leonard moved to Los Angeles, California, where he worked in the airline and film industries. Throughout these years, however, painting remained his greatest passion.',
      'In Los Angeles, he met his future wife. Eventually, Leonard moved to Switzerland, where he decided to dedicate more time and energy to his art.',
      'Leonard’s artistic interests are diverse, with a particular fascination for portraying women and people. He is drawn to their beauty, individuality, expressions and emotions, capturing different personalities and moods through his paintings.',
      'His artistic repertoire also includes animals, landscapes, flowers, fashion, abstract subjects and mixed-media creations. His curiosity and willingness to experiment with different techniques and materials are reflected in the diversity of his work.',
      'His paintings are inspired by personal encounters, the beauty and uniqueness of people, animals, nature, colours and different cultures. Having lived in different parts of the world, from Mississippi and New York to Los Angeles and Switzerland, Leonard draws inspiration from the diverse experiences and perspectives that have shaped his life.',
      'Through his paintings, he seeks to capture more than what meets the eye, exploring the emotions, stories and unique character behind every gaze.',
      'Beyond his artistic creations, Leonard has a passion for the human body and its potential. He also works as a therapeutic massage practitioner and fitness trainer.',
    ],
  },
  de: {
    title: 'Biografie',
    facts: [
      ['Geboren', 'Coffeeville, Mississippi, USA'],
      ['Künstlerische Medien', 'Acrylfarben, Pastellkreiden und verschiedene Mischtechniken'],
    ],
    text: [
      'Schon als Kind hegte Leonard eine Leidenschaft für das Zeichnen und Malen. Er beobachtete gerne, wie sein Vater Aubrey Pferde und andere Tiere zeichnete – was sein frühes Interesse an der Kunst weckte.',
      'In jungen Jahren empfand Leonard eine Kunstausbildung als zu akademisch und strukturiert, was seiner Meinung nach seine kreative Freiheit einschränkte. Stattdessen entschied er sich, seinen eigenen Weg zu gehen und seine künstlerischen Fähigkeiten durch autodidaktisches Lernen, Erkundungen und Experimente stetig weiterzuentwickeln und zu verfeinern.',
      'Nachdem er seine Kindheit und Jugend im Norden des Bundesstaates New York verbracht hatte, zog Leonard nach Los Angeles, Kalifornien, wo er in der Luftfahrt- und Filmbranche tätig war. Doch auch in diesen Jahren blieb die Malerei seine größte Leidenschaft.',
      'In Los Angeles lernte er seine zukünftige Frau kennen. Später zog Leonard in die Schweiz, wo er beschloss, mehr Zeit und Energie in seine Kunst zu investieren.',
      'Leonards künstlerische Interessen sind vielfältig; besonders fasziniert ihn die Darstellung von Frauen und Menschen. Er fühlt sich von ihrer Schönheit, Individualität, ihrem Ausdruck und ihren Emotionen angezogen und hält in seinen Gemälden unterschiedliche Persönlichkeiten und Stimmungen fest.',
      'Zu seinem künstlerischen Repertoire gehören zudem Tiere, Landschaften, Blumen, Mode, abstrakte Motive sowie Werke in Mischtechnik. Seine Neugier und die Bereitschaft, mit verschiedenen Techniken und Materialien zu experimentieren, spiegeln sich in der Vielfalt seines Schaffens wider.',
      'Seine Gemälde sind inspiriert von persönlichen Begegnungen, der Schönheit und Einzigartigkeit von Menschen, Tieren und der Natur, von Farben sowie verschiedenen Kulturen. Da er an unterschiedlichen Orten der Welt gelebt hat – von Mississippi und New York über Los Angeles bis hin zur Schweiz –, schöpft Leonard Inspiration aus den vielfältigen Erfahrungen und Perspektiven, die sein Leben geprägt haben.',
      'Mit seinen Gemälden möchte er mehr einfangen, als auf den ersten Blick sichtbar ist; er erkundet die Emotionen, Geschichten und den einzigartigen Charakter, die hinter jedem Blick verborgen liegen.',
      'Neben seinem künstlerischen Schaffen hegt Leonard eine Leidenschaft für den menschlichen Körper und dessen Potenziale. Er ist zudem als therapeutischer Masseur und Fitnesstrainer tätig.',
    ],
  },
};

interface Vision {
  title: string;
  quote: string;
  text: string[];
}

export const VISION: Record<Language, Vision> = {
  en: {
    title: 'Artistic vision',
    quote: '“Art is not just about what we see, but also about what we feel”',
    text: [
      'My paintings are a reflection of my curiosity, life experiences and desire to explore different forms of artistic expression.',
      'I am fascinated by the beauty of expression, depth of emotions and the stories hidden within every gaze. Through my portraits, I enjoy exploring different moods and expressions.',
      'The human face and eyes hold a special fascination for me. I believe that the eyes are the window of the soul, revealing emotions and depths that words cannot express.',
      'My artistic inspiration extends far beyond portraiture. I am equally drawn to the beauty and uniqueness of animals, nature, landscapes, fashion, different cultures and the world around me. Personal encounters and life experiences also play an important role in shaping my artistic perspective.',
      'I enjoy experimenting with different techniques, materials, colours, textures, combining acrylics, pastels and mixed media to create expressive and individual works of art. I love allowing each painting to develop its own character and identity.',
      'My artistic perspective has also been shaped by the different places I have called home – from my early years in Upstate New York, to my time in Los Angeles and now in Switzerland. These diverse experiences continue to influence my creativity and artistic expression, giving each painting its own character, depth and individuality.',
      'For me, art is not about perfection. It is about artistic freedom, personal expression, emotion and connection.',
    ],
  },
  de: {
    title: 'Künstlerische Vision',
    quote: '„Kunst besteht nicht nur aus dem, was wir sehen, sondern auch aus dem, was wir fühlen.“',
    text: [
      'Meine Gemälde spiegeln meine Neugier, meine Lebenserfahrungen und meinen Wunsch wider, verschiedene Formen des künstlerischen Ausdrucks zu erkunden.',
      'Ich bin fasziniert von der Schönheit des Ausdrucks, der Tiefe der Gefühle und den Geschichten, die in jedem Blick verborgen liegen. In meinen Porträts erforsche ich gerne unterschiedliche Stimmungen und Ausdrucksformen.',
      'Das menschliche Gesicht – und besonders die Augen – üben eine besondere Faszination auf mich aus. Ich glaube, dass die Augen das Fenster zur Seele sind; sie offenbaren Emotionen und Tiefen, die sich mit Worten nicht beschreiben lassen.',
      'Meine künstlerische Inspiration reicht weit über die Porträtmalerei hinaus. Ebenso sehr faszinieren mich die Schönheit und Einzigartigkeit von Tieren, der Natur, Landschaften, Mode, verschiedenen Kulturen und der Welt, die mich umgibt. Auch persönliche Begegnungen und Lebenserfahrungen prägen meine künstlerische Sichtweise maßgeblich.',
      'Ich experimentiere leidenschaftlich gerne mit unterschiedlichen Techniken, Materialien, Farben und Texturen. Dabei kombiniere ich Acrylfarben, Pastellkreiden und verschiedene Mischtechniken (Mixed Media), um ausdrucksstarke, individuelle Kunstwerke zu schaffen. Ich liebe es, jedem Gemälde die Freiheit zu geben, einen eigenen Charakter und eine eigene Identität zu entwickeln.',
      'Meine künstlerische Perspektive wurde zudem durch die verschiedenen Orte geprägt, an denen ich gelebt habe – von meinen frühen Jahren im Bundesstaat New York über meine Zeit in Los Angeles bis hin zu meinem heutigen Zuhause in der Schweiz. Diese vielfältigen Erfahrungen prägen meine Kreativität und meinen künstlerischen Ausdruck bis heute und verleihen jedem meiner Gemälde einen ganz eigenen Charakter, Tiefe und Individualität.',
      'Für mich geht es in der Kunst nicht um Perfektion. Es geht um künstlerische Freiheit, persönlichen Ausdruck, Emotionen und Verbundenheit.',
    ],
  },
};
