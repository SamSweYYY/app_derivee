const STORAGE_KEY = "derivees-master-state";

const formulas = [
  {
    title: "Constante",
    rule: "(c)' = 0",
    tip: "Une valeur qui ne bouge pas a une pente nulle."
  },
  {
    title: "Puissance",
    rule: "(x^n)' = n x^(n-1)",
    tip: "L'exposant descend devant, puis on enleve 1 a l'exposant."
  },
  {
    title: "Affine",
    rule: "(ax + b)' = a",
    tip: "Le coefficient devant x devient la derivee, la constante disparait."
  },
  {
    title: "Puissance negative",
    rule: "(x^-n)' = -n x^(-n-1)",
    tip: "Transforme les fractions en puissances avant de deriver."
  },
  {
    title: "Racine",
    rule: "(sqrt x)' = 1 / (2sqrt x)",
    tip: "Vois sqrt(x) comme x^(1/2), puis applique la puissance."
  },
  {
    title: "Somme",
    rule: "(u + v)' = u' + v'",
    tip: "On derive chaque terme separement."
  },
  {
    title: "Produit",
    rule: "(uv)' = u'v + uv'",
    tip: "Le premier derive fois le second, plus le premier fois le second derive."
  },
  {
    title: "Quotient",
    rule: "(u/v)' = (u'v - uv') / v^2",
    tip: "Le signe moins est le piege classique."
  },
  {
    title: "Composee",
    rule: "(g(u))' = u' * g'(u)",
    tip: "On derive l'exterieur, puis on multiplie par la derivee de l'interieur."
  },
  {
    title: "Exponentielle",
    rule: "(e^u)' = u' e^u",
    tip: "e^u reste e^u, mais l'interieur doit sortir."
  },
  {
    title: "Logarithme",
    rule: "(ln u)' = u' / u",
    tip: "Le haut est la derivee de l'interieur."
  },
  {
    title: "Trigonometrie",
    rule: "(sin u)' = u' cos u ; (cos u)' = -u' sin u",
    tip: "Sur cos, pense au signe moins."
  }
];

const individualDerivatives = [
  { expr: "c", derivative: "0", note: "Constante" },
  { expr: "x", derivative: "1", note: "Identite" },
  { expr: "ax + b", derivative: "a", note: "Affine" },
  { expr: "x^2", derivative: "2x", note: "Car 2 descend" },
  { expr: "x^3", derivative: "3x^2", note: "Puissance" },
  { expr: "x^n", derivative: "n x^(n-1)", note: "n entier" },
  { expr: "1 / x", derivative: "-1 / x^2", note: "x different de 0" },
  { expr: "1 / x^n", derivative: "-n / x^(n+1)", note: "Puissance negative" },
  { expr: "sqrt(x)", derivative: "1 / (2sqrt(x))", note: "x strictement positif" },
  { expr: "e^x", derivative: "e^x", note: "Elle ne change pas" },
  { expr: "ln(x)", derivative: "1 / x", note: "x strictement positif" },
  { expr: "sin(x)", derivative: "cos(x)", note: "Signe positif" },
  { expr: "cos(x)", derivative: "-sin(x)", note: "Signe moins" },
  { expr: "tan(x)", derivative: "1 / cos^2(x)", note: "Quand elle est definie" }
];

const individualTrainingQuestions = [
  {
    id: "ind-constant",
    expr: "c",
    answer: "0",
    accepted: ["0"],
    distractors: ["c", "1", "x"],
    hint: "Une constante ne varie pas.",
    steps: ["f(x) = c est constante.", "Sa pente vaut 0 partout.", "Donc f'(x) = 0."]
  },
  {
    id: "ind-x",
    expr: "x",
    answer: "1",
    accepted: ["1"],
    distractors: ["x", "0", "2x"],
    hint: "La fonction x avance de 1 quand x avance de 1.",
    steps: ["f(x) = x.", "La pente de la droite y = x vaut 1.", "Donc f'(x) = 1."]
  },
  {
    id: "ind-affine",
    expr: "ax + b",
    answer: "a",
    accepted: ["a"],
    distractors: ["ax", "b", "a + b"],
    hint: "Dans ax + b, b disparait.",
    steps: ["La derivee de ax vaut a.", "La derivee de b vaut 0.", "Donc f'(x) = a."]
  },
  {
    id: "ind-square",
    expr: "x^2",
    answer: "2x",
    accepted: ["2x", "2*x"],
    distractors: ["x", "x^3", "2x^2"],
    hint: "L'exposant 2 descend devant.",
    steps: ["Avec x^n, on obtient nx^(n-1).", "Ici n = 2.", "Donc f'(x) = 2x."]
  },
  {
    id: "ind-cube",
    expr: "x^3",
    answer: "3x^2",
    accepted: ["3x^2", "3*x^2"],
    distractors: ["3x", "x^2", "x^4"],
    hint: "L'exposant descend, puis il diminue de 1.",
    steps: ["L'exposant 3 descend devant.", "3 - 1 = 2.", "Donc f'(x) = 3x^2."]
  },
  {
    id: "ind-power",
    expr: "x^n",
    answer: "n x^(n-1)",
    accepted: ["nx^(n-1)", "n*x^(n-1)", "n x^(n-1)"],
    distractors: ["x^(n-1)", "n x^n", "(n-1)x^n"],
    hint: "Formule reine: exposant devant, exposant moins 1.",
    steps: ["Pour x^n, l'exposant n devient un coefficient.", "Le nouvel exposant est n - 1.", "Donc (x^n)' = n x^(n-1)."]
  },
  {
    id: "ind-reciprocal",
    expr: "1 / x",
    answer: "-1 / x^2",
    accepted: ["-1/x^2", "-x^-2", "-1*x^-2"],
    distractors: ["1/x^2", "ln(x)", "-1/x"],
    hint: "Pense 1/x = x^-1.",
    steps: ["1/x = x^-1.", "La derivee de x^-1 vaut -1x^-2.", "Donc f'(x) = -1/x^2."]
  },
  {
    id: "ind-reciprocal-power",
    expr: "1 / x^n",
    answer: "-n / x^(n+1)",
    accepted: ["-n/x^(n+1)", "-nx^(-n-1)", "-n*x^(-n-1)"],
    distractors: ["n/x^(n+1)", "-1/x^(n+1)", "-n/x^n"],
    hint: "Ecris 1/x^n comme x^-n.",
    steps: ["1/x^n = x^-n.", "La derivee vaut -n x^(-n-1).", "Donc f'(x) = -n/x^(n+1)."]
  },
  {
    id: "ind-sqrt",
    expr: "sqrt(x)",
    answer: "1 / (2sqrt(x))",
    accepted: ["1/(2sqrt(x))", "1/(2*sqrt(x))", "1/2sqrt(x)"],
    distractors: ["1/sqrt(x)", "2sqrt(x)", "sqrt(x)/2"],
    hint: "sqrt(x) = x^(1/2).",
    steps: ["sqrt(x) = x^(1/2).", "La derivee vaut (1/2)x^(-1/2).", "Donc f'(x) = 1/(2sqrt(x))."]
  },
  {
    id: "ind-exp",
    expr: "e^x",
    answer: "e^x",
    accepted: ["e^x", "e^(x)", "exp(x)"],
    distractors: ["xe^x", "1/x", "ln(x)"],
    hint: "La derivee de e^x est elle-meme.",
    steps: ["e^x est une fonction speciale.", "Sa derivee garde exactement la meme forme.", "Donc (e^x)' = e^x."]
  },
  {
    id: "ind-log",
    expr: "ln(x)",
    answer: "1 / x",
    accepted: ["1/x", "x^-1"],
    distractors: ["ln(x)", "x", "-1/x^2"],
    hint: "La derivee du logarithme est l'inverse.",
    steps: ["La fonction ln(x) est definie pour x > 0.", "Sa derivee vaut l'inverse de x.", "Donc (ln(x))' = 1/x."]
  },
  {
    id: "ind-sin",
    expr: "sin(x)",
    answer: "cos(x)",
    accepted: ["cos(x)"],
    distractors: ["-cos(x)", "sin(x)", "-sin(x)"],
    hint: "sin devient cos sans signe moins.",
    steps: ["La derivee de sin(x) vaut cos(x).", "Il n'y a pas de signe moins.", "Donc (sin(x))' = cos(x)."]
  },
  {
    id: "ind-cos",
    expr: "cos(x)",
    answer: "-sin(x)",
    accepted: ["-sin(x)"],
    distractors: ["sin(x)", "cos(x)", "-cos(x)"],
    hint: "Le signe moins arrive avec cos.",
    steps: ["La derivee de cos(x) vaut -sin(x).", "Le signe moins est obligatoire.", "Donc (cos(x))' = -sin(x)."]
  },
  {
    id: "ind-tan",
    expr: "tan(x)",
    answer: "1 / cos^2(x)",
    accepted: ["1/cos^2(x)", "1/(cos(x))^2", "cos(x)^-2"],
    distractors: ["cos^2(x)", "-1/cos^2(x)", "sin(x)/cos(x)"],
    hint: "C'est une formule a connaitre telle quelle.",
    steps: ["La derivee de tan(x) vaut 1/cos^2(x).", "On peut aussi l'ecrire sec^2(x).", "Donc (tan(x))' = 1/cos^2(x)."]
  }
];

