/** Salles retenues. `rune` : le compilateur ajoute un passage secret. `fragile` : nombre de dalles à fragiliser sans changer l'optimum. */
export interface Src { w: number; rows: string; rune?: boolean; fragile?: number; force?: string }
const S = (w: number, rows: string, o: Partial<Src> = {}): Src => ({ w, rows, ...o });
export const CAMPAIGN: Src[] = [
  S(1, `@ . Dr E / . . # # / . .+b Pr . / . . . .`),
  S(1, `. . . . . / . . . Pr . / . # .+b . . / @ . . . . / # . Dr # . / ~ # E # #`),
  S(1, `_ _ # . . Lr / # # # .+b . # / . Lr . . Pb . / . . . . @ ~ / # # Lr # Db # / _ # # E Dr .`),
  S(2, `K # . @ # / . . .+b # E / . . . X . / . . .+b . # / . . . . #`),
  S(2, `. . # # # # / K .+b . . . @ / Pr . . .+b . . / # # Pr . . # / _ # # . . Dr / _ _ # . # E`),
  S(2, `K # . . . # / Db . Pr . K . / . Pb . .+b # @ / . . . . Dr # / # . . # X # / # . # . X . / # # # . . E`),
  S(3, `. . . . . / . ~ . # . / . . .+b . . / ~ . @ . # / . . . ~ E`, { fragile: 6 }),
  S(3, `_ # # # . . / # # . # . . / . # . . # @ / . .+b ^ . .+b . / . . . . ^ ~ / ~ . . . # E`, { fragile: 6, rune: true }),
  S(3, `. # . . f # / . .+b K .+b . . / K . # . X ~ / . . @ f ~ # / . # . # . . / ~ . . . ~ E / . . # # ~ ~`, { fragile: 6 }),
  S(4, `@ . * # . / # # *+b . . / . * . *+b * / # * . *+b . / * . *+b . . / E # * * *`),
  S(4, `* * *+b . * # / . # . *+b * * / . . # . *+b * / * . # # * # / # @ . . *+b # / E * * # * * / # * . * . *`),
  S(4, `Dr . *+b * . . / * * . # * @ / Pr *+b * ~ * # / . . * * *+b . / . * * ~ # # / Dr *+b . # . E / # . *+b * * .`),
  S(5, `# . # . c< / . .+b . . c> / . @ c> . Pr / . # cv c< # / . . Dr .+b . / # . # E #`),
  S(5, `c< . . .+b . . / . .+b . . # . / . # # .+b . . / cvr . . @ # . / c> . c> # . # / # # cvr . . . / # . . # . E`),
  S(5, `. cvb . ~ Lb # / c>b .+b c>r Lb . Lb / Lb Pr @ . . ~ / . . c>b c>r . . / ~ Lb . . # # / . . . . c<r # / . . # . Dr E`),
  S(6, `# . . t1 Pr / . # # # .+b / . . . . t1 / @ . # Dr .+b / # # E . .`),
  S(6, `. t1 . t2 # # / . . . t1 . # / ~ .+b Dr . Pr # / . . # . t2 . / . @ . . # . / # . # # E Dr / ~ . # . . .`, { rune: true }),
  S(6, `. . . # . . / t2 .+b ~ @ . . / . . t1 Dr Pr .+b / . . # . t1 Dr / . # . . . t2 / . . . # # ~ / # # . # # E`),
  S(7, `l> . . M/ . / . . . . . / . . .+b Rr . / @ . . . . / # # . # . / # E Dr . .`),
  S(7, `l> . . . M/ . / # . . . . . / . .+b . .+\\ .+\\ . / @ # .+\\ . . # / # . . . Rr . / # # . # # # / . E Dr # . .`),
  S(7, `. # # l> M/ # / . Dr! . .+b . . / . . # . . . / . .+/ . # Rr . / # @ # # # . / l> . . . M/ # / # Db .+/ . Rb # / . Dr .+\\ # # # / E # . # _ _`),
  S(8, `# . . . . / # . . . . / # I Br @ # / . . Dr! # E / . . . . Dr`),
  S(8, `. . . . . . / . I . . . . / . # . # . . / . . . # . . / . . Pr Br! # # / . @ .+b .+b . . / # # Br! Dr! # E / _ # . # # #`),
  S(8, `. # . . # . / . . Db . . . / . # .+b . . . / . . . . # . / I . Bb! # # # / # # . # @ . / # # . . Pb # / . . . # Db! E`),
  S(9, `e3 Pr . . # / . . . . . / # # # @ . / . E # . . / . . Dr . #`),
  S(9, `. e3 Pr . . . / # . . . # . / E # # # . . / Dr # @ . . # / . . . . . .`, { rune: true }),
  S(9, `Lb # # . # . / . . # . . . / Lb . # Pr e4 Lb / # Dr Pb . # # / . . @ Db E #`),
  S(10, `. @ . . . / . . . .+m Pr / .+m . # . Pr / . # E Dr . / . # # # .`),
  S(10, `. . . ~ . . / .+b .+m . .+b . * / @ ~ Pr Dr .+b f / . . # # . K / ~ # # . .+m # / t1 . . t1 # . / # . . .+m X E`),
  S(10, `.+m # # # # # / . . Dr! # I # / . . Pr @ Dr . / . . # f .+b * / # # E # Dr! . / . . Dr! . Dr . / # # # ~ * .`),
];
export const SECRET: Src[] = [
  S(3, `# . # # # E / . @ . # # ~ / . # # . . f+b / . . . . f+b . / . K # # . . / . K . . .+b X / . . . . . ~`, { fragile: 4 }),
  S(6, `. . # . . t1 / Pr .+b # . # . / . . @ # ~ ~ / t2 . .+b t2 Dr .+b / . . # # . t1 / . . ~ # # ~ / . . # # # E`),
  S(9, `Lb e4 Pr Pb # Lb / # . . . Dr . / # # # . # Lb / # # . . # # / # . @ Dr! Db E`),
];
/** Petites scènes de l'accueil : jamais une solution de la campagne. */
export const DEMOS: string[] = [
  `. . . . # / . .+b . Pr # / @ . . . Dr / . . . # E`, `K . . . # / . .+b . Pr . / @ . . . X / . # Dr # . / . . . . E`, `. f . . . / f .+b ~ f . / @ f . . f / . . f . E`,
  `. * * * # / * *+b * * . / @ * * . * / . * # * * / # * * * E`, `. . . . . / . .+b c> c> cv / @ . . # Pr / . . . . . / # E Dr . #`, `. t1 # . Pr / . . # . .+b / @ . # . t1 / # # # Dr # / # E . . #`,
  `l> . . M/ . / . . . . . / @ . . Rr . / # Dr # # # / . . . E #`, `. . I . . / . . . . . / # Dr! # Dr # / @ . # . . / . . # . E`, `. e3 . . Pr / . . . . . / @ . # . . / # # # Dr # / # E . . #`, `. . . . . / . .+m . Pr . / @ . . . . / # # Dr # # / . . . E .`,
];
