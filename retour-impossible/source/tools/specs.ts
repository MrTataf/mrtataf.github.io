import type { Spec } from '../src/generator/generator';
type P = Partial<Spec> & Pick<Spec, 'base' | 'palette'>;
const box = (s: string) => s.trim().split('\n').map(r => r.trim().split(/\s+/).join(' '));
export const SPECS: Record<string, P> = {
  w1b: { min: 9, max: 14, maxEnt: 4, base: box(`
    . . . . .
    . .+b . Pr .
    . . . . .
    @ . .+b . .
    # # Dr # #
    # . E . #`), palette: ['.', '#', '.+b', 'Pr', 'Dr', '~'], keep: { P: 1, D: 1, '+b': 1 } },
  w1c: { min: 12, max: 20, maxEnt: 6, base: box(`
    . . . . . .
    . .+b . Lr . .
    . . . . .+b .
    @ . Pb . . .
    # Dr # # Db #
    . . . . . E`), palette: ['.', '#', '.+b', 'Pb', 'Db', 'Lr', 'Dr', 'Dr!', '~'], keep: { L: 1, P: 1, D: 2, '+b': 1 } },
  w1m: { min: 14, max: 26, maxEnt: 5, base: box(`
    . . . . . .
    . .+m . . . .
    . . . Pr . .
    @ . . . . .
    # # Dr # # #
    . . . . E .`), palette: ['.', '#', '.+m', '.+m', '~', 'Pr', 'Dr'], keep: { '+m': 1, P: 1, D: 1 } },
  w2b: { min: 14, max: 22, maxEnt: 8, base: box(`
    K . . . . .
    . .+b . Pr . .
    . . . . .+b .
    @ . . . . .
    # Dr # # X #
    . . . . . E`), palette: ['.', '#', '.+b', 'Pr', 'Dr', 'K', 'X', 'Dr!'], keep: { K: 1, X: 1, P: 1, D: 1 } },
  w2c: { min: 24, max: 40, maxEnt: 12, base: box(`
    K . . . . K
    . .+b . Pr . .
    . . Pb . .+b .
    @ . . . . .
    # Dr # # X #
    . . Db . X .
    . . . . E .`), palette: ['.', '#', '.+b', 'Pr', 'Dr', 'K', 'X', 'Pb', 'Db', 'Bb'], keep: { K: 2, X: 2, P: 2, D: 2 } },
  w3b: { hold: 'f', min: 14, max: 24, maxEnt: 14, base: box(`
    . f . . f .
    . .+b . f . .
    f . ~ . f .
    @ . . f . .
    . f . ~ . .
    . . f . . E`), palette: ['.', '#', 'f', 'f', 'f', '~', '.+b', '>', '<', '^', 'v'], keep: { f: 5, '+b': 1 } },
  w3c: { hold: 'f', min: 24, max: 40, maxEnt: 16, base: box(`
    . f . . f .
    . .+b K f . .
    f . ~ . f .
    @ . > f . .
    . f . ~ X .
    . . f . . E
    . . . . . .`), palette: ['.', '#', 'f', 'f', '~', '.+b', '>', '<', '^', 'v', 'K', 'X', 'f+b'], keep: { f: 4, K: 1, X: 1, '+b': 1 } },
  w4b: { min: 12, max: 24, maxEnt: 6, base: box(`
    . * * * * *
    * * # * * *
    * *+b * . * #
    @ * * * * *
    # * * * *+b *
    * . . * # *
    * * * * E *`), palette: ['*', '*', '#', '#', '*+b', '.'], keep: { '*': 18, '+b': 1 } },
  w4c: { min: 18, max: 32, maxEnt: 9, base: box(`
    . * . . * .
    * . * Pr * .
    . *+b * . * *
    @ . . * . *
    * . * . *+b *
    # Dr # # # #
    * . * * * E`), palette: ['*', '*', '#', '*+b', '.', 'Pr', 'Dr', 'f', '~'], keep: { '*': 16, P: 1, D: 1, '+b': 1 } },
  w5b: { hold: 'c', min: 14, max: 24, maxEnt: 10, base: box(`
    . . . . . .
    . .+b . . . .
    . c>r c>r c>r . .
    @ . . . Pr .
    . . . .+b . .
    # cvr # # # #
    . . . . . E`), palette: ['.', '#', '.+b', 'Pr', 'c>r', 'c<r', 'c^r', 'cvr', 'c>', 'c<'], keep: { c: 4, P: 1, '+b': 1 } },
  w5c: { hold: 'c', min: 20, max: 36, maxEnt: 14, base: box(`
    . . . . . .
    . .+b . Lb . .
    . c>r c>r c>r . .
    @ . . . Pr .
    . . . .+b . .
    # cvb # # Dr #
    . . . . . E`), palette: ['.', '#', '.+b', 'Pr', 'Dr', 'Lb', 'c>r', 'c<r', 'c^b', 'cvb', 'c>b', 'c<b', '~'], keep: { c: 5, P: 1, L: 1, '+b': 1 } },
  w6b: { min: 14, max: 24, maxEnt: 9, base: box(`
    . t1 . # . .
    . .+b . # t1 .
    . . . # Pr .
    @ . . # . .
    . t2 . # . t2
    . . . # # Dr
    . . . # . E`), palette: ['.', '#', '.+b', 'Pr', 'Dr', '~'], keep: { t: 4, P: 1, D: 1, '+b': 1 } },
  w6c: { min: 20, max: 38, maxEnt: 13, base: box(`
    . t1 . # . t3
    . .+b . # t1 .
    . . . # . Pr
    @ . . # . .
    . t2 . # . t2
    # # # # # Dr
    . t3 . . E .`), palette: ['.', '#', '.+b', 'Pr', 'Dr', '~', 'f', '.+m', 'Pr', 'Dr!'], keep: { t: 6, P: 1, D: 1 } },
  w7b: { limit: 8000, min: 12, max: 22, maxEnt: 9, base: box(`
    l> . . . M/ .
    . . . .+b . .
    . M/ . . . .
    @ . . . . .
    . . .+/ . Rr .
    # # Dr # # #
    . . . . . E`), palette: ['.', '#', '.+b', 'M/', '.+/', '.+\\', 'Dr'], keep: { l: 1, R: 1, D: 1, M: 1 } },
  w7c: { limit: 8000, min: 18, max: 36, maxEnt: 14, base: box(`
    l> . . . M/ .
    . . . .+b . .
    . M/ . . . .
    @ . . . Rr .
    # # Dr # # #
    l> . . . M/ .
    . . .+/ . Rb .
    # Db # # # #
    . . . . . E`), palette: ['.', '#', '.+b', 'M/', '.+/', '.+\\', 'Dr', 'Db', 'Dr!'], keep: { l: 1, R: 2, D: 2, '+': 1 } },
  w8b: { min: 16, max: 26, maxEnt: 10, base: box(`
    . . . . . .
    . .+b . I . .
    . . . . . .
    # Dr! # # Dr #
    @ . . . . .
    . . Pr . .+b .
    # # # Dr # #
    . . . . . E`), palette: ['.', '#', '.+b', 'I', 'Dr', 'Dr!', 'Br', 'Br!', 'Pr'], keep: { I: 1, 'D': 2 } },
  w8c: { min: 20, max: 36, maxEnt: 14, base: box(`
    . . . . . .
    . .+b . I . .
    . . Pb . . .
    # Dr! # # Db! #
    @ . . . . .
    . . Pr . .+b .
    # # # Dr # #
    . . Db . . E`), palette: ['.', '#', '.+b', 'I', 'Dr', 'Dr!', 'Br', 'Bb!', 'Pr', 'Db', 'Db!', 'Pb'], keep: { I: 1, D: 3, P: 2 } },
  w9b: { min: 16, max: 28, maxEnt: 8, limit: 9000, base: box(`
    . e3 . . Pr .
    . . # . . .
    @ . # . . .
    # # # Dr # #
    # E . . . #`), palette: ['.', '#', '#', 'Pr', 'Dr', 'Dr', 'Pb', 'Db'], keep: { e: 1, P: 1, D: 1 } },
  w9c: { min: 20, max: 40, maxEnt: 10, limit: 9000, base: box(`
    . e4 . . Pr .
    . . # . . .
    @ . # . . Lb
    # # # Dr # #
    . . . . Db E`), palette: ['.', '#', '#', 'Pr', 'Dr', 'Dr', 'Pb', 'Db', '.+b', 'Lb', 'Dr!', 'f'], keep: { e: 1, P: 1, D: 2 } },
  w10a: { limit: 9000, min: 22, max: 34, maxEnt: 13, base: box(`
    . . . f . K
    . .+m . . . .
    . . Pr . .+b .
    @ . . . . .
    # Dr # # X #
    t1 . . . # .
    . t1 . . . E`), palette: ['.', '#', '.+b', '.+m', 'Pr', 'Dr', 'K', 'X', 'f', '~', '*', 'Dr!'], keep: { '+m': 1, K: 1, X: 1, P: 1, D: 1, t: 2 } },
  w10b: { min: 24, max: 44, maxEnt: 15, base: box(`
    . . * * . .
    . .+b * * I .
    . . Pr c> . .
    @ . . . .+b .
    # Dr # # Dr! #
    . . f f . .
    . . . . . E`), palette: ['.', '#', '.+b', '.+m', 'Pr', 'Dr', 'Dr!', 'I', 'f', '~', '*', 'Br', 'c>r', 'c<r'], keep: { I: 1, P: 1, D: 2, '*': 2, f: 1, '+': 1 } },
  w10c: { min: 24, max: 46, maxEnt: 13, limit: 9000, base: box(`
    . e4 . . Pr
    . .+m # . .
    @ . # . I
    # # # Dr #
    . . . . .
    E Dr! . . .`), palette: ['.', '#', '#', 'Pr', 'Dr', 'Dr!', '.+m', 'I', 'f', 'K', 'X', '~'], keep: { e: 1, P: 1, D: 2, '+m': 1, I: 1 } },
  w2a: { min: 9, max: 14, maxEnt: 4, base: box(`
 . K . . #
 . .+b . Pr #
 @ . . . #
 # Dr # X #
 . . . . E
`), palette: ['.', '#', '#', '.+b', 'Pr', 'Dr', 'K', 'X'], keep: { K: 1, X: 1 } },
  w3a: { hold: 'f', min: 9, max: 15, maxEnt: 8, base: box(`
 . f . f .
 f . # . f
 @ f . f .
 . . ~ . f
 # f . . E
`), palette: ['.', '#', 'f', 'f', '~', '.+b'], keep: { f: 5 } },
  w4a: { min: 7, max: 12, maxEnt: 4, base: box(`
    * * * * #
    * # * * *
    @ * * . *
    # * # * *
    * * . * *
    # * * * E`), palette: ['*', '*', '#', '.', '*+b'], keep: { '*': 12 } },
  w5a: { hold: 'c', min: 9, max: 15, maxEnt: 9, base: box(`
 . . . . .
 . .+b c> c> .
 @ . # cv Pr
 . . . . .
 # # Dr # #
 # . E . #
`), palette: ['.', '#', '.+b', 'c>', 'c<', 'cv', 'c^', 'Pr'], keep: { c: 4, P: 1, D: 1 } },
  w6a: { min: 9, max: 15, maxEnt: 6, base: box(`
    . t1 # . Pr
    . . # . .+b
    @ . # . t1
    # # # Dr #
    . . E . #`), palette: ['.', '#', '.+b', 'Pr', 'Dr'], keep: { t: 2, P: 1, D: 1 } },
  w7a: { min: 8, max: 14, maxEnt: 6, base: box(`
 l> . . M/ .
 . . . . .
 @ . . Rr .
 . . . . .
 # Dr # # #
 . . . E #
`), palette: ['.', '#', '.+b', 'Dr'], keep: { l: 1, R: 1, M: 1, D: 1 } },
  w8a: { min: 9, max: 16, maxEnt: 6, base: box(`
 . . I . .
 . . . . .
 # Dr! # Dr #
 @ . # . .
 . . # . E
`), palette: ['.', '#', 'Dr', 'Dr!', 'I', 'Br', 'Br!'], keep: { I: 1, D: 2 } },
  w9a: { min: 10, max: 17, maxEnt: 4, base: box(`
 . e3 . . Pr
 . . # . .
 @ . # . .
 # # # Dr #
 # E . . #
`), palette: ['.', '#', '#', '.'], keep: { e: 1, P: 1, D: 1 } },
  w10m: { min: 12, max: 20, maxEnt: 4, base: box(`
    . . . . .
    . .+m . Pr .
    @ . . . .
    # # Dr # #
    . . . E .`), palette: ['.', '#', '#', '.+m', 'Pr', 'Dr', '~'], keep: { '+m': 1, P: 1, D: 1 } },
};