const primitiveFormulas = [
  {
    title: "Constante",
    rule: "integrale de a = ax + C",
    tip: "Exemple: une primitive de 5 est 5x + C."
  },
  {
    title: "Puissance",
    rule: "integrale de x^n = x^(n+1)/(n+1) + C",
    tip: "Valable pour n different de -1."
  },
  {
    title: "Cas special",
    rule: "integrale de 1/x = ln(x) + C",
    tip: "C'est le cas que la formule des puissances ne couvre pas."
  },
  {
    title: "Exponentielle",
    rule: "integrale de e^x = e^x + C",
    tip: "Comme pour la derivee, e^x reste e^x."
  },
  {
    title: "Trigonometrie",
    rule: "integrale de cos(x) = sin(x) + C",
    tip: "La derivee de sin redonne cos."
  },
  {
    title: "Signe moins",
    rule: "integrale de sin(x) = -cos(x) + C",
    tip: "Le moins compense la derivee de cos."
  },
  {
    title: "Composee simple",
    rule: "integrale de u'e^u = e^u + C",
    tip: "Si tu vois la derivee de l'interieur devant, c'est direct."
  },
  {
    title: "Log compose",
    rule: "integrale de u'/u = ln(u) + C",
    tip: "Exemple: 2/(2x+1) devient ln(2x+1) + C."
  }
];

