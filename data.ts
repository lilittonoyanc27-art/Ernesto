import { TheoryPoint, ErnestoQuestion } from './types';

export const THEORY_POINTS: TheoryPoint[] = [
  {
    title: "Escuchar vs Oír",
    explanation: "Escuchar նշանակում է ուշադիր լսել (listen), իսկ Oír՝ պարզապես լսել ձայնը (hear):",
    example: "Yo escucho música. / Yo oigo un ruido.",
    translation: "Ես երաժշտություն եմ լսում: / Ես աղմուկ եմ լսում:"
  },
  {
    title: "Trabajar vs Funcionar",
    explanation: "Trabajar-ն օգտագործվում է մարդկանց համար (աշխատել), իսկ Funcionar-ը՝ մեքենաների կամ համակարգերի համար (աշխատել/գործել):",
    example: "Mi padre trabaja. / La radio no funciona.",
    translation: "Հայրս աշխատում է: / Ռադիոն չի աշխատում:"
  }
];

export const ERNESTO_QUESTIONS: ErnestoQuestion[] = [
  {
    id: 1,
    sentence: "Yo ___ música en mi habitación.",
    translation: "Ես երաժշտություն եմ լսում իմ սենյակում:",
    options: ["escucho", "oigo"],
    correctAnswer: "escucho",
    verb: "escuchar",
    explanation: "Երաժշտությունը մենք լսում ենք ուշադիր (escuchar):"
  },
  {
    id: 2,
    sentence: "De repente, ___ un grito en la calle.",
    translation: "Անսպասելիորեն մի ճիչ լսեցի փողոցում:",
    options: ["escucho", "oigo"],
    correctAnswer: "oigo",
    verb: "oír",
    explanation: "Անսպասելի ձայնը մենք պարզապես լսում ենք (oír):"
  },
  {
    id: 3,
    sentence: "Mi madre ___ en un banco.",
    translation: "Մայրս աշխատում է բանկում:",
    options: ["trabaja", "funciona"],
    correctAnswer: "trabaja",
    verb: "trabajar",
    explanation: "Մարդիկ աշխատում են (trabajar):"
  },
  {
    id: 4,
    sentence: "Este ordenador no ___ bien.",
    translation: "Այս համակարգիչը լավ չի աշխատում:",
    options: ["trabaja", "funciona"],
    correctAnswer: "funciona",
    verb: "funcionar",
    explanation: "Սարքավորումները գործում են/աշխատում են (funcionar):"
  },
  {
    id: 5,
    sentence: "Pedro y Ana ___ mucho cada día.",
    translation: "Պեդրոն և Անան ամեն օր շատ են աշխատում:",
    options: ["trabajan", "funcionan"],
    correctAnswer: "trabajan",
    verb: "trabajar",
    explanation: "Մարդկանց աշխատանքը (trabajar):"
  },
  {
    id: 6,
    sentence: "¿Puedes ___ el mar desde aquí?",
    translation: "Կարո՞ղ ես լսել ծովը այստեղից:",
    options: ["escuchar", "oír"],
    correctAnswer: "oír",
    verb: "oír",
    explanation: "Ծովի ձայնը պարզապես լսելն է (oír):"
  },
  {
    id: 7,
    sentence: "Me gusta ___ podcasts de historia.",
    translation: "Ինձ դուր է գալիս լսել պատմական փոդքասթներ:",
    options: ["escuchar", "oír"],
    correctAnswer: "escuchar",
    verb: "escuchar",
    explanation: "Փոդքասթ մենք լսում ենք ուշադիր (escuchar):"
  },
  {
    id: 8,
    sentence: "El plan de marketing ___ perfectamente.",
    translation: "Մարքեթինգային պլանը կատարելապես գործում է:",
    options: ["trabaja", "funciona"],
    correctAnswer: "funciona",
    verb: "funcionar",
    explanation: "Պլանը կամ համակարգը գործում է (funcionar):"
  },
  {
    id: 9,
    sentence: "No puedo ___ lo que dices.",
    translation: "Չեմ կարողանում լսել, թե ինչ ես ասում:",
    options: ["escuchar", "oír"],
    correctAnswer: "oír",
    verb: "oír",
    explanation: "Ձայնը չհասնելը կամ պարզապես լսելը oír-ն է:"
  },
  {
    id: 10,
    sentence: "¡Shhh! Estoy ___ las noticias.",
    translation: "Շ՛շշ: Ես լուրերն եմ լսում:",
    options: ["escuchando", "oyendo"],
    correctAnswer: "escuchando",
    verb: "escuchar",
    explanation: "Լուրերը լսում ենք ուշադրությամբ (escuchar):"
  },
  {
    id: 11,
    sentence: "El coche no ___ después del accidente.",
    translation: "Մեքենան վթարից հետո չի աշխատում:",
    options: ["trabaja", "funciona"],
    correctAnswer: "funciona",
    verb: "funcionar",
    explanation: "Մեքենաների աշխատանքը funcionar-ն է:"
  },
  {
    id: 12,
    sentence: "Él ___ como profesor en la universidad.",
    translation: "Նա աշխատում է որպես դասախոս համալսարանում:",
    options: ["trabaja", "funciona"],
    correctAnswer: "trabaja",
    verb: "trabajar",
    explanation: "Մասնագիտական աշխատանքը trabajar-ն է:"
  },
  {
    id: 13,
    sentence: "Perdón, no te estaba ___. ¿Qué decías?",
    translation: "Կներես, քեզ չէի լսում (ուշադրությամբ): Ի՞նչ էիր ասում:",
    options: ["escuchando", "oyendo"],
    correctAnswer: "escuchando",
    verb: "escuchar",
    explanation: "Ուշադիր լսելը escuchar-ն է:"
  },
  {
    id: 14,
    sentence: "El ascensor no ___ hoy.",
    translation: "Վերելակն այսօր չի աշխատում:",
    options: ["trabaja", "funciona"],
    correctAnswer: "funciona",
    verb: "funcionar",
    explanation: "Սարքավորումը գործում է (funcionar):"
  },
  {
    id: 15,
    sentence: "Nosotros ___ en equipo.",
    translation: "Մենք աշխատում ենք թիմով:",
    options: ["trabajamos", "funcionamos"],
    correctAnswer: "trabajamos",
    verb: "trabajar",
    explanation: "Թիմային աշխատանքը trabajar-ն է:"
  }
];