const primitiveQuestions = [
  {
    id: "prim-constant",
    expr: "5",
    answer: "5x + C",
    accepted: ["5x+c", "5*x+c", "c+5x", "c+5*x"],
    distractors: ["5 + C", "x^5 + C", "0 + C"],
    hint: "La primitive d'une constante a, c'est ax + C.",
    steps: ["On cherche F telle que F'(x) = 5.", "La derivee de 5x vaut 5.", "Donc une primitive est 5x + C."]
  },
  {
    id: "prim-linear",
    expr: "2x",
    answer: "x^2 + C",
    accepted: ["x^2+c", "c+x^2"],
    distractors: ["2x^2 + C", "2 + C", "x + C"],
    hint: "Quelle fonction donne 2x quand tu la derives ?",
    steps: ["La derivee de x^2 vaut 2x.", "On ajoute la constante d'integration.", "Donc F(x) = x^2 + C."]
  },
  {
    id: "prim-power-two",
    expr: "3x^2",
    answer: "x^3 + C",
    accepted: ["x^3+c", "c+x^3"],
    distractors: ["6x + C", "3x^3 + C", "x^2 + C"],
    hint: "Augmente l'exposant de 1, puis divise par le nouvel exposant.",
    steps: ["x^2 devient x^3/3.", "Comme il y a 3x^2, le 3 se simplifie.", "Donc F(x) = x^3 + C."]
  },
  {
    id: "prim-power-four",
    expr: "4x^3",
    answer: "x^4 + C",
    accepted: ["x^4+c", "c+x^4"],
    distractors: ["12x^2 + C", "4x^4 + C", "x^3 + C"],
    hint: "La derivee de x^4 vaut 4x^3.",
    steps: ["On reconnait la derivee de x^4.", "La constante C disparait a la derivee.", "Donc F(x) = x^4 + C."]
  },
  {
    id: "prim-polynomial",
    expr: "6x + 2",
    answer: "3x^2 + 2x + C",
    accepted: ["3x^2+2x+c", "2x+3x^2+c", "c+3x^2+2x"],
    distractors: ["6x^2 + 2x + C", "3x + 2 + C", "6 + C"],
    hint: "Integre chaque terme separement.",
    steps: ["Une primitive de 6x est 3x^2.", "Une primitive de 2 est 2x.", "Donc F(x) = 3x^2 + 2x + C."]
  },
  {
    id: "prim-reciprocal",
    expr: "1 / x",
    answer: "ln(x) + C",
    accepted: ["ln(x)+c", "c+ln(x)"],
    distractors: ["1/x^2 + C", "xln(x) + C", "-1/x^2 + C"],
    hint: "C'est le cas special a connaitre par coeur.",
    steps: ["La derivee de ln(x) vaut 1/x.", "On ajoute la constante C.", "Donc F(x) = ln(x) + C."]
  },
  {
    id: "prim-exp",
    expr: "e^x",
    answer: "e^x + C",
    accepted: ["e^x+c", "e^(x)+c", "c+e^x", "c+e^(x)"],
    distractors: ["xe^x + C", "ln(x) + C", "1/e^x + C"],
    hint: "e^x garde la meme forme.",
    steps: ["La derivee de e^x vaut e^x.", "Donc une primitive de e^x est e^x + C."]
  },
  {
    id: "prim-chain-exp",
    expr: "2e^(2x)",
    answer: "e^(2x) + C",
    accepted: ["e^(2x)+c", "e^2x+c", "c+e^(2x)"],
    distractors: ["2e^(2x) + C", "e^x + C", "4e^(2x) + C"],
    hint: "La derivee de e^(2x) fait sortir un facteur 2.",
    steps: ["La derivee de e^(2x) vaut 2e^(2x).", "Donc F(x) = e^(2x) + C."]
  },
  {
    id: "prim-cos",
    expr: "cos(x)",
    answer: "sin(x) + C",
    accepted: ["sin(x)+c", "c+sin(x)"],
    distractors: ["-sin(x) + C", "cos(x) + C", "-cos(x) + C"],
    hint: "Quelle fonction a pour derivee cos(x) ?",
    steps: ["La derivee de sin(x) vaut cos(x).", "Donc F(x) = sin(x) + C."]
  },
  {
    id: "prim-sin",
    expr: "sin(x)",
    answer: "-cos(x) + C",
    accepted: ["-cos(x)+c", "c-cos(x)"],
    distractors: ["cos(x) + C", "-sin(x) + C", "tan(x) + C"],
    hint: "Attention au signe: la derivee de cos(x) vaut -sin(x).",
    steps: ["La derivee de cos(x) vaut -sin(x).", "Donc la derivee de -cos(x) vaut sin(x).", "Une primitive est -cos(x) + C."]
  },
  {
    id: "prim-chain-cos",
    expr: "3cos(3x)",
    answer: "sin(3x) + C",
    accepted: ["sin(3x)+c", "c+sin(3x)"],
    distractors: ["3sin(3x) + C", "-sin(3x) + C", "cos(3x) + C"],
    hint: "La derivee de sin(3x) vaut 3cos(3x).",
    steps: ["On reconnait la derivee de sin(3x).", "La derivee de l'interieur 3x donne le facteur 3.", "Donc F(x) = sin(3x) + C."]
  },
  {
    id: "prim-log-compose",
    expr: "2 / (2x + 1)",
    answer: "ln(2x + 1) + C",
    accepted: ["ln(2x+1)+c", "ln(2*x+1)+c", "c+ln(2x+1)", "c+ln(2*x+1)"],
    distractors: ["2ln(2x + 1) + C", "1/(2x + 1)^2 + C", "ln(x) + C"],
    hint: "Tu as la forme u'/u avec u = 2x + 1.",
    steps: ["u = 2x + 1.", "u' = 2.", "La forme u'/u donne ln(u) + C.", "Donc F(x) = ln(2x + 1) + C."]
  }
];

const questions = [
  {
    id: "base-constant",
    levels: ["base", "mixed"],
    rule: "Constante",
    expr: "7",
    answer: "0",
    accepted: ["0"],
    distractors: ["7", "1", "x"],
    hint: "Une constante n'a pas de variation.",
    steps: ["f(x) = 7 est constante.", "La pente d'une droite horizontale vaut 0.", "Donc f'(x) = 0."],
    f: () => 7,
    df: () => 0
  },
  {
    id: "base-linear",
    levels: ["base", "mixed"],
    rule: "Affine",
    expr: "5x - 3",
    answer: "5",
    accepted: ["5"],
    distractors: ["5x", "x - 3", "2"],
    hint: "Dans ax + b, la derivee est a.",
    steps: ["La derivee de 5x vaut 5.", "La derivee de -3 vaut 0.", "Donc f'(x) = 5."],
    f: x => 5 * x - 3,
    df: () => 5
  },
  {
    id: "base-power-2",
    levels: ["base", "mixed"],
    rule: "Puissance",
    expr: "x^2",
    answer: "2x",
    accepted: ["2x", "2*x"],
    distractors: ["x", "x^3", "2x^2"],
    hint: "Avec x^n, l'exposant descend.",
    steps: ["Ici n = 2.", "x^2 devient 2x^(2 - 1).", "Donc f'(x) = 2x."],
    f: x => x ** 2,
    df: x => 2 * x
  },
  {
    id: "base-power-5",
    levels: ["base", "mixed"],
    rule: "Puissance",
    expr: "3x^5",
    answer: "15x^4",
    accepted: ["15x^4", "15*x^4"],
    distractors: ["3x^4", "5x^4", "15x^5"],
    hint: "Garde le coefficient 3, puis applique la puissance.",
    steps: ["La derivee de x^5 vaut 5x^4.", "On multiplie par le coefficient 3.", "Donc f'(x) = 15x^4."],
    f: x => 3 * x ** 5,
    df: x => 15 * x ** 4
  },
  {
    id: "base-polynomial",
    levels: ["base", "mixed"],
    rule: "Somme",
    expr: "4x^3 - 2x^2 + 8",
    answer: "12x^2 - 4x",
    accepted: ["12x^2-4x", "12*x^2-4*x", "-4x+12x^2"],
    distractors: ["12x^2 - 2x", "4x^2 - 4x", "12x^3 - 4x^2"],
    hint: "Derive chaque terme et oublie la constante.",
    steps: ["(4x^3)' = 12x^2.", "(-2x^2)' = -4x.", "(8)' = 0.", "Donc f'(x) = 12x^2 - 4x."],
    f: x => 4 * x ** 3 - 2 * x ** 2 + 8,
    df: x => 12 * x ** 2 - 4 * x
  },
  {
    id: "base-reciprocal",
    levels: ["base", "mixed"],
    rule: "Puissance negative",
    expr: "1 / x",
    answer: "-1 / x^2",
    accepted: ["-1/x^2", "-x^-2", "-1*x^-2"],
    distractors: ["1/x^2", "-1/x", "ln(x)"],
    hint: "Ecris 1/x comme x^-1.",
    steps: ["1/x = x^-1.", "La derivee vaut -1 * x^-2.", "Donc f'(x) = -1/x^2."],
    f: x => x === 0 ? NaN : 1 / x,
    df: x => x === 0 ? NaN : -1 / (x ** 2)
  },
  {
    id: "chain-square-root",
    levels: ["base", "chain", "mixed"],
    rule: "Racine",
    expr: "sqrt(x)",
    answer: "1 / (2sqrt(x))",
    accepted: ["1/(2sqrt(x))", "1/(2*sqrt(x))", "1/2sqrt(x)", "1/(2racine(x))"],
    distractors: ["1/sqrt(x)", "2sqrt(x)", "x/(2sqrt(x))"],
    hint: "sqrt(x) = x^(1/2).",
    steps: ["sqrt(x) = x^(1/2).", "La derivee vaut (1/2)x^(-1/2).", "Donc f'(x) = 1/(2sqrt(x))."],
    f: x => x < 0 ? NaN : Math.sqrt(x),
    df: x => x <= 0 ? NaN : 1 / (2 * Math.sqrt(x))
  },
  {
    id: "chain-linear-power",
    levels: ["chain", "mixed"],
    rule: "Composee",
    expr: "(3x + 1)^4",
    answer: "12(3x + 1)^3",
    accepted: ["12(3x+1)^3", "12*(3x+1)^3"],
    distractors: ["4(3x + 1)^3", "12(3x + 1)^4", "(3x + 1)^3"],
    hint: "Derive l'exterieur, puis multiplie par la derivee de 3x + 1.",
    steps: ["L'exterieur u^4 devient 4u^3.", "L'interieur u = 3x + 1 a pour derivee 3.", "4 * 3 = 12, donc f'(x) = 12(3x + 1)^3."],
    f: x => (3 * x + 1) ** 4,
    df: x => 12 * (3 * x + 1) ** 3
  },
  {
    id: "chain-exp",
    levels: ["chain", "mixed"],
    rule: "Exponentielle",
    expr: "e^(2x - 1)",
    answer: "2e^(2x - 1)",
    accepted: ["2e^(2x-1)", "2*e^(2x-1)", "2exp(2x-1)", "2*exp(2x-1)"],
    distractors: ["e^(2x - 1)", "2x e^(2x - 1)", "e^2"],
    hint: "e^u reste e^u, puis tu multiplies par u'.",
    steps: ["u = 2x - 1.", "u' = 2.", "(e^u)' = u'e^u.", "Donc f'(x) = 2e^(2x - 1)."],
    f: x => Math.exp(2 * x - 1),
    df: x => 2 * Math.exp(2 * x - 1)
  },
  {
    id: "chain-log",
    levels: ["chain", "mixed"],
    rule: "Logarithme",
    expr: "ln(4x + 5)",
    answer: "4 / (4x + 5)",
    accepted: ["4/(4x+5)", "4/(4*x+5)"],
    distractors: ["1/(4x + 5)", "ln(4)", "4ln(4x + 5)"],
    hint: "Pour ln(u), la derivee est u'/u.",
    steps: ["u = 4x + 5.", "u' = 4.", "(ln u)' = u'/u.", "Donc f'(x) = 4/(4x + 5)."],
    f: x => 4 * x + 5 <= 0 ? NaN : Math.log(4 * x + 5),
    df: x => 4 * x + 5 === 0 ? NaN : 4 / (4 * x + 5)
  },
  {
    id: "chain-sin",
    levels: ["chain", "mixed"],
    rule: "Trigonometrie",
    expr: "sin(3x)",
    answer: "3cos(3x)",
    accepted: ["3cos(3x)", "3*cos(3x)"],
    distractors: ["cos(3x)", "-3sin(3x)", "3sin(3x)"],
    hint: "La derivee de sin(u), c'est u'cos(u).",
    steps: ["u = 3x.", "u' = 3.", "(sin u)' = u'cos(u).", "Donc f'(x) = 3cos(3x)."],
    f: x => Math.sin(3 * x),
    df: x => 3 * Math.cos(3 * x)
  },
  {
    id: "chain-cos",
    levels: ["chain", "mixed"],
    rule: "Trigonometrie",
    expr: "cos(2x + 1)",
    answer: "-2sin(2x + 1)",
    accepted: ["-2sin(2x+1)", "-2*sin(2x+1)"],
    distractors: ["2sin(2x + 1)", "-sin(2x + 1)", "2cos(2x + 1)"],
    hint: "La derivee de cos contient un signe moins.",
    steps: ["u = 2x + 1.", "u' = 2.", "(cos u)' = -u'sin(u).", "Donc f'(x) = -2sin(2x + 1)."],
    f: x => Math.cos(2 * x + 1),
    df: x => -2 * Math.sin(2 * x + 1)
  },
  {
    id: "product-basic",
    levels: ["product", "mixed"],
    rule: "Produit",
    expr: "(x^2 + 1)(x^3 - 2x)",
    answer: "2x(x^3 - 2x) + (x^2 + 1)(3x^2 - 2)",
    accepted: [
      "2x(x^3-2x)+(x^2+1)(3x^2-2)",
      "2*x*(x^3-2*x)+(x^2+1)*(3*x^2-2)"
    ],
    distractors: ["(2x)(3x^2 - 2)", "2x + 3x^2 - 2", "(x^2 + 1)(3x^2 - 2)"],
    hint: "Produit: u'v + uv'.",
    steps: ["u = x^2 + 1, donc u' = 2x.", "v = x^3 - 2x, donc v' = 3x^2 - 2.", "u'v + uv' donne 2x(x^3 - 2x) + (x^2 + 1)(3x^2 - 2)."],
    f: x => (x ** 2 + 1) * (x ** 3 - 2 * x),
    df: x => 2 * x * (x ** 3 - 2 * x) + (x ** 2 + 1) * (3 * x ** 2 - 2)
  },
  {
    id: "product-log",
    levels: ["product", "mixed"],
    rule: "Produit",
    expr: "x^2 ln(x)",
    answer: "2x ln(x) + x",
    accepted: ["2xln(x)+x", "2*x*ln(x)+x", "x+2xln(x)"],
    distractors: ["2x / x", "2x ln(x) + x^2", "x^2 / x"],
    hint: "Pose u = x^2 et v = ln(x).",
    steps: ["u = x^2, donc u' = 2x.", "v = ln(x), donc v' = 1/x.", "u'v + uv' = 2xln(x) + x^2*(1/x).", "Donc f'(x) = 2xln(x) + x."],
    f: x => x <= 0 ? NaN : x ** 2 * Math.log(x),
    df: x => x <= 0 ? NaN : 2 * x * Math.log(x) + x
  },
  {
    id: "quotient-basic",
    levels: ["product", "mixed"],
    rule: "Quotient",
    expr: "(x^2 + 1) / x",
    answer: "(2x*x - (x^2 + 1)) / x^2",
    accepted: ["(2x*x-(x^2+1))/x^2", "(2*x*x-(x^2+1))/x^2", "(x^2-1)/x^2", "1-1/x^2"],
    distractors: ["(2x) / 1", "(2x*x + x^2 + 1) / x^2", "2x / x^2"],
    hint: "Quotient: (u'v - uv') / v^2.",
    steps: ["u = x^2 + 1, donc u' = 2x.", "v = x, donc v' = 1.", "(u'v - uv')/v^2 = (2x*x - (x^2 + 1))/x^2."],
    f: x => x === 0 ? NaN : (x ** 2 + 1) / x,
    df: x => x === 0 ? NaN : (x ** 2 - 1) / (x ** 2)
  },
  {
    id: "quotient-chain",
    levels: ["product", "chain", "mixed"],
    rule: "Composee",
    expr: "1 / (2x - 3)",
    answer: "-2 / (2x - 3)^2",
    accepted: ["-2/(2x-3)^2", "-2/(2*x-3)^2"],
    distractors: ["1/(2x - 3)^2", "-1/(2x - 3)^2", "2/(2x - 3)"],
    hint: "Ecris comme (2x - 3)^-1.",
    steps: ["1/(2x - 3) = (2x - 3)^-1.", "L'exterieur donne -1(2x - 3)^-2.", "L'interieur a pour derivee 2.", "Donc f'(x) = -2/(2x - 3)^2."],
    f: x => 2 * x - 3 === 0 ? NaN : 1 / (2 * x - 3),
    df: x => 2 * x - 3 === 0 ? NaN : -2 / ((2 * x - 3) ** 2)
  },
  {
    id: "mixed-exp-power",
    levels: ["chain", "mixed"],
    rule: "Composee",
    expr: "e^(x^2 + 1)",
    answer: "2x e^(x^2 + 1)",
    accepted: ["2xe^(x^2+1)", "2*x*e^(x^2+1)", "2xexp(x^2+1)", "2*x*exp(x^2+1)"],
    distractors: ["e^(x^2 + 1)", "2e^(x^2 + 1)", "x^2 e^(x^2 + 1)"],
    hint: "L'interieur x^2 + 1 se derive en 2x.",
    steps: ["u = x^2 + 1.", "u' = 2x.", "(e^u)' = u'e^u.", "Donc f'(x) = 2x e^(x^2 + 1)."],
    f: x => Math.exp(x ** 2 + 1),
    df: x => 2 * x * Math.exp(x ** 2 + 1)
  }
];

const state = {
  currentLevel: "base",
  current: null,
  total: 0,
  correct: 0,
  streak: 0,
  answered: false,
  individualCurrent: null,
  individualTotal: 0,
  individualCorrect: 0,
  individualStreak: 0,
  individualAnswered: false,
  primitiveCurrent: null,
  primitiveTotal: 0,
  primitiveCorrect: 0,
  primitiveStreak: 0,
  primitiveAnswered: false,
  mistakes: [],
  mastery: {}
};

const els = {
  scoreText: document.querySelector("#scoreText"),
  streakText: document.querySelector("#streakText"),
  masteryText: document.querySelector("#masteryText"),
  mistakeCount: document.querySelector("#mistakeCount"),
  masteryBar: document.querySelector("#masteryBar"),
  questionExpr: document.querySelector("#questionExpr"),
  answerInput: document.querySelector("#answerInput"),
  checkBtn: document.querySelector("#checkBtn"),
  choiceGrid: document.querySelector("#choiceGrid"),
  hintBtn: document.querySelector("#hintBtn"),
  showBtn: document.querySelector("#showBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  feedbackBox: document.querySelector("#feedbackBox"),
  ruleBadge: document.querySelector("#ruleBadge"),
  ruleText: document.querySelector("#ruleText"),
  graphCanvas: document.querySelector("#graphCanvas"),
  formulaGrid: document.querySelector("#formulaGrid"),
  individualGrid: document.querySelector("#individualGrid"),
  individualScoreText: document.querySelector("#individualScoreText"),
  individualStreakText: document.querySelector("#individualStreakText"),
  individualExpr: document.querySelector("#individualExpr"),
  individualAnswerInput: document.querySelector("#individualAnswerInput"),
  individualCheckBtn: document.querySelector("#individualCheckBtn"),
  individualChoiceGrid: document.querySelector("#individualChoiceGrid"),
  individualHintBtn: document.querySelector("#individualHintBtn"),
  individualShowBtn: document.querySelector("#individualShowBtn"),
  individualNextBtn: document.querySelector("#individualNextBtn"),
  individualFeedbackBox: document.querySelector("#individualFeedbackBox"),
  primitiveScoreText: document.querySelector("#primitiveScoreText"),
  primitiveStreakText: document.querySelector("#primitiveStreakText"),
  primitiveExpr: document.querySelector("#primitiveExpr"),
  primitiveAnswerInput: document.querySelector("#primitiveAnswerInput"),
  primitiveCheckBtn: document.querySelector("#primitiveCheckBtn"),
  primitiveChoiceGrid: document.querySelector("#primitiveChoiceGrid"),
  primitiveHintBtn: document.querySelector("#primitiveHintBtn"),
  primitiveShowBtn: document.querySelector("#primitiveShowBtn"),
  primitiveNextBtn: document.querySelector("#primitiveNextBtn"),
  primitiveFeedbackBox: document.querySelector("#primitiveFeedbackBox"),
  primitiveFormulaGrid: document.querySelector("#primitiveFormulaGrid"),
  mistakeList: document.querySelector("#mistakeList"),
  clearMistakesBtn: document.querySelector("#clearMistakesBtn"),
  resetBtn: document.querySelector("#resetBtn")
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return;
    state.total = saved.total || 0;
    state.correct = saved.correct || 0;
    state.streak = saved.streak || 0;
    state.individualTotal = saved.individualTotal || 0;
    state.individualCorrect = saved.individualCorrect || 0;
    state.individualStreak = saved.individualStreak || 0;
    state.primitiveTotal = saved.primitiveTotal || 0;
    state.primitiveCorrect = saved.primitiveCorrect || 0;
    state.primitiveStreak = saved.primitiveStreak || 0;
    state.mistakes = Array.isArray(saved.mistakes) ? saved.mistakes : [];
    state.mastery = saved.mastery || {};
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      total: state.total,
      correct: state.correct,
      streak: state.streak,
      individualTotal: state.individualTotal,
      individualCorrect: state.individualCorrect,
      individualStreak: state.individualStreak,
      primitiveTotal: state.primitiveTotal,
      primitiveCorrect: state.primitiveCorrect,
      primitiveStreak: state.primitiveStreak,
      mistakes: state.mistakes,
      mastery: state.mastery
    })
  );
}

function normalize(value) {
  return value
    .toLowerCase()
    .replaceAll(" ", "")
    .replaceAll("\\cdot", "*")
    .replaceAll("**", "^")
    .replaceAll("racine", "sqrt")
    .replaceAll("exp", "e^")
    .replaceAll("*", "")
    .replaceAll("+-", "-");
}

function normalizePrimitive(value) {
  return normalize(value)
    .replaceAll("+k", "+c")
    .replaceAll("-k", "-c")
    .replaceAll("constante", "c");
}

function stripPrimitiveConstant(value) {
  return value.replace(/\+c$/, "").replace(/^c\+/, "");
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function getPool() {
  return questions.filter(question => question.levels.includes(state.currentLevel));
}

function nextQuestion(preferredId) {
  const pool = preferredId ? questions.filter(question => question.id === preferredId) : getPool();
  state.current = randomItem(pool.length ? pool : questions);
  state.answered = false;
  els.answerInput.value = "";
  els.feedbackBox.className = "feedback-box";
  els.feedbackBox.textContent = "Choisis une reponse ou tape la tienne pour commencer.";
  renderQuestion();
  renderScore();
}

function renderQuestion() {
  const question = state.current;
  els.questionExpr.textContent = question.expr;
  els.ruleBadge.textContent = question.rule;
  els.ruleText.textContent = getRuleTip(question.rule);
  renderChoices(question);
  drawGraph(question);
  els.answerInput.focus();
}

function renderChoices(question) {
  const options = shuffle([question.answer, ...question.distractors]).slice(0, 4);
  els.choiceGrid.innerHTML = "";
  options.forEach(option => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(option, button));
    els.choiceGrid.appendChild(button);
  });
}

function getRuleTip(rule) {
  const found = formulas.find(formula => formula.title === rule);
  return found ? found.tip : "Repere d'abord la forme de la fonction, puis applique la regle adaptee.";
}

function checkAnswer(rawAnswer, clickedButton) {
  if (!state.current || state.answered) return;

  const answer = rawAnswer ?? els.answerInput.value;
  const normalized = normalize(answer);
  const accepted = state.current.accepted.map(normalize);
  const isCorrect = accepted.includes(normalized);

  state.total += 1;
  state.answered = true;

  if (isCorrect) {
    state.correct += 1;
    state.streak += 1;
    updateMastery(state.current.rule, 1);
    els.feedbackBox.className = "feedback-box success";
    els.feedbackBox.innerHTML = `<strong>Exact.</strong> ${state.current.answer} est la bonne derivee.<br>${state.current.steps.join("<br>")}`;
  } else {
    state.streak = 0;
    updateMastery(state.current.rule, -1);
    rememberMistake(answer);
    els.feedbackBox.className = "feedback-box error";
    els.feedbackBox.innerHTML = `<strong>Pas encore.</strong> Bonne reponse: ${state.current.answer}.<br>${state.current.steps.join("<br>")}`;
  }

  markChoices(isCorrect, clickedButton);
  saveState();
  renderScore();
  renderMistakes();
}

function markChoices(isCorrect, clickedButton) {
  [...els.choiceGrid.children].forEach(button => {
    const isAnswer = normalize(button.textContent) === normalize(state.current.answer);
    if (isAnswer) button.classList.add("is-correct");
  });
  if (!isCorrect && clickedButton) {
    clickedButton.classList.add("is-wrong");
  }
}

function updateMastery(rule, delta) {
  const previous = state.mastery[rule] || 0;
  state.mastery[rule] = Math.max(0, Math.min(10, previous + delta));
}

function rememberMistake(given) {
  const existingIndex = state.mistakes.findIndex(item => item.id === state.current.id);
  const mistake = {
    id: state.current.id,
    expr: state.current.expr,
    answer: state.current.answer,
    rule: state.current.rule,
    given: given || "vide",
    date: new Date().toLocaleDateString("fr-FR")
  };

  if (existingIndex >= 0) {
    state.mistakes[existingIndex] = mistake;
  } else {
    state.mistakes.unshift(mistake);
  }

  state.mistakes = state.mistakes.slice(0, 12);
}

function showHint() {
  if (!state.current) return;
  els.feedbackBox.className = "feedback-box warn";
  els.feedbackBox.textContent = state.current.hint;
}

function showCorrection() {
  if (!state.current) return;
  els.feedbackBox.className = "feedback-box";
  els.feedbackBox.innerHTML = `<strong>Correction.</strong> ${state.current.answer}<br>${state.current.steps.join("<br>")}`;
}

function renderScore() {
  const percent = state.total ? Math.round((state.correct / state.total) * 100) : 0;
  const ruleNames = [...new Set(questions.map(question => question.rule))];
  const masteryPoints = ruleNames.reduce((sum, rule) => sum + (state.mastery[rule] || 0), 0);
  const mastery = Math.round((masteryPoints / (ruleNames.length * 10)) * 100);

  els.scoreText.textContent = `${state.correct} / ${state.total}`;
  els.streakText.textContent = state.streak;
  els.masteryText.textContent = `${mastery}%`;
  els.mistakeCount.textContent = state.mistakes.length;
  els.masteryBar.style.width = `${mastery}%`;
}

function renderFormulas() {
  els.formulaGrid.innerHTML = "";
  formulas.forEach(formula => {
    const card = document.createElement("article");
    card.className = "formula-card";
    card.innerHTML = `
      <h3>${formula.title}</h3>
      <code>${formula.rule}</code>
      <p>${formula.tip}</p>
    `;
    els.formulaGrid.appendChild(card);
  });
}

function renderIndividualDerivatives() {
  els.individualGrid.innerHTML = "";
  individualDerivatives.forEach(item => {
    const card = document.createElement("article");
    card.className = "derivative-card";
    card.innerHTML = `
      <div>
        <span class="function-label">f(x)</span>
        <code>${item.expr}</code>
      </div>
      <div>
        <span class="function-label">f'(x)</span>
        <strong>${item.derivative}</strong>
      </div>
      <p>${item.note}</p>
    `;
    els.individualGrid.appendChild(card);
  });
}

function nextIndividualQuestion() {
  state.individualCurrent = randomItem(individualTrainingQuestions);
  state.individualAnswered = false;
  els.individualAnswerInput.value = "";
  els.individualFeedbackBox.className = "feedback-box";
  els.individualFeedbackBox.textContent = "Trouve la derivee directe de la fonction.";
  renderIndividualQuestion();
  renderIndividualScore();
}

function renderIndividualQuestion() {
  const question = state.individualCurrent;
  els.individualExpr.textContent = question.expr;
  renderIndividualChoices(question);
}

function renderIndividualChoices(question) {
  const options = shuffle([question.answer, ...question.distractors]).slice(0, 4);
  els.individualChoiceGrid.innerHTML = "";
  options.forEach(option => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkIndividualAnswer(option, button));
    els.individualChoiceGrid.appendChild(button);
  });
}

function checkIndividualAnswer(rawAnswer, clickedButton) {
  if (!state.individualCurrent || state.individualAnswered) return;

  const answer = rawAnswer ?? els.individualAnswerInput.value;
  const normalized = normalize(answer);
  const accepted = state.individualCurrent.accepted.map(normalize);
  const isCorrect = accepted.includes(normalized);

  state.individualTotal += 1;
  state.individualAnswered = true;

  if (isCorrect) {
    state.individualCorrect += 1;
    state.individualStreak += 1;
    els.individualFeedbackBox.className = "feedback-box success";
    els.individualFeedbackBox.innerHTML = `<strong>Exact.</strong> ${state.individualCurrent.answer} est la bonne derivee.<br>${state.individualCurrent.steps.join("<br>")}`;
  } else {
    state.individualStreak = 0;
    els.individualFeedbackBox.className = "feedback-box error";
    els.individualFeedbackBox.innerHTML = `<strong>Pas encore.</strong> Bonne reponse: ${state.individualCurrent.answer}.<br>${state.individualCurrent.steps.join("<br>")}`;
  }

  markIndividualChoices(isCorrect, clickedButton);
  saveState();
  renderIndividualScore();
}

function markIndividualChoices(isCorrect, clickedButton) {
  [...els.individualChoiceGrid.children].forEach(button => {
    const isAnswer = normalize(button.textContent) === normalize(state.individualCurrent.answer);
    if (isAnswer) button.classList.add("is-correct");
  });
  if (!isCorrect && clickedButton) {
    clickedButton.classList.add("is-wrong");
  }
}

function showIndividualHint() {
  if (!state.individualCurrent) return;
  els.individualFeedbackBox.className = "feedback-box warn";
  els.individualFeedbackBox.textContent = state.individualCurrent.hint;
}

function showIndividualCorrection() {
  if (!state.individualCurrent) return;
  els.individualFeedbackBox.className = "feedback-box";
  els.individualFeedbackBox.innerHTML = `<strong>Correction.</strong> ${state.individualCurrent.answer}<br>${state.individualCurrent.steps.join("<br>")}`;
}

function renderIndividualScore() {
  els.individualScoreText.textContent = `${state.individualCorrect} / ${state.individualTotal}`;
  els.individualStreakText.textContent = state.individualStreak;
}

function renderPrimitiveFormulas() {
  els.primitiveFormulaGrid.innerHTML = "";
  primitiveFormulas.forEach(formula => {
    const card = document.createElement("article");
    card.className = "formula-card primitive-rule-card";
    card.innerHTML = `
      <h3>${formula.title}</h3>
      <code>${formula.rule}</code>
      <p>${formula.tip}</p>
    `;
    els.primitiveFormulaGrid.appendChild(card);
  });
}

function nextPrimitiveQuestion() {
  state.primitiveCurrent = randomItem(primitiveQuestions);
  state.primitiveAnswered = false;
  els.primitiveAnswerInput.value = "";
  els.primitiveFeedbackBox.className = "feedback-box";
  els.primitiveFeedbackBox.textContent = "Trouve une fonction dont la derivee redonne f(x).";
  renderPrimitiveQuestion();
  renderPrimitiveScore();
}

function renderPrimitiveQuestion() {
  const question = state.primitiveCurrent;
  els.primitiveExpr.textContent = question.expr;
  renderPrimitiveChoices(question);
  els.primitiveAnswerInput.focus();
}

function renderPrimitiveChoices(question) {
  const options = shuffle([question.answer, ...question.distractors]).slice(0, 4);
  els.primitiveChoiceGrid.innerHTML = "";
  options.forEach(option => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => checkPrimitiveAnswer(option, button));
    els.primitiveChoiceGrid.appendChild(button);
  });
}

function checkPrimitiveAnswer(rawAnswer, clickedButton) {
  if (!state.primitiveCurrent || state.primitiveAnswered) return;

  const answer = rawAnswer ?? els.primitiveAnswerInput.value;
  const normalized = normalizePrimitive(answer);
  const accepted = state.primitiveCurrent.accepted.map(normalizePrimitive);
  const isCorrect = accepted.includes(normalized);
  const withoutConstant = stripPrimitiveConstant(normalized);
  const acceptedWithoutConstant = accepted.map(stripPrimitiveConstant);
  const onlyMissingConstant = !isCorrect && acceptedWithoutConstant.includes(withoutConstant);

  state.primitiveTotal += 1;
  state.primitiveAnswered = true;

  if (isCorrect) {
    state.primitiveCorrect += 1;
    state.primitiveStreak += 1;
    els.primitiveFeedbackBox.className = "feedback-box success";
    els.primitiveFeedbackBox.innerHTML = `<strong>Exact.</strong> ${state.primitiveCurrent.answer} est une primitive correcte.<br>${state.primitiveCurrent.steps.join("<br>")}`;
  } else {
    state.primitiveStreak = 0;
    els.primitiveFeedbackBox.className = onlyMissingConstant ? "feedback-box warn" : "feedback-box error";
    const lead = onlyMissingConstant ? "Presque: il manque la constante + C." : `Pas encore. Bonne reponse: ${state.primitiveCurrent.answer}.`;
    els.primitiveFeedbackBox.innerHTML = `<strong>${lead}</strong><br>${state.primitiveCurrent.steps.join("<br>")}`;
  }

  markPrimitiveChoices(isCorrect, clickedButton);
  saveState();
  renderPrimitiveScore();
}

function markPrimitiveChoices(isCorrect, clickedButton) {
  [...els.primitiveChoiceGrid.children].forEach(button => {
    const isAnswer = normalizePrimitive(button.textContent) === normalizePrimitive(state.primitiveCurrent.answer);
    if (isAnswer) button.classList.add("is-correct");
  });
  if (!isCorrect && clickedButton) {
    clickedButton.classList.add("is-wrong");
  }
}

function showPrimitiveHint() {
  if (!state.primitiveCurrent) return;
  els.primitiveFeedbackBox.className = "feedback-box warn";
  els.primitiveFeedbackBox.textContent = state.primitiveCurrent.hint;
}

function showPrimitiveCorrection() {
  if (!state.primitiveCurrent) return;
  els.primitiveFeedbackBox.className = "feedback-box";
  els.primitiveFeedbackBox.innerHTML = `<strong>Correction.</strong> ${state.primitiveCurrent.answer}<br>${state.primitiveCurrent.steps.join("<br>")}`;
}

function renderPrimitiveScore() {
  els.primitiveScoreText.textContent = `${state.primitiveCorrect} / ${state.primitiveTotal}`;
  els.primitiveStreakText.textContent = state.primitiveStreak;
}

function renderMistakes() {
  els.mistakeList.innerHTML = "";

  if (!state.mistakes.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "Aucune erreur pour le moment. Des que tu rates une question, elle revient ici pour revision.";
    els.mistakeList.appendChild(empty);
    return;
  }

  state.mistakes.forEach(item => {
    const row = document.createElement("article");
    row.className = "mistake-item";
    row.innerHTML = `
      <div>
        <h3>${item.expr}</h3>
        <p>Regle: ${item.rule} | Ta reponse: ${item.given} | Correction: ${item.answer} | ${item.date}</p>
      </div>
      <button class="secondary-button" type="button" data-retry="${item.id}">Refaire</button>
    `;
    els.mistakeList.appendChild(row);
  });

  els.mistakeList.querySelectorAll("[data-retry]").forEach(button => {
    button.addEventListener("click", () => {
      switchTab("train");
      nextQuestion(button.dataset.retry);
    });
  });
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-button").forEach(button => {
    button.classList.toggle("is-active", button.dataset.tab === tabName);
  });

  document.querySelectorAll(".tab-view").forEach(panel => {
    panel.classList.remove("is-visible");
  });

  document.querySelector(`#${tabName}Panel`).classList.add("is-visible");
}

function drawGraph(question) {
  const canvas = els.graphCanvas;
  const context = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  context.clearRect(0, 0, width, height);

  context.fillStyle = "#fbfcf8";
  context.fillRect(0, 0, width, height);

  const samples = [];
  for (let i = 0; i <= 160; i += 1) {
    const x = -3 + (6 * i) / 160;
    const y1 = safeValue(question.f(x));
    const y2 = safeValue(question.df(x));
    samples.push({ x, y1, y2 });
  }

  const values = samples.flatMap(point => [point.y1, point.y2]).filter(Number.isFinite);
  const limit = Math.max(3, Math.min(30, Math.max(...values.map(value => Math.abs(value))) || 3));

  const toScreenX = x => ((x + 3) / 6) * width;
  const toScreenY = y => height / 2 - (y / limit) * (height * 0.42);

  drawGrid(context, width, height, toScreenX, toScreenY);
  drawCurve(context, samples, point => point.y1, "#2868c7", toScreenX, toScreenY);
  drawCurve(context, samples, point => point.y2, "#1f8a5b", toScreenX, toScreenY);
}

function safeValue(value) {
  if (!Number.isFinite(value) || Math.abs(value) > 1000) return NaN;
  return value;
}

function drawGrid(context, width, height, toScreenX, toScreenY) {
  context.strokeStyle = "#d8ded8";
  context.lineWidth = 1;

  for (let x = -3; x <= 3; x += 1) {
    context.beginPath();
    context.moveTo(toScreenX(x), 0);
    context.lineTo(toScreenX(x), height);
    context.stroke();
  }

  for (let y = -3; y <= 3; y += 1) {
    context.beginPath();
    context.moveTo(0, toScreenY(y));
    context.lineTo(width, toScreenY(y));
    context.stroke();
  }

  context.strokeStyle = "#88928d";
  context.lineWidth = 1.5;
  context.beginPath();
  context.moveTo(0, toScreenY(0));
  context.lineTo(width, toScreenY(0));
  context.moveTo(toScreenX(0), 0);
  context.lineTo(toScreenX(0), height);
  context.stroke();
}

function drawCurve(context, samples, selector, color, toScreenX, toScreenY) {
  context.strokeStyle = color;
  context.lineWidth = 3;
  context.beginPath();
  let drawing = false;

  samples.forEach(point => {
    const y = selector(point);
    if (!Number.isFinite(y)) {
      drawing = false;
      return;
    }

    const sx = toScreenX(point.x);
    const sy = toScreenY(y);
    if (!drawing) {
      context.moveTo(sx, sy);
      drawing = true;
    } else {
      context.lineTo(sx, sy);
    }
  });

  context.stroke();
}

function resetAll() {
  state.total = 0;
  state.correct = 0;
  state.streak = 0;
  state.individualTotal = 0;
  state.individualCorrect = 0;
  state.individualStreak = 0;
  state.primitiveTotal = 0;
  state.primitiveCorrect = 0;
  state.primitiveStreak = 0;
  state.mistakes = [];
  state.mastery = {};
  saveState();
  renderScore();
  renderIndividualScore();
  renderPrimitiveScore();
  renderMistakes();
  nextQuestion();
  nextIndividualQuestion();
  nextPrimitiveQuestion();
}

function bindEvents() {
  els.checkBtn.addEventListener("click", () => checkAnswer());
  els.answerInput.addEventListener("keydown", event => {
    if (event.key === "Enter") checkAnswer();
  });
  els.hintBtn.addEventListener("click", showHint);
  els.showBtn.addEventListener("click", showCorrection);
  els.nextBtn.addEventListener("click", () => nextQuestion());
  els.individualCheckBtn.addEventListener("click", () => checkIndividualAnswer());
  els.individualAnswerInput.addEventListener("keydown", event => {
    if (event.key === "Enter") checkIndividualAnswer();
  });
  els.individualHintBtn.addEventListener("click", showIndividualHint);
  els.individualShowBtn.addEventListener("click", showIndividualCorrection);
  els.individualNextBtn.addEventListener("click", () => nextIndividualQuestion());
  els.primitiveCheckBtn.addEventListener("click", () => checkPrimitiveAnswer());
  els.primitiveAnswerInput.addEventListener("keydown", event => {
    if (event.key === "Enter") checkPrimitiveAnswer();
  });
  els.primitiveHintBtn.addEventListener("click", showPrimitiveHint);
  els.primitiveShowBtn.addEventListener("click", showPrimitiveCorrection);
  els.primitiveNextBtn.addEventListener("click", () => nextPrimitiveQuestion());
  els.clearMistakesBtn.addEventListener("click", () => {
    state.mistakes = [];
    saveState();
    renderScore();
    renderMistakes();
  });
  els.resetBtn.addEventListener("click", resetAll);

  document.querySelectorAll(".tab-button").forEach(button => {
    button.addEventListener("click", () => switchTab(button.dataset.tab));
  });

  document.querySelectorAll("[data-level]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-level]").forEach(levelButton => {
        levelButton.classList.remove("is-active");
      });
      button.classList.add("is-active");
      state.currentLevel = button.dataset.level;
      nextQuestion();
    });
  });
}

loadState();
bindEvents();
renderFormulas();
renderIndividualDerivatives();
nextIndividualQuestion();
renderPrimitiveFormulas();
renderMistakes();
nextQuestion();
nextPrimitiveQuestion();
