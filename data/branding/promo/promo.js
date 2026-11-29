const CUTS = {
  short: [
    ['hook', 4.2],
    ['play', 8.1],
    ['games', 4.3],
    ['features', 3.8],
    ['finale', 5.1],
  ],
  long: [
    ['hook', 4.2],
    ['play', 8.1],
    ['duel', 12.7],
    ['auction', 11.9],
    ['chain', 10.6],
    ['games', 4.5],
    ['finale', 7],
  ],
  'quiz-grid': [
    ['qgrid', 14],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'quiz-higher': [
    ['qhigher', 17.2],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'quiz-top': [
    ['qtop', 16],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'quiz-auction': [
    ['qauction', 15.5],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'quiz-duel': [
    ['qduel', 21],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'quiz-career': [
    ['qcareer', 18.4],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'quiz-chain': [
    ['qchain', 18.6],
    ['friend', 3.6],
    ['finale', 5.1],
  ],
  'reel-shirts': [
    ['shirts', 16.4],
    ['signature', 3],
  ],
  'reel-pick': [
    ['pick', 25.2],
    ['signature', 3],
  ],
  'reel-who': [
    ['qwho', 18.8],
    ['signature', 3],
  ],
  'reel-outro': [['signature', 3]],
  'reel-count': [
    ['qcount', 17.4],
    ['signature', 3],
  ],
  'reel-verdict': [
    ['trio', 22.4],
    ['signature', 3],
  ],
  'reel-former': [
    ['crossover', 22],
    ['signature', 3],
  ],
  'reel-scorers': [
    ['scorers', 19],
    ['signature', 3],
  ],
  'promo-xox': [
    ['qxox', 12],
    ['finale', 5.1],
  ],
};
const NEVER = 9999;
const TYPED_HOLD = 0.25;
const SHIELD = 'M8 6 H92 V58 C92 86 72 100 50 108 C28 100 8 86 8 58 Z';
const CLUBS = [
  {
    code: 'GS',
    stroke: '#A90432',
    fields: '<rect width="100" height="112" fill="#FDB912"/><rect x="50" width="50" height="112" fill="#A90432"/>',
  },
  { code: 'RMA', stroke: '#FEBE10', fields: '<rect width="100" height="112" fill="#FFFFFF"/>' },
  { code: 'FCB', stroke: '#0066B2', fields: '<rect width="100" height="112" fill="#DC052D"/>' },
];
const FOOTBALLERS = {
  turan: { id: 487459, name: 'Arda Turan', short: 'Turan', position: 'FW' },
  taffarel: { id: 295891, name: 'Cláudio Taffarel', short: 'Taffarel', position: 'GK' },
  carlos: { id: 429039, name: 'Roberto Carlos', short: 'Carlos', position: 'DF' },
  zidane: { id: 1835, name: 'Zinédine Zidane', short: 'Zidane', position: 'MF' },
  ribery: { id: 1918, name: 'Franck Ribéry', short: 'Ribéry', position: 'FW' },
  etoo: { id: 1255625, name: 'Samuel Eto’o', short: 'Eto’o', position: 'FW' },
  drogba: { id: 48892, name: 'Didier Drogba', short: 'Drogba', position: 'FW' },
  icardi: { id: 136986, name: 'Mauro Icardi', short: 'Icardi', position: 'FW' },
  osimhen: { id: 25253293, name: 'Victor Osimhen', short: 'Osimhen', position: 'FW' },
  alex: { id: 507815, name: 'Alex', short: 'Alex', position: 'MF' },
  sneijder: { id: 124086, name: 'Wesley Sneijder', short: 'Sneijder', position: 'MF' },
  muslera: { id: 203749, name: 'Fernando Muslera', short: 'Muslera', position: 'GK' },
  gomez: { id: 45766, name: 'Mario Gómez', short: 'Gómez', position: 'FW' },
  dzeko: { id: 153786, name: 'Edin Džeko', short: 'Džeko', position: 'FW' },
  guler: { id: 108159340, name: 'Arda Güler', short: 'Güler', position: 'MF' },
  mbappe: { id: 21621995, name: 'Kylian Mbappé', short: 'Mbappé', position: 'FW' },
  messi: { id: 615, name: 'Lionel Messi', short: 'Messi', position: 'FW' },
  tosun: { id: 377432, name: 'Cenk Tosun', short: 'Tosun', position: 'FW' },
  burak: { id: 18765, name: 'Burak Yılmaz', short: 'Burak', position: 'FW' },
  hagi: { id: 189892, name: 'Gheorghe Hagi', short: 'Hagi', position: 'MF' },
  quaresma: { id: 188241, name: 'Ricardo Quaresma', short: 'Quaresma', position: 'FW' },
  salah: { id: 1354960, name: 'Mohamed Salah', short: 'Salah', position: 'FW' },
  tekke: { id: 559158, name: 'Fatih Tekke', short: 'Tekke', position: 'FW' },
  vlahovic: { id: 23762815, name: 'Dušan Vlahović', short: 'Vlahović', position: 'FW' },
  kuyt: { id: 294214, name: 'Dirk Kuyt', short: 'Kuyt', position: 'FW' },
  meireles: { id: 175296, name: 'Raúl Meireles', short: 'Meireles', position: 'MF' },
  skrtel: { id: 192913, name: 'Martin Škrtel', short: 'Škrtel', position: 'DF' },
  moses: { id: 295637, name: 'Victor Moses', short: 'Moses', position: 'MF' },
  yakin: { id: 122346, name: 'Hakan Yakın', short: 'Yakın', position: 'FW' },
  meira: { id: 310206, name: 'Fernando Meira', short: 'Meira', position: 'DF' },
  kabak: { id: 53280628, name: 'Ozan Kabak', short: 'Kabak', position: 'DF' },
  insua: { id: 351797, name: 'Emiliano Insúa', short: 'Insúa', position: 'DF' },
  sanchez: { id: 20737387, name: 'Dávinson Sánchez', short: 'Sánchez', position: 'DF' },
  hendriks: { id: 56306162, name: 'Ramon Hendriks', short: 'Hendriks', position: 'DF' },
  jakobs: { id: 74178822, name: 'Ismail Jakobs', short: 'Jakobs', position: 'DF' },
  mittelstadt: { id: 22998602, name: 'M. Mittelstädt', short: 'Mittelstädt', position: 'DF' },
  torreira: { id: 16302330, name: 'Lucas Torreira', short: 'Torreira', position: 'MF' },
  promel: { id: 20436216, name: 'Grischa Prömel', short: 'Prömel', position: 'MF' },
  baris: { id: 107352615, name: 'Barış Alper', short: 'Barış Alper', position: 'FW' },
  leweling: { id: 65964628, name: 'Jamie Leweling', short: 'Leweling', position: 'FW' },
  undav: { id: 55955918, name: 'Deniz Undav', short: 'Undav', position: 'FW' },
  nani: { id: 482947, name: 'Nani', short: 'Nani', position: 'FW' },
  under: { id: 19613570, name: 'Cengiz Ünder', short: 'Ünder', position: 'FW' },
  yazici: { id: 23063190, name: 'Yusuf Yazıcı', short: 'Yazıcı', position: 'MF' },
  meras: { id: 23063266, name: 'Umut Meraş', short: 'Meraş', position: 'DF' },
  lefter: { id: 919302, name: 'Lefter', short: 'Lefter', position: 'FW' },
  ozer: { id: 30111941, name: 'Berke Özer', short: 'Özer', position: 'GK' },
  babel: { id: 184218, name: 'Ryan Babel', short: 'Babel', position: 'FW' },
  batrakov: { id: 'batrakov', image: '/promo-portraits/batrakov.webp', name: 'Aleksey Batrakov', short: 'Batrakov', position: 'MF' },
  leao: { id: 30055335, name: 'Rafael Leão', short: 'Leão', position: 'FW' },
  greenwood: { id: 61986758, name: 'Mason Greenwood', short: 'Greenwood', position: 'FW' },
  trossard: { id: 6509762, name: 'Leandro Trossard', short: 'Trossard', position: 'FW' },
  kerem: { id: 97725322, name: 'Kerem Aktürkoğlu', short: 'Kerem', position: 'FW' },
  olaitan: { id: 'olaitan', image: '/promo-portraits/olaitan.webp', name: 'Junior Olaitan', short: 'Olaitan', position: 'MF' },
  cerny: { id: 19588392, name: 'Václav Černý', short: 'Černý', position: 'FW' },
  oguz: { id: 109282705, name: 'Oğuz Aydın', short: 'Oğuz', position: 'FW' },
  baros: { id: 180581, name: 'Milan Baroš', short: 'Baroš', position: 'FW' },
  zaniolo: { id: 'zaniolo', image: '/promo-portraits/zaniolo.webp', name: 'Nicolò Zaniolo', short: 'Zaniolo', position: 'FW' },
  friedel: { id: 241378, name: 'Brad Friedel', short: 'Friedel', position: 'GK' },
  saunders: { id: 545303, name: 'Dean Saunders', short: 'Saunders', position: 'FW' },
  six: { id: 444341, name: 'Didier Six', short: 'Six', position: 'FW' },
  fred: { id: 965448, name: 'Fred', short: 'Fred', position: 'MF' },
  rebrov: { id: 296992, name: 'Serhii Rebrov', short: 'Rebrov', position: 'FW' },
  karavaev: { id: 7086249, name: 'O. Karavaev', short: 'Karavaev', position: 'DF' },
};
const QUIZ = {
  grid: { ask: 1.9, seconds: 8, answer: 'zidane', club: CLUBS[1] },
  higher: {
    first: 1.7,
    ask: 3,
    reveal: 1.3,
    rounds: [
      { left: 'tosun', right: 'burak', values: ['198', '278'], winner: 'right', suffix: '' },
      { left: 'osimhen', right: 'icardi', values: ['120', '100'], winner: 'left', suffix: ' mn €' },
      { left: 'drogba', right: 'dzeko', values: ['302', '370'], winner: 'right', suffix: '' },
    ],
  },
  top: {
    ask: 2.2,
    seconds: 6,
    gap: 0.55,
    entries: [
      ['Karim Benzema', 461],
      ['Thierry Henry', 360],
      ['André-Pierre Gignac', 358],
      ['Kylian Mbappé', 337],
      ['Jérémy Perbet', 298],
      ['Olivier Giroud', 293],
      ['Antoine Griezmann', 285],
      ['Alexandre Lacazette', 278],
      ['Bafétimbi Gomis', 273],
      ['David Trézéguet', 273],
    ],
  },
  auction: {
    rival: 'kerem1907',
    phones: 0.9,
    bids: [
      { at: 1.6, side: 'you', amount: 4 },
      { at: 2.8, side: 'rival', amount: 5 },
      { at: 4, side: 'you', amount: 6 },
    ],
    armed: 4.5,
    dare: 5.2,
    proof: 6,
    proofSeconds: 52,
    timeUp: 12.2,
    names: [
      { text: 'Alex', typed: [6.3, 6.6], at: 6.75, correct: true },
      { text: 'Roberto Carlos', typed: [7, 7.6], at: 7.75, correct: true },
      { text: 'Talisca', typed: [8, 8.35], at: 8.5, correct: true },
      { text: 'Zico', typed: [8.85, 9.1], at: 9.25, correct: false },
      { text: 'Fred', typed: [9.75, 10], at: 10.15, correct: true },
      { text: 'Ederson', typed: [10.6, 11], at: 11.15, correct: true },
    ],
    stuck: { text: 'Luiz Gu', typed: [11.6, 12.15] },
    bubbles: [
      { side: 'you', from: 1.5, until: 2.75 },
      { side: 'rival', from: 2.7, until: 3.95 },
      { side: 'you', from: 3.9, until: 5.15 },
      { side: 'rival', from: 5.2, until: 6.7 },
      { side: 'rival', from: 9.35, until: 10.8 },
    ],
    caught: 12.6,
    call: 13.2,
  },
  duel: {
    hand: ['drogba', 'osimhen', 'hagi', 'alex', 'icardi', 'quaresma', 'muslera'],
    dealt: 1.8,
    deal: 0.14,
    intro: 6,
    final: 12.3,
    rounds: [
      { number: 6, mine: 'drogba', theirs: 'sneijder', values: ['302', '117'], flip: 7, rival: 7.8, chosen: 8.4, played: 8.9, reveal: 9.7, verdict: 10.7 },
      { number: 7, mine: 'osimhen', theirs: 'etoo', values: ['1998', '1981'], flip: 14.8, rival: 13.5, chosen: 13.2, played: 13.2, reveal: 15.9, verdict: 16.8 },
    ],
    twist: 17.9,
    lesson: 18.8,
  },
  career: {
    first: 1.9,
    period: 2.6,
    hold: 2.2,
    answer: 'sneijder',
    clubs: [
      { years: '2002–2007', name: 'AFC Ajax', crest: { code: 'AJX', pattern: 'pale', colors: ['#FFFFFF', '#D2122E'] } },
      { years: '2007–2009', name: 'Real Madrid CF', crest: { code: 'RMA', pattern: 'plain', colors: ['#FFFFFF', '#00529F'], trim: '#FEBE10' } },
      { years: '2009–2013', name: 'FC Internazionale Milano', crest: { code: 'INT', pattern: 'stripes', colors: ['#0068A8', '#000000'] } },
      { years: '2013–2017', name: 'Galatasaray', crest: { code: 'GS', pattern: 'halves', colors: ['#FDB912', '#A90432'] } },
      { years: '2017–2018', name: 'OGC Nice', crest: { code: 'NIC', pattern: 'stripes', colors: ['#D0121A', '#000000'] } },
    ],
  },
  chain: {
    rival: 'kartal1903',
    scores: [2, 2],
    seed: { footballer: 'salah', side: 'o', at: 2.2 },
    links: [
      { footballer: 'tekke', side: 'x', club: 'TRABZONSPOR', at: 4.4, typed: [3.2, 4.1], seconds: 20 },
      { footballer: 'burak', side: 'o', club: 'BEŞİKTAŞ', at: 6.4, seconds: 20 },
      { footballer: 'vlahovic', side: 'x', club: 'BEŞİKTAŞ', at: 8.7, typed: [7.4, 8.4], seconds: 18 },
    ],
    stuckSeconds: 18,
    urgent: 5,
    timeUp: 13.3,
    won: 13.9,
    call: 14.8,
    hint: 15.5,
    send: 16.3,
  },
  who: {
    first: 1.9,
    period: 2.6,
    hold: 2.2,
    answer: 'batrakov',
    clues: [
      { badge: 'RUS' },
      { crest: { code: 'LOK', pattern: 'plain', colors: ['#E30613', '#007A3D'] } },
      { crest: { code: 'LOK', pattern: 'plain', colors: ['#E30613', '#007A3D'] } },
      { crest: { code: 'GS', pattern: 'halves', colors: ['#FDB912', '#A90432'] } },
      { crest: { code: 'VFB', pattern: 'band', colors: ['#FFFFFF', '#E32219'] } },
    ],
  },
  xox: {
    clubs: [
      { code: 'GS', pattern: 'halves', colors: ['#FDB912', '#A90432'] },
      { code: 'FB', pattern: 'stripes', colors: ['#FFED00', '#163962'] },
      { code: 'BJK', pattern: 'stripes', colors: ['#000000', '#FFFFFF'] },
    ],
    cells: [
      [null, { key: 'sneijder', side: 'x' }, null],
      [{ key: 'alex', side: 'o' }, null, { key: 'nani', side: 'x' }],
      [null, { key: 'babel', side: 'o' }, { key: 'quaresma', side: 'x' }],
    ],
    first: 1.3,
    gap: 0.6,
    ask: 4.6,
  },
  friend: { code: 'K7R4X' },
};
const SHIRT_CLUBS = {
  FB: { name: 'FENERBAHÇE', crest: { code: 'FB', pattern: 'stripes', colors: ['#FFED00', '#163962'] } },
  LIV: { name: 'LIVERPOOL', crest: { code: 'LIV', pattern: 'plain', colors: ['#C8102E', '#FFFFFF'] } },
  GS: { name: 'GALATASARAY', crest: { code: 'GS', pattern: 'halves', colors: ['#FDB912', '#A90432'] } },
  VFB: { name: 'STUTTGART', crest: { code: 'VFB', pattern: 'band', colors: ['#FFFFFF', '#E32219'] } },
  BJK: { name: 'BEŞİKTAŞ', crest: { code: 'BJK', pattern: 'stripes', colors: ['#FFFFFF', '#000000'], trim: '#C9CED6' } },
  AVL: { name: 'ASTON VILLA', crest: { code: 'AVL', pattern: 'pale', colors: ['#7A1E3E', '#95BFE5'] } },
  SHA: { name: 'SHAKHTAR', crest: { code: 'SHA', pattern: 'stripes', colors: ['#F26522', '#111111'], trim: '#F26522' } },
};
const SHIRTS = {
  pairs: [
    {
      at: 1.8,
      clubs: ['FB', 'LIV'],
      day: 'wednesday',
      players: [
        { key: 'kuyt', at: 0.6, stints: [['LIV', '2006–2012'], ['FB', '2012–2015']] },
        { key: 'meireles', at: 1.4, stints: [['LIV', '2010–2011'], ['FB', '2012–2016']] },
        { key: 'skrtel', at: 2.2, stints: [['LIV', '2008–2016'], ['FB', '2016–2019']] },
        { key: 'moses', at: 3, stints: [['LIV', '2013–2014'], ['FB', '2019–2020']] },
      ],
    },
    {
      at: 7,
      clubs: ['GS', 'VFB'],
      day: 'tuesday',
      players: [
        { key: 'yakin', at: 0.6, stints: [['VFB', '2004–2005'], ['GS', '2005']] },
        { key: 'meira', at: 1.4, stints: [['VFB', '2002–2008'], ['GS', '2008–2009']] },
      ],
    },
  ],
  twist: {
    at: 10.6,
    clubs: ['GS', 'VFB', 'LIV'],
    players: [
      { key: 'kabak', at: 1.1, stints: [['GS', '2017–2019'], ['VFB', '2019'], ['LIV', '2021']] },
      { key: 'insua', at: 1.7, stints: [['LIV', '2007–2011'], ['GS', '2010–2011'], ['VFB', '2015–2020']] },
    ],
  },
  call: 14.6,
};
const PICKS = {
  clubs: ['GS', 'VFB'],
  first: 4,
  period: 3.5,
  critical: 2.3,
  pairs: [
    { role: 'centerBack', home: { key: 'sanchez', career: [379, 22, 7] }, away: { key: 'hendriks', career: [187, 5, 3] } },
    { role: 'leftBack', home: { key: 'jakobs', career: [252, 11, 20] }, away: { key: 'mittelstadt', career: [325, 20, 45] } },
    { role: 'midfield', home: { key: 'torreira', career: [422, 30, 26] }, away: { key: 'promel', career: [303, 35, 24] } },
    { role: 'winger', home: { key: 'baris', career: [239, 41, 31] }, away: { key: 'leweling', career: [193, 21, 19] } },
    { role: 'striker', home: { key: 'osimhen', career: [267, 153, 36] }, away: { key: 'undav', career: [338, 155, 69] } },
  ],
  score: 1.4,
};
const CROSSOVER = {
  hook: 3,
  lead: 0.8,
  step: 2,
  hold: 1.4,
  groups: [
    {
      clubs: ['GS', 'AVL'],
      players: [
        { key: 'baros', stints: [['AVL', '2005–2007'], ['GS', '2008–2013']] },
        { key: 'zaniolo', stints: [['GS', '2023–2026'], ['AVL', '2023–2024']] },
        { key: 'friedel', stints: [['GS', '1995–1996'], ['AVL', '2008–2011']] },
        { key: 'saunders', stints: [['AVL', '1992–1995'], ['GS', '1995–1996']] },
        { key: 'six', stints: [['AVL', '1984–1985'], ['GS', '1987–1988']] },
      ],
    },
    {
      clubs: ['FB', 'SHA'],
      players: [
        { key: 'fred', stints: [['SHA', '2013–2018'], ['FB', '2023–2026']] },
        { key: 'rebrov', stints: [['SHA', '1991–1992'], ['FB', '2002–2004']] },
        { key: 'karavaev', stints: [['SHA', '2009–2017'], ['FB', '2017']] },
      ],
    },
  ],
};
const SCORERS = {
  hook: 3,
  lead: 0.5,
  step: 2.8,
  clubs: ['BJK', 'GS'],
  goals: [
    { minute: 8, club: 'GS', name: 'Eren Derdiyok' },
    { minute: 44, club: 'GS', name: 'Bruma' },
    { minute: 73, club: 'BJK', name: 'Marcelo' },
    { minute: 78, club: 'BJK', name: 'Cenk Tosun' },
  ],
};
const VERDICT = {
  first: 3.4,
  period: 5.2,
  slots: ['start', 'bench', 'sell'],
  rounds: [
    [
      { key: 'leao', club: 'GS' },
      { key: 'greenwood', club: 'FB' },
      { key: 'trossard', club: 'BJK' },
    ],
    [
      { key: 'batrakov', club: 'GS' },
      { key: 'kerem', club: 'FB' },
      { key: 'olaitan', club: 'BJK' },
    ],
    [
      { key: 'cerny', club: 'BJK' },
      { key: 'oguz', club: 'FB' },
      { key: 'baris', club: 'GS' },
    ],
  ],
};
const COUNT = {
  first: 2,
  step: 2,
  clubs: {
    LIL: { code: 'LIL', pattern: 'plain', colors: ['#E01E13', '#1D2A57'] },
    OM: { code: 'OM', pattern: 'plain', colors: ['#FFFFFF', '#2FAEE0'] },
    HAC: { code: 'HAC', pattern: 'halves', colors: ['#8EC6EA', '#1B2A49'] },
    NIC: { code: 'NIC', pattern: 'stripes', colors: ['#D0121A', '#000000'] },
  },
  answers: [
    { key: 'burak', club: 'LIL', years: '2020–2022' },
    { key: 'under', club: 'OM', years: '2021–2023' },
    { key: 'yazici', club: 'LIL', years: '2019–2024' },
    { key: 'meras', club: 'HAC', years: '2019–2021' },
    { key: 'lefter', club: 'NIC', years: '1952–1953' },
    { key: 'ozer', club: 'LIL', years: '2025–2026' },
  ],
  more: ['Zeki Çelik', 'Umut Bozok', 'Mevlüt Erdinç', 'Umut Bulut'],
};
const GRID = {
  moves: [
    { row: 0, column: 0, side: 'x', footballer: 'turan', at: 1.5, typed: [0.95, 1.4] },
    { row: 0, column: 1, side: 'o', footballer: 'taffarel', at: 2.15 },
    { row: 1, column: 1, side: 'x', footballer: 'carlos', at: 3.3, typed: [2.65, 3.2] },
    { row: 1, column: 2, side: 'o', footballer: 'zidane', at: 3.95 },
    { row: 2, column: 2, side: 'x', footballer: 'ribery', at: 5.05, typed: [4.45, 4.95] },
  ],
  won: 5.5,
  result: 5.95,
};
const DUEL = {
  hand: ['etoo', 'drogba', 'icardi', 'osimhen', 'alex', 'sneijder', 'muslera'],
  pick: [0.5, 3.9],
  rounds: [
    { mine: 'etoo', theirs: 'gomez', values: ['368', '333'], window: [3.9, 8.3] },
    { mine: 'osimhen', theirs: 'dzeko', values: ['1998', '1986'], window: [8.3, NEVER] },
  ],
};
const AUCTION = {
  club: 'REAL MADRID CF',
  bids: [
    { at: 2, amount: 3, side: 'you' },
    { at: 3.4, amount: 4, side: 'rival' },
    { at: 5, amount: 5, side: 'you' },
  ],
  challenged: 5.7,
  prove: 6.5,
  names: [
    { text: 'Ronaldo', typed: [6.75, 7.1], at: 7.2 },
    { text: 'Kaká', typed: [7.6, 7.9], at: 8 },
    { text: 'Marcelo', typed: [8.35, 8.7], at: 8.8 },
    { text: 'Casemiro', typed: [9.1, 9.5], at: 9.6 },
    { text: 'Rodrygo', typed: [9.95, 10.3], at: 10.4 },
  ],
  proved: 10.75,
};
const CHAIN = {
  links: [
    { footballer: 'guler', side: 'o', at: 0.7 },
    { footballer: 'mbappe', side: 'x', club: 'REAL MADRID CF', at: 2.9, typed: [1.6, 2.5] },
    { footballer: 'messi', side: 'o', club: 'PARIS SAINT-GERMAIN', at: 4.9 },
    { footballer: 'turan', side: 'x', club: 'FC BARCELONA', at: 7, typed: [5.7, 6.6] },
  ],
  closing: 8.6,
};
const PERK_TONES = ['var(--gold)', 'var(--blue)', 'var(--volt)', 'var(--text)'];
const BEAMS = [
  { left: 160, period: 7, from: 12, to: 24 },
  { left: 720, period: 9, from: -24, to: -12 },
];
const MOTES = 30;
const TURN_SECONDS = 20;

const parameters = new URLSearchParams(location.search);
const language = parameters.get('lang') ?? 'tr';
const mode = parameters.get('mode') ?? 'video';
const cut = CUTS[parameters.get('cut') ?? 'short'];
const stores = parameters.get('stores') ?? 'both';
const stage = document.querySelector('.stage');
const loaded = new Map();
const scripts = [];
const cues = [];

const at = (start, offset) => Number((start + offset).toFixed(2));
const fill = (template, values) => template.replace(/\{\{(\w+)\}\}/g, (_, name) => String(values[name] ?? ''));

function cue(time, sound, gain = 1, rate = 1) {
  cues.push({ time: Number(time.toFixed(3)), sound, gain, rate });
}

function scripted(kind, payload) {
  scripts.push({ kind, payload });
  return `data-script="${scripts.length - 1}"`;
}

function seeded(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function crest({ code, stroke, fields }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 112"><defs><clipPath id="shield-${code}"><path d="${SHIELD}"/></clipPath></defs><g clip-path="url(#shield-${code})">${fields}</g><path d="${SHIELD}" fill="none" stroke="${stroke}" stroke-width="5" stroke-linejoin="round"/><rect x="2" y="38" width="96" height="24" rx="5" fill="#FFFFFF" stroke="#05070A" stroke-opacity="0.35" stroke-width="1.5"/><text x="50" y="55.76" text-anchor="middle" font-family="'Barlow Condensed',sans-serif" font-size="18" font-weight="700" fill="#05070A">${code}</text></svg>`;
}

const CREST_SHAPES = {
  plain: () => '',
  band: (fill) => `<rect y="68" width="100" height="18" fill="${fill}"/>`,
  halves: (fill) => `<rect x="50" width="50" height="112" fill="${fill}"/>`,
  pale: (fill) => `<rect x="38" width="24" height="112" fill="${fill}"/>`,
  stripes: (fill) => [1, 3].map((index) => `<rect x="${8 + index * 16.8}" width="16.8" height="112" fill="${fill}"/>`).join(''),
};

function luminance(color) {
  const [red, green, blue] = [1, 3, 5]
    .map((start) => parseInt(color.slice(start, start + 2), 16) / 255)
    .map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function appCrest({ code, pattern, colors, trim }) {
  const outline = trim ?? colors[1];
  return crest({
    code,
    stroke: luminance(outline) < 0.05 ? '#C9CED6' : outline,
    fields: `<rect width="100" height="112" fill="${colors[0]}"/>${CREST_SHAPES[pattern](colors[1])}`,
  });
}

function backdrop() {
  const random = seeded(11);
  const beams = BEAMS.map(
    (beam) => `<i class="beam" style="left: ${beam.left}px; --period: ${beam.period}s; --from: ${beam.from}deg; --to: ${beam.to}deg"></i>`,
  );
  const motes = Array.from({ length: MOTES }, () => {
    const period = 7 + random() * 9;
    return `<i class="mote" style="left: ${Math.round(random() * 1080)}px; --size: ${(3 + random() * 6).toFixed(1)}px; --period: ${period.toFixed(2)}s; --offset: -${(random() * period).toFixed(2)}s; --alpha: ${(0.25 + random() * 0.5).toFixed(2)}"></i>`;
  });
  return beams.concat(motes).join('');
}

function card(texts, key, side, classes = '', time = null) {
  const footballer = FOOTBALLERS[key];
  const style = time === null ? '' : ` style="--t: ${time}"`;
  const image = footballer.image === undefined ? `/portraits/${footballer.id}.webp` : footballer.image;
  const face = image === null ? `<i class="initials">${footballer.initials}</i>` : `<img src="${image}" alt="" />`;
  return `<div class="card ${side} ${classes}"${style}><b>${texts.grid.positions[footballer.position]}</b>${face}<span>${footballer.name}</span></div>`;
}

function scoreboard(texts, start, turns, scores, top = null) {
  const plate = (side, label) => {
    const steps = turns.map(([time, active]) => [time, null, active === side ? 'active' : 'idle']);
    const score = `<strong ${scripted('steps', scores[side])}>0</strong>`;
    const name = `<span>${label}</span>`;
    return `<div class="plate ${side}" ${scripted('steps', steps)}>${side === 'you' ? name + score : score + name}</div>`;
  };
  return `<div class="scoreboard in rise" style="--t: ${start}${top === null ? '' : `; top: ${top}px`}">${plate('you', texts.sides.you)}<div class="display clock" ${scripted('clock', turns)}>${TURN_SECONDS}</div>${plate('rival', texts.sides.rival)}</div>`;
}

function typing(entries, placeholder, classes, time) {
  entries.forEach(({ text, from, until }) => {
    for (let index = 0; index < text.length; index += 1) {
      cue(from + ((until - from) * index) / text.length, 'tick', 0.22, 1.25);
    }
  });
  return `<div class="search empty ${classes}" style="--t: ${time}" ${scripted('typing', { entries, placeholder })}>${placeholder}</div>`;
}

function gameHeader(texts, start, classes = '') {
  cue(at(start, 0.1), 'impact', 0.5);
  return `<div class="display game-title in slam ${classes}" style="--t: ${at(start, 0.1)}" data-fit>${texts.title}</div>
    <p class="game-rule in rise" style="--t: ${at(start, 0.25)}">${texts.rule}</p>`;
}

function cell(texts, start, row, column) {
  const move = GRID.moves.find((candidate) => candidate.row === row && candidate.column === column);
  if (!move) return '<div class="cell"></div>';
  const from = at(start, move.typed ? move.typed[0] - 0.05 : move.at - 0.25);
  cue(at(start, move.at), move.side === 'x' ? 'correct' : 'impact', move.side === 'x' ? 0.7 : 0.35);
  return `<div class="cell ${move.side} ${row === column ? 'win' : 'rest'}" style="--t: ${at(start, move.at)}">
    <i class="target" style="--from: ${from}"></i><i class="ring"></i>
    ${card(texts, move.footballer, move.side, 'flip shiny')}
  </div>`;
}

function board(texts, start) {
  const columns = texts.grid.columns.map(
    (name, index) => `<div class="header in pop" style="--t: ${at(start, 0.3 + index * 0.08)}">${name}</div>`,
  );
  const rows = texts.grid.rows.map((name, row) => {
    const header = `<div class="header club in pop" style="--t: ${at(start, 0.5 + row * 0.08)}">${crest(CLUBS[row])}<span>${name}</span></div>`;
    return header + [0, 1, 2].map((column) => cell(texts, start, row, column)).join('');
  });
  return `<div class="board"><div class="grid" style="--won: ${at(start, GRID.won)}"><div></div>${columns.join('')}${rows.join('')}<div class="line"><i></i></div></div></div>`;
}

function hook(texts, start) {
  const [first, second, third] = texts.hook;
  cue(at(start, 0.05), 'whoosh', 0.8);
  cue(at(start, 0.2), 'whistle', 0.45);
  cue(at(start, 0.55), 'impact', 0.5);
  cue(at(start, 0.85), 'impact', 0.5);
  cue(at(start, 1.2), 'impact', 0.7);
  cue(at(start, 1.8), 'impact', 1);
  return `<canvas class="ball" width="1400" height="1400" data-job="alev-large" data-count="79" data-at="0" data-rate="30" data-loop="1"></canvas>
    <div class="copy">
      <p class="eyebrow in rise" style="--t: ${at(start, 0.4)}">${texts.eyebrow}</p>
      <h1 class="display" data-fit><span class="in slam" style="--t: ${at(start, 0.55)}">${first}</span><span class="in slam" style="--t: ${at(start, 0.85)}">${second}</span><em class="in slam" style="--t: ${at(start, 1.2)}">${third}</em></h1>
    </div>
    <div class="promise in slam" style="--t: ${at(start, 1.8)}"><span class="display no-ads">${texts.noAds.title}</span><p class="in rise" style="--t: ${at(start, 2.2)}">${texts.noAds.line}</p></div>`;
}

function play(texts, start) {
  const entries = GRID.moves
    .filter((move) => move.typed)
    .map((move) => ({
      text: FOOTBALLERS[move.footballer].name,
      from: at(start, move.typed[0]),
      until: at(start, move.typed[1]),
      release: at(start, move.at + TYPED_HOLD),
    }));
  const result = at(start, GRID.result);
  cue(at(start, 0.1), 'impact', 0.5);
  cue(at(start, GRID.won), 'whoosh', 0.7);
  cue(at(result, 0.12), 'win', 1);
  return `<div class="display title in slam" style="--t: ${at(start, 0.1)}">${texts.grid.title}</div>
    <p class="rule-text in rise" style="--t: ${at(start, 0.25)}">${texts.grid.rule}</p>
    ${board(texts, start)}
    ${typing(entries, texts.grid.search, 'in rise', at(start, 0.6))}
    <div class="result" style="--t: ${result}">
      <h2 class="display in slam" data-fit>${texts.grid.win}</h2>
      <canvas width="1350" height="900" data-job="gol" data-count="72" data-at="${at(result, 0.05)}" data-rate="37.5"></canvas>
      <p class="in rise">${texts.grid.line}</p>
    </div>`;
}

function duelRound(texts, start, round, index) {
  const [from, until] = round.window;
  const open = at(start, from);
  const [mine, theirs] = round.values;
  cue(open, 'whoosh', 0.45);
  cue(at(open, 0.6), 'tick', 0.7);
  cue(at(open, 0.9), 'tick', 0.5, 0.8);
  cue(at(open, 1.7), 'whoosh', 0.5);
  cue(at(open, 2.25), 'impact', 0.5);
  cue(at(open, 2.75), 'correct', 1);
  return `<div class="layer state" style="--start: ${open}; --end: ${until === NEVER ? NEVER : at(start, until)}">
    <div class="panel question"><strong data-fit>${texts.duel.questions[index]}</strong></div>
    <div class="versus">
      <div class="mine">${card(texts, round.mine, 'x', 'flip shiny', at(open, 0.6))}</div>
      <div class="display vs">VS</div>
      <div class="theirs">
        <div class="display back" style="--t: ${at(open, 0.9)}; --turned: ${at(open, 1.7)}">?</div>
        <div class="lost" style="--t: ${at(open, 2.5)}">${card(texts, round.theirs, 'o', 'flip shiny', at(open, 1.85))}</div>
      </div>
    </div>
    <div class="display value mine in pop" style="--t: ${at(open, 2.25)}">${mine}<em>+1</em><small>${texts.duel.metrics[index]}</small></div>
    <div class="display value theirs in pop" style="--t: ${at(open, 2.25)}">${theirs}<small>${texts.duel.metrics[index]}</small></div>
    <div class="display centered verdict in slam" style="--t: ${at(open, 2.75)}">${texts.duel.roundWon}</div>
  </div>`;
}

function duel(texts, start) {
  const [pickFrom, pickUntil] = DUEL.pick;
  const picked = DUEL.hand.map((_, index) => at(start, pickFrom + 0.5 + index * 0.28));
  const slots = DUEL.hand.map(
    (key, index) => `<div class="slot">+${card(texts, key, 'x', 'in pop', picked[index])}</div>`,
  );
  const counts = [[at(start, pickFrom), fill(texts.duel.count, { picked: 0 })]].concat(
    picked.map((time, index) => [time, fill(texts.duel.count, { picked: index + 1 })]),
  );
  const table = at(start, pickUntil);
  picked.forEach((time, index) => cue(time, 'tick', 0.6, 0.9 + index * 0.05));
  cue(at(table, -0.5), 'impact', 0.4);
  const rounds = DUEL.rounds.map((round) => at(start, round.window[0]));
  const spent = (key) => {
    const index = DUEL.rounds.findIndex((round) => round.mine === key);
    return index < 0 ? card(texts, key, 'x') : card(texts, key, 'x', 'spent', at(rounds[index], 0.6));
  };
  return `${gameHeader(texts.duel, start, 'short')}
    <div class="layer state" style="--start: ${at(start, pickFrom)}; --end: ${table}">
      <div class="panel concept"><small>${texts.duel.conceptLabel}</small><strong data-fit>${texts.duel.concept}</strong></div>
      <p class="hint">${texts.duel.pickHint}</p>
      <div class="slots">${slots.join('')}</div>
      <p class="centered count" ${scripted('steps', counts)}>${counts[0][1]}</p>
      <div class="button primary ready press" style="--t: ${at(table, -0.5)}">${texts.duel.ready}</div>
    </div>
    <div class="layer state" style="--start: ${table}; --end: ${NEVER}">
      <div class="chip" ${scripted('steps', rounds.map((time, index) => [time, fill(texts.duel.round, { round: index + 1 })]))}>${fill(texts.duel.round, { round: 1 })}</div>
      ${scoreboard(texts, table, rounds.map((time) => [time, 'you']), {
        you: rounds.map((time, index) => [at(time, 2.85), String(index + 1)]),
        rival: [],
      })}
      <div class="hand">${DUEL.hand.map(spent).join('')}</div>
    </div>
    ${DUEL.rounds.map((round, index) => duelRound(texts, start, round, index)).join('')}`;
}

function auction(texts, start) {
  const open = at(start, 0.5);
  const bids = AUCTION.bids.map((bid) => ({ ...bid, at: at(start, bid.at) }));
  const challenged = at(start, AUCTION.challenged);
  const prove = at(start, AUCTION.prove);
  const names = AUCTION.names.map((name) => ({
    text: name.text,
    from: at(start, name.typed[0]),
    until: at(start, name.typed[1]),
    release: at(start, name.at + 0.1),
    at: at(start, name.at),
  }));
  const last = bids[bids.length - 1].amount;
  bids.forEach((bid) => cue(bid.at, bid.side === 'you' ? 'tick' : 'impact', bid.side === 'you' ? 0.8 : 0.5));
  cue(challenged, 'impact', 1);
  names.forEach((name, index) => cue(name.at, 'correct', 0.6, 1 + index * 0.06));
  cue(at(start, AUCTION.proved), 'win', 1);
  const turns = [[open, 'you']].concat(
    bids.map((bid) => [bid.at, bid.side === 'you' ? 'rival' : 'you']),
    [[prove, 'you']],
  );
  const labels = [[open, texts.auction.noBid]].concat(
    bids.map((bid) => [bid.at, bid.side === 'you' ? texts.auction.yourBid : texts.auction.theirBid]),
  );
  const amounts = [[open, '0', 'none']].concat(bids.map((bid) => [bid.at, String(bid.amount), bid.side]));
  const notes = [[open, texts.auction.openBid, 'prompt']].concat(
    bids.map((bid) =>
      bid.side === 'you' ? [bid.at, texts.auction.thinking, 'wait'] : [bid.at, texts.auction.raiseOrChallenge, 'prompt'],
    ),
    [[prove, fill(texts.auction.prove, { bid: last }), 'prompt']],
    names.map((name, index) => [name.at, fill(texts.auction.progress, { named: index + 1, bid: last }), 'progress']),
  );
  const mine = bids.filter((bid) => bid.side === 'you');
  const offers = mine.map((bid, index) => [index === 0 ? open : bids[bids.indexOf(bid) - 1].at, bid.amount]);
  return `${gameHeader(texts.auction, start)}
    ${scoreboard(texts, open, turns, { you: [[at(start, AUCTION.proved + 0.1), '1']], rival: [] })}
    <div class="panel criteria in rise" style="--t: ${at(open, 0.1)}"><small>${texts.auction.criteriaLabel}</small><strong data-fit>${AUCTION.club} × ${texts.auction.country}</strong></div>
    <div class="layer in rise" style="--t: ${at(open, 0.2)}">
      <p class="centered bid-label" ${scripted('steps', labels)}>${texts.auction.noBid}</p>
      <div class="display centered bid" ${scripted('steps', amounts)}>0</div>
      <p class="centered bid-note" ${scripted('steps', notes)}>${texts.auction.openBid}</p>
    </div>
    <div class="layer state" style="--start: ${at(open, 0.2)}; --end: ${at(challenged, -0.1)}">
      <div class="display stepper"><i>−</i><span ${scripted('steps', offers.map(([time, amount]) => [time, String(amount)]))}>${offers[0][1]}</span><i>+</i></div>
      <div class="button primary raise press-twice" style="--t: ${at(mine[0].at, -0.25)}; --again: ${at(mine[1].at, -0.25)}" ${scripted('steps', offers.map(([time, amount]) => [time, fill(texts.auction.raise, { amount })]))}>${fill(texts.auction.raise, { amount: offers[0][1] })}</div>
      <div class="button secondary challenge">${texts.auction.challenge}</div>
    </div>
    <div class="centered shout state" style="--start: ${challenged}; --end: ${at(prove, -0.05)}"><small>${texts.sides.rival}</small><strong class="display in slam" style="--t: ${challenged}">${texts.auction.challenged}</strong></div>
    <div class="layer state" style="--start: ${prove}; --end: ${NEVER}">
      <div class="names">${names.map((name) => `<span class="in pop" style="--t: ${name.at}">${name.text}</span>`).join('')}</div>
      ${typing(names, texts.auction.search, '', prove)}
      <div class="display centered verdict in slam" style="--t: ${at(start, AUCTION.proved)}">${texts.auction.proved}</div>
    </div>`;
}

function chain(texts, start) {
  const open = at(start, 0.5);
  const links = CHAIN.links.map((link) => ({ ...link, at: at(start, link.at) }));
  const closing = at(start, CHAIN.closing);
  const said = links.slice(1);
  links.forEach((link) => {
    cue(link.at, 'whoosh', 0.5);
    cue(at(link.at, 0.25), link.side === 'x' ? 'correct' : 'tick', 0.6);
  });
  cue(closing, 'impact', 0.7);
  const turns = [[open, 'you']].concat(said.map((link) => [link.at, link.side === 'x' ? 'rival' : 'you']));
  const turnTexts = turns
    .map(([time, side]) => [time, side === 'you' ? texts.chain.yourTurn : texts.chain.theirTurn, side])
    .concat([[closing, texts.chain.closing, 'closing']]);
  const vias = [[open, '']].concat(said.map((link) => [link.at, fill(texts.chain.via, { club: link.club })]));
  const cards = links.map((link, index) => {
    const until = index + 1 < links.length ? links[index + 1].at : NEVER;
    return `<div class="layer state" style="--start: ${link.at}; --end: ${until}">${card(texts, link.footballer, link.side, 'flip shiny', link.at)}</div>`;
  });
  const trail = said.map((link, index) => {
    const previous = FOOTBALLERS[links[index].footballer];
    return `<div class="node in pop" style="--t: ${link.at}"><i><img src="/portraits/${previous.id}.webp" alt="" /></i>${previous.short}</div><div class="link in pop" style="--t: ${at(link.at, 0.1)}">${link.club}</div>`;
  });
  const entries = said
    .filter((link) => link.typed)
    .map((link) => ({
      text: FOOTBALLERS[link.footballer].name,
      from: at(start, link.typed[0]),
      until: at(start, link.typed[1]),
      release: at(link.at, 0.1),
    }));
  return `${gameHeader(texts.chain, start)}
    ${scoreboard(texts, open, turns, { you: [], rival: [] })}
    <div class="trail">${trail.join('')}</div>
    <p class="centered last-label in rise" style="--t: ${open}">${texts.chain.last}</p>
    <div class="last">${cards.join('')}</div>
    <p class="centered via" ${scripted('steps', vias)}></p>
    <div class="display centered turn in rise" style="--t: ${at(open, 0.2)}" ${scripted('steps', turnTexts)}>${texts.chain.yourTurn}</div>
    ${typing(entries, texts.chain.search, 'in rise', at(open, 0.2))}`;
}

function games(texts, start) {
  cue(at(start, 0.2), 'impact', 0.6);
  texts.games.items.forEach((_, index) => cue(at(start, 0.65 + index * 0.14), 'tick', 0.5, 0.9 + index * 0.05));
  const tiles = texts.games.items.map(
    ([name, line], index) =>
      `<div class="tile in pop" style="--t: ${at(start, 0.65 + index * 0.14)}"><small>${String(index + 1).padStart(2, '0')}</small><strong data-fit>${name}</strong><p>${line}</p></div>`,
  );
  return `<div class="heading"><div class="display big in slam" style="--t: ${at(start, 0.2)}">${texts.games.count}</div><div class="display small in rise" style="--t: ${at(start, 0.4)}" data-fit>${texts.games.title}</div></div>
    <div class="tiles">${tiles.join('')}</div>`;
}

function features(texts, start) {
  cue(at(start, 0.15), 'impact', 0.6);
  texts.features.items.forEach((_, index) => cue(at(start, 0.45 + index * 0.3), 'whoosh', 0.35));
  cue(at(start, 1.9), 'impact', 0.6);
  const perks = texts.features.items.map(
    ([name, line], index) =>
      `<div class="perk in ${index % 2 ? 'from-right' : 'from-left'}" style="--t: ${at(start, 0.45 + index * 0.3)}; --tone: ${PERK_TONES[index]}"><strong data-fit>${name}</strong><p>${line}</p></div>`,
  );
  return `<div class="heading"><div class="display wide in slam" style="--t: ${at(start, 0.15)}" data-fit>${texts.features.title}</div></div>
    <div class="perks">${perks.join('')}</div>
    <div class="numbers"><div class="display figure in slam" style="--t: ${at(start, 1.9)}">${texts.features.number} <small>${texts.features.numberLabel}</small></div><p class="in rise" style="--t: ${at(start, 2.15)}" data-fit>${texts.features.leagues}</p></div>`;
}

function storeNames(texts) {
  return stores === 'both' ? Object.values(texts.end.stores) : [texts.end.stores[stores]];
}

function finale(texts, start) {
  cue(at(start, 0.1), 'whoosh', 0.7);
  cue(at(start, 0.5), 'impact', 0.9);
  cue(at(start, 1.15), 'impact', 0.8);
  cue(at(start, 1.85), 'tick', 0.5);
  cue(at(start, 1.95), 'tick', 0.5, 1.1);
  cue(at(start, 2.2), 'win', 0.8);
  const pills = storeNames(texts).map(
    (name, index) => `<div class="in ${index % 2 ? 'from-right' : 'from-left'}" style="--t: ${at(start, 1.85 + index * 0.1)}">${name}</div>`,
  );
  return `<canvas class="ball in pop" style="--t: ${at(start, 0.1)}" width="1400" height="1400" data-job="alev-large" data-count="79" data-at="0" data-rate="30" data-loop="1"></canvas>
    <div class="display centered wordmark in slam" style="--t: ${at(start, 0.5)}">CHALLENGE<span>GOAL</span></div>
    <i class="underline" style="--t: ${at(start, 0.8)}"></i>
    <div class="centered promise in slam" style="--t: ${at(start, 1.15)}"><span class="display no-ads">${texts.noAds.title}</span></div>
    <p class="eyebrow centered call in rise" style="--t: ${at(start, 1.65)}">${texts.end.call}</p>
    <div class="stores">${pills.join('')}</div>
    <p class="centered site in rise" style="--t: ${at(start, 2.2)}">${texts.end.site}</p>
    <p class="notice in rise" style="--t: ${at(start, 2.45)}">${texts.end.notice}</p>`;
}

function ticks(first, seconds) {
  for (let index = 0; index < seconds; index += 1) {
    cue(at(first, index + 0.02), 'tick', 0.55, 0.9 + (index / seconds) * 0.55);
  }
}

function countdown(from, start, classes = '', style = '', pace = {}) {
  return `<div class="q-clock ${classes}" ${style} data-n="${from}" ${scripted('countdown', { from, start, ...pace })}></div>`;
}

function titleLines(lines, start, classes = '') {
  const last = lines.length - 1;
  const spans = lines.map((line, index) => {
    const tag = index === last && lines.length > 1 ? 'em' : 'span';
    return `<${tag} class="in slam" style="--t: ${at(start, 0.35 + index * 0.35)}">${line}</${tag}>`;
  });
  return `<h1 class="q-title display ${classes}" data-fit>${spans.join('')}</h1>`;
}

function qgrid(texts, start) {
  const q = texts.quiz.grid;
  const { ask: askOffset, seconds, answer, club } = QUIZ.grid;
  const ask = at(start, askOffset);
  const reveal = at(ask, seconds);
  cue(at(start, 0.05), 'whoosh', 0.8);
  [0.35, 0.7, 1.05].forEach((offset, index) => cue(at(start, offset), 'impact', index === 2 ? 1 : 0.6));
  ticks(ask, seconds);
  cue(reveal, 'whoosh', 0.7);
  cue(at(reveal, 0.3), 'correct', 1);
  cue(at(reveal, 0.5), 'win', 0.8);
  return `${titleLines(q.hook, start)}
    <div class="q-clues in rise" style="--t: ${at(start, 1.3)}">
      <div class="q-clue">${crest(club)}<span>${q.club}</span></div>
      <span class="display q-times">×</span>
      <div class="q-clue"><span>${q.country}</span></div>
    </div>
    <div class="layer state" style="--start: ${at(start, 1.4)}; --end: ${reveal}"><div class="q-slot display">?</div></div>
    <div class="layer state" style="--start: ${ask}; --end: ${reveal}">
      ${countdown(seconds, ask, '', 'style="top: 1360px; left: 415px"')}
      <p class="q-seconds" style="top: 1640px">${q.seconds}</p>
    </div>
    <div class="q-answer">${card(texts, answer, 'x', 'flip shiny', reveal)}</div>
    <div class="display centered verdict in slam" style="--t: ${at(reveal, 0.35)}; top: 1340px">${q.answer}</div>
    <p class="q-line in rise" style="--t: ${at(reveal, 1.1)}; top: 1500px">${q.others} ${texts.quiz.more}</p>
    <p class="q-line send in rise" style="--t: ${at(reveal, 2)}; top: 1610px">${texts.quiz.send}</p>`;
}

function qhigher(texts, start) {
  const q = texts.quiz.higher;
  const { first, ask, reveal, rounds } = QUIZ.higher;
  const period = at(ask, reveal);
  const opens = rounds.map((_, index) => at(start, first + index * period));
  const result = at(opens[rounds.length - 1], period);
  cue(at(start, 0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset) => cue(at(start, offset), 'impact', 0.7));
  const layers = rounds.map((round, index) => {
    const open = opens[index];
    const turn = at(open, ask);
    const end = index + 1 < rounds.length ? opens[index + 1] : result;
    const leftWon = round.winner === 'left';
    const [leftValue, rightValue] = round.values;
    ticks(open, ask);
    cue(open, 'whoosh', 0.45);
    cue(turn, 'impact', 0.5);
    cue(at(turn, 0.25), 'correct', 1);
    const value = (side, amount, won) =>
      `<div class="display value ${side === 'left' ? 'mine' : 'theirs'} in pop" style="--t: ${turn}; top: 1250px; ${round.suffix ? 'font-size: 66px' : ''}">${amount}${round.suffix}${won ? '<em>+1</em>' : ''}<small>${q.metrics[index]}</small></div>`;
    return `<div class="layer state" style="--start: ${open}; --end: ${end}">
      <div class="chip q-step">${fill(q.step, { n: index + 1 })}</div>
      <div class="panel question" style="top: 650px"><strong data-fit>${q.questions[index]}</strong></div>
      <div class="versus q-versus">
        <div class="mine ${leftWon ? '' : 'lost'}" style="--t: ${turn}">${card(texts, round.left, 'x', 'flip shiny', at(open, 0.15))}</div>
        <div class="display vs" style="--t: ${turn}">VS</div>
        <div class="theirs ${leftWon ? 'lost' : ''}" style="--t: ${turn}">${card(texts, round.right, 'o', 'flip shiny', at(open, 0.3))}</div>
        ${countdown(ask, open, 'mini hide', `style="--t: ${turn}"`)}
      </div>
      ${value('left', leftValue, leftWon)}${value('right', rightValue, !leftWon)}
      <div class="display centered verdict in slam" style="--t: ${at(turn, 0.25)}; top: 1420px">${q.correct}</div>
    </div>`;
  });
  cue(result, 'impact', 1);
  cue(at(result, 0.3), 'win', 0.8);
  return `${titleLines(q.hook, start)}
    ${layers.join('')}
    <div class="layer state" style="--start: ${result}; --end: ${NEVER}">
      <div class="display centered in slam" style="--t: ${result}; top: 800px; font-size: 140px; color: var(--volt)">${q.result}</div>
      <p class="q-line in rise" style="--t: ${at(result, 0.6)}; top: 1080px">${texts.quiz.more}</p>
      <p class="q-line send in rise" style="--t: ${at(result, 1.3)}; top: 1180px">${texts.quiz.send}</p>
    </div>
    <p class="q-note">${texts.quiz.note}</p>`;
}

function qtop(texts, start) {
  const q = texts.quiz.top;
  const { ask: askOffset, seconds, gap, entries } = QUIZ.top;
  const ask = at(start, askOffset);
  const reveal = at(ask, seconds);
  const total = entries.length;
  const timeOf = (rank) => at(reveal, (total - rank) * gap);
  const done = at(timeOf(1), 0.6);
  cue(at(start, 0.05), 'whoosh', 0.8);
  [0.35, 0.7, 1.05].forEach((offset, index) => cue(at(start, offset), 'impact', index === 2 ? 1 : 0.6));
  ticks(ask, seconds);
  entries.forEach((_, index) => cue(timeOf(index + 1), 'correct', index === 0 ? 1 : 0.5, 0.9 + ((total - index) / total) * 0.4));
  cue(done, 'win', 0.9);
  const rows = entries.map(([name, goals], index) => {
    const rank = index + 1;
    const time = timeOf(rank);
    return `<div class="q-row ${rank === 1 ? 'first' : ''}">
      <b>${rank}</b>
      <div class="q-cell"><span class="q-hide">${q.hidden}</span><span class="q-show in rise" style="--t: ${time}">${name}</span></div>
      <div class="q-cell"><span class="q-show q-val in rise" style="--t: ${time}">${goals}<small>${q.goals}</small></span></div>
    </div>`;
  });
  return `${titleLines(q.hook, start)}
    <div class="q-list in rise" style="--t: ${at(start, 1.4)}">${rows.join('')}</div>
    <div class="layer state" style="--start: ${ask}; --end: ${reveal}">
      ${countdown(seconds, ask, 'mini', 'style="top: 1590px; left: 465px"')}
      <p class="q-seconds" style="top: 1750px">${q.seconds}</p>
    </div>
    <div class="display centered in slam" style="--t: ${done}; top: 1590px; font-size: 100px; color: var(--volt)">${q.done}</div>
    <p class="q-line in rise" style="--t: ${at(done, 0.6)}; top: 1710px">${texts.quiz.more} ${texts.quiz.send}</p>
    <p class="q-note">${q.note}</p>`;
}

function phone(side, name, criteria, time, content) {
  return `<div class="q-phone ${side} in ${side === 'you' ? 'from-left' : 'from-right'}" style="--t: ${time}">
    <i class="q-notch"></i>
    <div class="q-player"><i>${name.charAt(0).toUpperCase()}</i><span>${name}</span></div>
    <div class="q-criteria">${criteria}</div>
    ${content}
  </div>`;
}

function stamp(kind, text, time, top = null) {
  const style = top === null ? '' : ` style="top: ${top}px"`;
  return `<div class="q-stamp ${kind}"${style}><strong class="display in slam" style="--t: ${time}">${text}</strong></div>`;
}

function qauction(texts, start) {
  const q = texts.quiz.auction;
  const plan = QUIZ.auction;
  const time = (offset) => at(start, offset);
  const bids = plan.bids.map((bid) => ({ ...bid, at: time(bid.at) }));
  const [, rivalBid, bluff] = bids;
  const dare = time(plan.dare);
  const proof = time(plan.proof);
  const timeUp = time(plan.timeUp);
  const caught = time(plan.caught);
  const call = time(plan.call);
  const goal = bluff.amount;
  const names = plan.names.map((name) => ({
    ...name,
    from: time(name.typed[0]),
    until: time(name.typed[1]),
    release: time(name.at + 0.1),
    at: time(name.at),
  }));
  const stuck = { text: plan.stuck.text, from: time(plan.stuck.typed[0]), until: time(plan.stuck.typed[1]), release: timeUp };
  let named = 0;
  const counted = [[proof, 0]].concat(names.filter((name) => name.correct).map((name) => [name.at, (named += 1)]));

  cue(time(0.05), 'whoosh', 0.8);
  cue(time(0.3), 'impact', 0.6);
  cue(time(0.6), 'impact', 1);
  cue(time(plan.phones), 'whoosh', 0.5);
  bids.forEach((bid) => cue(bid.at, bid.side === 'you' ? 'tick' : 'impact', bid.side === 'you' ? 0.8 : 0.5));
  cue(at(dare, -0.05), 'whoosh', 0.6);
  cue(dare, 'impact', 1);
  cue(proof, 'whistle', 0.35);
  names.forEach((name, index) => cue(name.at, name.correct ? 'correct' : 'wrong', name.correct ? 0.6 : 0.8, 1 + index * 0.05));
  [1, 0.75, 0.5, 0.25].forEach((left, index) => cue(at(timeUp, -left), 'tick', 0.5, 1.2 + index * 0.1));
  cue(timeUp, 'whistle', 0.8);
  cue(caught, 'impact', 1);
  cue(at(caught, 0.15), 'win', 0.8);
  cue(call, 'impact', 0.6);

  const criteria = q.criteria;
  const yourPhone = phone(
    'you',
    texts.sides.you,
    criteria,
    time(plan.phones),
    `<div class="layer state" style="--start: ${start}; --end: ${proof}">
      <p class="q-label">${q.bid}</p>
      <div class="display q-bid" ${scripted('steps', [[start, '–']].concat(bids.filter((bid) => bid.side === 'you').map((bid) => [bid.at, String(bid.amount)])))}>–</div>
      <div class="q-btn press-twice" style="--t: ${at(bids[0].at, -0.25)}; --again: ${at(bluff.at, -0.25)}" ${scripted('steps', [
        [start, fill(texts.auction.raise, { amount: bids[0].amount })],
        [rivalBid.at, fill(texts.auction.raise, { amount: bluff.amount })],
      ])}>${fill(texts.auction.raise, { amount: bids[0].amount })}</div>
    </div>
    <div class="layer state" style="--start: ${proof}; --end: ${NEVER}">
      ${countdown(plan.proofSeconds, proof, 'mini', 'style="top: 228px; left: 151px"', { rate: plan.proofSeconds / (plan.timeUp - plan.proof), urgent: 10 })}
      <p class="q-progress" ${scripted('steps', counted.map(([moment, count]) => [moment, fill(texts.auction.progress, { named: count, bid: goal })]))}>${fill(texts.auction.progress, { named: 0, bid: goal })}</p>
      ${typing(names.concat(stuck), texts.auction.search, '', proof)}
      <div class="q-said">${names.map((name) => `<div class="${name.correct ? 'good' : 'bad'} in pop" style="--t: ${name.at}"><span>${name.text}</span><b>${name.correct ? '✓' : '✗'}</b></div>`).join('')}</div>
      ${stamp('lose', q.timeUp, timeUp)}
    </div>`,
  );
  const rivalPhone = phone(
    'rival',
    plan.rival,
    criteria,
    time(plan.phones + 0.1),
    `<div class="layer state" style="--start: ${start}; --end: ${proof}">
      <p class="q-label">${q.bid}</p>
      <div class="display q-bid" ${scripted('steps', [[start, '–'], [rivalBid.at, String(rivalBid.amount)]])}>–</div>
      <div class="q-btn press-twice" style="--t: ${at(rivalBid.at, -0.25)}; --again: ${at(dare, -0.25)}" ${scripted('steps', [
        [start, fill(texts.auction.raise, { amount: rivalBid.amount }), 'raise'],
        [time(plan.armed), texts.auction.challenged, 'dare'],
      ])}>${fill(texts.auction.raise, { amount: rivalBid.amount })}</div>
    </div>
    <div class="layer state" style="--start: ${proof}; --end: ${NEVER}">
      <p class="q-label">${q.counted}</p>
      <div class="display q-bid small" ${scripted('steps', counted.map(([moment, count]) => [moment, `${count}/${goal}`]))}>0/${goal}</div>
      ${stamp('win', q.won, caught)}
    </div>`,
  );
  const bubbles = plan.bubbles.map(
    ({ side, from, until }, index) =>
      `<div class="q-bubble ${side} state" style="--start: ${time(from)}; --end: ${time(until)}">${q.bubbles[index]}</div>`,
  );
  return `<div class="display centered q-lead in slam" style="--t: ${time(0.3)}" data-fit>${q.lead}</div>
    <div class="display centered q-ask in slam" style="--t: ${time(0.6)}" data-fit>${q.ask}</div>
    ${bubbles.join('')}
    ${yourPhone}
    ${rivalPhone}
    <div class="layer state" style="--start: ${dare}; --end: ${proof}"><div class="q-shout dare"><strong class="display in slam" style="--t: ${dare}">${texts.auction.challenged}</strong></div></div>
    <div class="layer state" style="--start: ${caught}; --end: ${NEVER}">
      <div class="q-shout caught"><strong class="display in slam" style="--t: ${caught}">${q.caught}</strong></div>
      <p class="q-winner in rise" style="--t: ${at(caught, 0.4)}"><span>${fill(q.winner, { name: plan.rival })}</span></p>
    </div>
    <div class="display centered q-call in slam" style="--t: ${call}">${q.call}</div>
    <p class="q-line in rise" style="--t: ${at(call, 0.5)}; top: 1545px">${q.send}</p>
    <p class="q-note">${q.note}</p>`;
}

function showdown(texts, q, round, index, from, until, time) {
  const flip = time(round.flip);
  const reveal = time(round.reveal);
  const verdict = time(round.verdict);
  const label = fill(q.questionLabel, { n: round.number });
  const [mine, theirs] = round.values;
  const finalRound = index === q.questions.length - 1;
  return `<div class="layer state" style="--start: ${from}; --end: ${until}">
    <div class="panel d-qback state" style="--start: ${from}; --end: ${flip}; top: 420px"><small>${label}</small><b class="display">?</b></div>
    <div class="panel d-question flip" style="--t: ${flip}; top: 420px"><small>${label}</small><strong data-fit>${q.questions[index]}</strong></div>
    <div class="versus d-table">
      <div class="mine"><div class="slot">+</div>${card(texts, round.mine, 'x', 'flip shiny', time(round.played))}</div>
      <div class="display vs">VS</div>
      <div class="theirs">
        <div class="display back" style="--t: ${time(round.rival)}; --turned: ${reveal}">?</div>
        <div class="lost" style="--t: ${verdict}">${card(texts, round.theirs, 'o', 'flip shiny', at(reveal, 0.15))}</div>
      </div>
    </div>
    <div class="display value mine in pop" style="--t: ${at(reveal, 0.45)}; top: 940px">${mine}<em>+1</em><small>${q.metrics[index]}</small></div>
    <div class="display value theirs in pop" style="--t: ${at(reveal, 0.45)}; top: 940px">${theirs}<small>${q.metrics[index]}</small></div>
    <div class="display centered verdict in slam ${finalRound ? 'd-won' : ''}" style="--t: ${verdict}; top: 1085px">${finalRound ? q.won : q.roundWon}</div>
  </div>`;
}

function qduel(texts, start) {
  const q = texts.quiz.duel;
  const plan = QUIZ.duel;
  const time = (offset) => at(start, offset);
  const intro = time(plan.intro);
  const final = time(plan.final);
  const [sixth, last] = plan.rounds;
  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset) => cue(time(offset), 'impact', 0.7));
  plan.hand.forEach((_, index) => cue(time(plan.dealt + index * plan.deal), 'tick', 0.5, 0.9 + index * 0.05));
  cue(intro, 'whoosh', 0.6);
  plan.rounds.forEach((round) => {
    cue(time(round.flip), 'whoosh', 0.6);
    cue(time(round.rival), 'tick', 0.6);
    cue(time(round.played), 'impact', 0.6);
    cue(time(round.reveal), 'whoosh', 0.5);
    cue(time(round.reveal + 0.15), 'impact', 0.7);
    cue(time(round.verdict), 'correct', 1);
  });
  cue(time(last.verdict + 0.1), 'win', 1);
  cue(time(plan.twist), 'impact', 0.5);
  const turns = [
    [intro, 'you'],
    [final, 'you'],
  ];
  const scores = {
    you: [
      [intro, '2'],
      [time(sixth.verdict + 0.1), '3'],
      [time(last.verdict + 0.1), '4'],
    ],
    rival: [[intro, '3']],
  };
  const dealt = plan.hand.map((key, index) => card(texts, key, 'x', 'in pop', time(plan.dealt + index * plan.deal))).join('');
  return `<div class="layer state" style="--start: ${start}; --end: ${intro}">
      ${titleLines(q.title, start)}
      <p class="q-line in rise" style="--t: ${time(1.1)}; top: 470px">${q.rule}</p>
      <div class="panel in rise" style="--t: ${time(1.4)}; top: 570px"><small>${q.conceptLabel}</small><strong data-fit>${q.concept}</strong></div>
      <div class="d-hand" style="top: 765px">${dealt}</div>
      <p class="q-line in rise" style="--t: ${time(3)}; top: 1240px">${q.how}</p>
    </div>
    <div class="layer state" style="--start: ${intro}; --end: ${NEVER}">
      ${scoreboard(texts, intro, turns, scores, 160)}
      <div class="chip q-step" style="top: 345px" ${scripted('steps', [[intro, fill(q.round, { n: sixth.number })], [final, q.lastRound]])}>${fill(q.round, { n: sixth.number })}</div>
      <p class="q-note">${texts.quiz.note}</p>
    </div>
    ${showdown(texts, q, sixth, 0, intro, final, time)}
    <div class="layer state" style="--start: ${intro}; --end: ${final}">
      <p class="d-label" style="top: 1228px">${q.handLabel}</p>
      <div class="d-hand" style="top: 1278px">
        <div class="d-slot chosen" style="--t: ${time(sixth.chosen)}">${card(texts, sixth.mine, 'x', 'spent', time(sixth.played))}</div>
        <div class="d-slot">${card(texts, last.mine, 'x')}</div>
      </div>
      <p class="q-line state" style="--start: ${time(sixth.flip + 0.4)}; --end: ${time(sixth.verdict)}; top: 1540px">${q.pick}</p>
    </div>
    ${showdown(texts, q, last, 1, final, NEVER, time)}
    <div class="layer state" style="--start: ${final}; --end: ${NEVER}">
      <p class="d-label" style="top: 1228px">${q.lastCard}</p>
      <div class="d-hand" style="top: 1278px">${card(texts, last.mine, 'x', 'spent', time(last.played))}</div>
      <p class="q-line state" style="--start: ${time(plan.final + 0.2)}; --end: ${time(last.reveal)}; top: 1540px">${q.waiting}</p>
      <p class="q-line send in rise" style="--t: ${time(plan.twist)}; top: 1540px">${q.twist}</p>
      <p class="q-line in rise" style="--t: ${time(plan.lesson)}; top: 1640px">${q.lesson}</p>
    </div>`;
}

function qcareer(texts, start) {
  const q = texts.quiz.career;
  const { first, period, hold, answer, clubs } = QUIZ.career;
  const total = clubs.length;
  const opens = clubs.map((_, index) => at(start, first + index * period));
  const reveal = at(opens[total - 1], hold);
  cue(at(start, 0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(at(start, offset), 'impact', index === 1 ? 1 : 0.6));
  const rows = clubs.map((club, index) => {
    const open = opens[index];
    const until = index + 1 < total ? opens[index + 1] : reveal;
    cue(open, 'impact', 0.55, 0.9 + index * 0.06);
    ticks(at(open, 0.6), Math.floor(until - open - 0.6));
    return `<div class="q-career-row">
      <div class="q-worth">${total - index}<small>${q.worth}</small></div>
      <span class="q-hide">${q.hidden}</span>
      <div class="q-club in rise" style="--t: ${open}">${appCrest(club.crest)}<div><strong>${club.name}</strong><small>${club.years}</small></div></div>
      <i class="q-focus state" style="--start: ${open}; --end: ${until}"></i>
    </div>`;
  });
  const values = clubs.map((_, index) => [opens[index], fill(q.value, { n: total - index }), null]);
  const [given, family] = FOOTBALLERS[answer].name.toLocaleUpperCase('en-US').split(' ');
  cue(reveal, 'whoosh', 0.7);
  cue(at(reveal, 0.3), 'correct', 1);
  cue(at(reveal, 0.5), 'win', 0.8);
  return `${titleLines(q.hook, start)}
    <p class="q-line in rise" style="--t: ${at(start, 1)}; top: 452px; font-size: 42px; color: var(--body)">${q.rule}</p>
    <div class="q-career in rise" style="--t: ${at(start, 1.3)}">${rows.join('')}</div>
    <div class="layer state" style="--start: ${opens[0]}; --end: ${reveal}">
      <div class="q-now"><span>${q.now}</span><strong ${scripted('steps', values)}>${fill(q.value, { n: total })}</strong></div>
    </div>
    <div class="q-answer" style="top: 1330px; left: 90px; width: 320px; height: 320px; --u: 1.48">${card(texts, answer, 'x', 'flip shiny', reveal)}</div>
    <div class="display q-name in slam" style="--t: ${at(reveal, 0.35)}">${given}<br />${family}</div>
    <p class="q-side in rise" style="--t: ${at(reveal, 1.1)}; top: 1545px">${q.ask}<br />${texts.quiz.more}</p>
    <p class="q-side send in rise" style="--t: ${at(reveal, 1.9)}; top: 1680px">${q.send}</p>
    <p class="q-note">${q.note}</p>`;
}

function qwho(texts, start) {
  const q = texts.quiz.who;
  const shared = texts.quiz.career;
  const { first, period, hold, answer, clues } = QUIZ.who;
  const total = clues.length;
  const opens = clues.map((_, index) => at(start, first + index * period));
  const reveal = at(opens[total - 1], hold);
  cue(at(start, 0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(at(start, offset), 'impact', index === 1 ? 1 : 0.6));
  const rows = clues.map((clue, index) => {
    const open = opens[index];
    const until = index + 1 < total ? opens[index + 1] : reveal;
    const { title, detail } = q.clues[index];
    cue(open, 'impact', 0.55, 0.9 + index * 0.06);
    ticks(at(open, 0.6), Math.floor(until - open - 0.6));
    const mark = clue.crest ? appCrest(clue.crest) : `<b class="q-badge display">${clue.badge}</b>`;
    return `<div class="q-career-row">
      <div class="q-worth">${total - index}<small>${shared.worth}</small></div>
      <span class="q-hide">${shared.hidden}</span>
      <div class="q-club in rise" style="--t: ${open}">${mark}<div><strong>${title}</strong>${detail ? `<small>${detail}</small>` : ''}</div></div>
      <i class="q-focus state" style="--start: ${open}; --end: ${until}"></i>
    </div>`;
  });
  const values = clues.map((_, index) => [opens[index], fill(shared.value, { n: total - index }), null]);
  const [given, family] = FOOTBALLERS[answer].name.toLocaleUpperCase('tr-TR').split(' ');
  cue(reveal, 'whoosh', 0.7);
  cue(at(reveal, 0.3), 'correct', 1);
  cue(at(reveal, 0.5), 'win', 0.8);
  cue(at(reveal, 1.3), 'impact', 0.7);
  return `${titleLines(q.hook, start)}
    <div class="q-career who in rise" style="--t: ${at(start, 1.1)}">${rows.join('')}</div>
    <div class="layer state" style="--start: ${opens[0]}; --end: ${reveal}">
      <div class="q-now"><span>${shared.now}</span><strong ${scripted('steps', values)}>${fill(shared.value, { n: total })}</strong></div>
    </div>
    <div class="q-answer" style="top: 1330px; left: 90px; width: 320px; height: 320px; --u: 1.48">${card(texts, answer, 'x', 'flip shiny', reveal)}</div>
    <div class="display q-name in slam" style="--t: ${at(reveal, 0.35)}">${given}<br />${family}</div>
    <p class="display q-side send who-ask in slam" style="--t: ${at(reveal, 1.3)}">${q.ask.join('<br />')}</p>`;
}

function qcount(texts, start) {
  const q = texts.quiz.count;
  const { first, step, clubs, answers, more } = COUNT;
  const time = (offset) => at(start, offset);
  const shown = answers.map((_, index) => time(first + index * step));
  const last = shown[shown.length - 1];
  const extras = at(last, 1.3);
  const closing = at(last, 2.4);
  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7, 1.05].forEach((offset, index) => cue(time(offset), 'impact', index === 2 ? 1 : 0.6));
  const cells = answers
    .map((entry, index) => {
      cue(shown[index], 'whoosh', 0.45);
      cue(at(shown[index], 0.2), 'correct', 0.7, 0.95 + index * 0.05);
      return `<div class="count-answer">
        <div class="count-ghost in pop" style="--t: ${time(0.9 + index * 0.08)}"><b class="display">${index + 1}</b></div>
        <div class="count-filled in pop" style="--t: ${shown[index]}">${card(texts, entry.key, 'x', 'flip shiny', shown[index])}<p class="count-club">${appCrest(clubs[entry.club])}<span>${entry.years}</span></p></div>
      </div>`;
    })
    .join('');
  cue(at(last, 0.9), 'win', 0.8);
  cue(closing, 'impact', 0.7);
  return `${titleLines(q.hook, start)}
    <div class="count-answers">${cells}</div>
    <p class="count-more in rise" style="--t: ${extras}">${q.more}<br /><strong>${more.join(' · ')}</strong></p>
    <div class="display centered q-call count-call in slam" style="--t: ${closing}" data-fit>${q.call}</div>
    <p class="q-note">${q.note}</p>`;
}

function qxox(texts, start) {
  const q = texts.quiz.xox;
  const { clubs, cells, first, gap, ask } = QUIZ.xox;
  const time = (offset) => at(start, offset);
  const asked = time(ask);
  let order = 0;
  cue(time(0.1), 'impact', 0.5);
  cue(asked, 'impact', 1);
  cue(at(asked, 0.2), 'whoosh', 0.6);
  const columns = q.columns.map((name, index) => `<div class="header in pop" style="--t: ${time(0.4 + index * 0.08)}">${name}</div>`);
  const rows = q.rows.map((name, row) => {
    const header = `<div class="header club in pop" style="--t: ${time(0.6 + row * 0.08)}">${appCrest(clubs[row])}<span>${name}</span></div>`;
    const line = cells[row]
      .map((filled) => {
        if (!filled) {
          return `<div class="cell open" style="--t: ${asked}"><b class="display">?</b></div>`;
        }
        const shown = time(first + order * gap);
        order += 1;
        cue(shown, filled.side === 'x' ? 'correct' : 'impact', 0.55);
        return `<div class="cell ${filled.side}" style="--t: ${shown}"><i class="ring"></i>${card(texts, filled.key, filled.side, 'flip shiny', shown)}</div>`;
      })
      .join('');
    return header + line;
  });
  return `<div class="display title in slam" style="--t: ${time(0.1)}">${texts.grid.title}</div>
    <p class="rule-text in rise" style="--t: ${time(0.25)}">${texts.grid.rule}</p>
    <div class="board"><div class="grid"><div></div>${columns.join('')}${rows.join('')}</div></div>
    <div class="display centered q-call xox-ask in slam" style="--t: ${asked}" data-fit>${q.ask}</div>`;
}

function qchain(texts, start) {
  const q = texts.quiz.chain;
  const plan = QUIZ.chain;
  const time = (offset) => at(start, offset);
  const seed = { ...plan.seed, at: time(plan.seed.at) };
  const said = plan.links.map((link) => ({ ...link, at: time(link.at) }));
  const links = [seed].concat(said);
  const last = said[said.length - 1];
  const timeUp = time(plan.timeUp);
  const won = time(plan.won);
  const call = time(plan.call);
  const stuckRate = plan.stuckSeconds / (plan.timeUp - plan.links[plan.links.length - 1].at);
  const sides = { ...texts, sides: { ...texts.sides, rival: plan.rival } };

  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(time(offset), 'impact', index === 1 ? 1 : 0.6));
  cue(seed.at, 'whoosh', 0.6);
  cue(at(seed.at, 0.2), 'impact', 0.5);
  said.forEach((link) => {
    cue(link.at, 'whoosh', 0.5);
    cue(at(link.at, 0.25), 'correct', link.side === 'x' ? 0.8 : 0.5);
  });
  for (let left = plan.stuckSeconds - 1; left >= 1; left -= 1) {
    const share = (plan.stuckSeconds - left) / plan.stuckSeconds;
    cue(at(last.at, (plan.stuckSeconds - left) / stuckRate), 'tick', 0.3 + share * 0.35, 0.9 + share * 0.6);
  }
  cue(timeUp, 'whistle', 0.8);
  cue(at(timeUp, 0.1), 'impact', 1);
  cue(won, 'win', 0.9);
  cue(call, 'impact', 0.6);

  const turns = [[seed.at, 'you', 20]]
    .concat(
      said.map((link, index) => {
        const next = said[index + 1];
        const side = link.side === 'x' ? 'rival' : 'you';
        return next ? [link.at, side, next.seconds] : [link.at, side, plan.stuckSeconds, stuckRate, plan.urgent];
      }),
    )
    .concat([[timeUp, 'done', 0, 1, 1]]);
  const [yours, theirs] = plan.scores;
  const scores = {
    you: [
      [seed.at, String(yours)],
      [won, String(yours + 1)],
    ],
    rival: [[seed.at, String(theirs)]],
  };
  const turnTexts = [[seed.at, texts.chain.yourTurn, 'you']]
    .concat(said.map((link) => [link.at, link.side === 'x' ? texts.chain.theirTurn : texts.chain.yourTurn, link.side === 'x' ? 'rival' : 'you']));
  const vias = [[seed.at, '']].concat(said.map((link) => [link.at, fill(texts.chain.via, { club: link.club })]));
  const cards = links.map((link, index) => {
    const until = index + 1 < links.length ? links[index + 1].at : NEVER;
    return `<div class="layer state" style="--start: ${link.at}; --end: ${until}">${card(texts, link.footballer, link.side, 'flip shiny', link.at)}</div>`;
  });
  const trail = said.map((link, index) => {
    const previous = FOOTBALLERS[links[index].footballer];
    return `<div class="node in pop" style="--t: ${link.at}"><i><img src="/portraits/${previous.id}.webp" alt="" /></i>${previous.short}</div><div class="link in pop" style="--t: ${at(link.at, 0.1)}">${link.club}</div>`;
  });
  const entries = said
    .filter((link) => link.typed)
    .map((link) => ({
      text: FOOTBALLERS[link.footballer].name,
      from: time(link.typed[0]),
      until: time(link.typed[1]),
      release: at(link.at, 0.1),
    }));

  return `${titleLines(q.hook, start)}
    <p class="q-line q-rule in rise" style="--t: ${time(1)}">${q.rule}</p>
    <p class="centered last-label q-round in rise" style="--t: ${time(1.5)}">${q.round}</p>
    ${scoreboard(sides, time(1.5), turns, scores, 576)}
    <div class="trail">${trail.join('')}</div>
    <p class="centered last-label in rise" style="--t: ${time(1.9)}">${texts.chain.last}</p>
    <div class="last">${cards.join('')}</div>
    <div class="layer state" style="--start: ${start}; --end: ${timeUp}">
      <p class="centered via" ${scripted('steps', vias)}></p>
      <div class="display centered turn in rise" style="--t: ${at(seed.at, 0.2)}" ${scripted('steps', turnTexts)}>${texts.chain.yourTurn}</div>
    </div>
    <div class="layer state" style="--start: ${start}; --end: ${last.at}">
      ${typing(entries, texts.chain.search, 'in rise', at(seed.at, 0.2))}
    </div>
    <div class="layer state" style="--start: ${last.at}; --end: ${timeUp}">
      <p class="q-line q-need in rise" style="--t: ${at(last.at, 0.4)}">${q.need}</p>
    </div>
    <div class="layer state" style="--start: ${timeUp}; --end: ${NEVER}">
      <div class="q-shout caught"><strong class="display in slam" style="--t: ${timeUp}">${q.timeUp}</strong></div>
    </div>
    ${stamp('win', q.won, won)}
    <div class="display centered q-call in slam" style="--t: ${call}" data-fit>${q.call}</div>
    <p class="q-line q-hint in rise" style="--t: ${time(plan.hint)}">${q.hint} ${texts.quiz.more}</p>
    <p class="q-line q-hint send in rise" style="--t: ${time(plan.send)}">${q.send}</p>
    <p class="q-note">${q.note}</p>`;
}

function stints(list) {
  return `<div class="stints">${list.map(([club, years]) => `<span>${appCrest(SHIRT_CLUBS[club].crest)}${years}</span>`).join('')}</div>`;
}

function shirtCards(texts, players, time) {
  return players
    .map((player) => {
      const shown = time(player.at);
      cue(shown, 'impact', 0.55);
      return `<div class="shirt in pop" style="--t: ${shown}">${card(texts, player.key, 'x', 'shiny', shown)}${stints(player.stints)}</div>`;
    })
    .join('');
}

function shirts(texts, start) {
  const r = texts.reel.shirts;
  const time = (offset) => at(start, offset);
  const [first] = SHIRTS.pairs;
  const { twist } = SHIRTS;
  const call = time(SHIRTS.call);
  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(time(offset), 'impact', index === 1 ? 1 : 0.6));

  const pairs = SHIRTS.pairs.map((pair, index) => {
    const from = time(pair.at);
    const next = SHIRTS.pairs[index + 1]?.at ?? twist.at;
    const local = (offset) => at(from, offset);
    const [home, away] = pair.clubs.map((club) => SHIRT_CLUBS[club]);
    cue(at(from, -0.1), 'whoosh', 0.7);
    cue(at(from, 0.15), 'impact', 0.8);
    return `<div class="layer state" style="--start: ${from}; --end: ${time(next)}">
      <div class="matchup in slam" style="--t: ${local(0.1)}"><i>${appCrest(home.crest)}</i><strong class="display" data-fit>${home.name}<em> × </em>${away.name}</strong><i>${appCrest(away.crest)}</i></div>
      <p class="centered day in rise" style="--t: ${local(0.3)}">${r.days[pair.day]}</p>
      <div class="shirt-grid ${pair.players.length > 2 ? '' : 'wide'}">${shirtCards(texts, pair.players, local)}</div>
    </div>`;
  });

  const twistFrom = time(twist.at);
  const twistLocal = (offset) => at(twistFrom, offset);
  cue(at(twistFrom, -0.1), 'whoosh', 0.7);
  cue(at(twistFrom, 0.7), 'correct', 0.9);
  cue(call, 'impact', 0.8);
  cue(at(call, 0.2), 'win', 0.6);
  const crests = twist.clubs
    .map((club, index) => `<i class="in pop" style="--t: ${twistLocal(0.6 + index * 0.12)}">${appCrest(SHIRT_CLUBS[club].crest)}</i>`)
    .join('');
  const duos = SHIRTS.pairs
    .map((pair, index) => {
      const [home, away] = pair.clubs.map((club) => `<i>${appCrest(SHIRT_CLUBS[club].crest)}</i>`);
      return `<div class="duo in pop" style="--t: ${time(1 + index * 0.2)}">${home}<em class="display">×</em>${away}</div>`;
    })
    .join('');

  return `<div class="display mark">CHALLENGE<span>GOAL</span></div>
    <div class="layer state" style="--start: ${start}; --end: ${time(first.at)}">
      <p class="eyebrow centered reel-eyebrow in rise" style="--t: ${time(0.1)}">${r.eyebrow}</p>
      ${titleLines(r.hook, start, 'reel-title')}
      <div class="crest-row hook-duos">${duos}</div>
    </div>
    ${pairs.join('')}
    <div class="layer state" style="--start: ${twistFrom}; --end: ${NEVER}">
      ${titleLines(r.twist, twistFrom, 'reel-title twist')}
      <div class="crest-row">${crests}</div>
      <div class="shirt-grid twist">${shirtCards(texts, twist.players, twistLocal)}</div>
    </div>
    <div class="display centered q-call in slam" style="--t: ${call}" data-fit>${r.call}</div>
    <p class="q-line reel-more in rise" style="--t: ${at(call, 0.4)}">${r.more}</p>
    <p class="q-note">${r.note}</p>`;
}

function careerLines(labels, own, other) {
  return `<div class="career">${own
    .map((value, index) => `<span class="${value > other[index] ? 'lead' : ''}"><small>${labels[index]}</small>${value}</span>`)
    .join('')}</div>`;
}

function pick(texts, start) {
  const r = texts.reel.pick;
  const time = (offset) => at(start, offset);
  const total = PICKS.pairs.length;
  const call = time(PICKS.first + total * PICKS.period);
  const score = at(call, PICKS.score);
  const [home, away] = PICKS.clubs.map((club) => SHIRT_CLUBS[club]);
  const side = (club, entry, other, shown, tone) =>
    `<div class="pick-side">
      ${card(texts, entry.key, tone, 'flip shiny', shown)}
      <p class="pick-club">${appCrest(club.crest)}${club.name}</p>
      ${careerLines(r.stats, entry.career, other.career)}
    </div>`;

  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(time(offset), 'impact', index === 1 ? 1 : 0.6));
  const rounds = PICKS.pairs.map((pair, index) => {
    const from = time(PICKS.first + index * PICKS.period);
    const until = index + 1 < total ? at(from, PICKS.period) : call;
    cue(at(from, -0.1), 'whoosh', 0.7);
    cue(at(from, 0.2), 'impact', 0.7);
    [0.8, 0.5, 0.25].forEach((left, tick) => cue(at(until, -left), 'tick', 0.45, 1 + tick * 0.12));
    return `<div class="layer state" style="--start: ${from}; --end: ${until}">
      <div class="pick-head in slam" style="--t: ${from}"><span class="chip">${fill(r.step, { n: index + 1, total })}</span><strong class="display">${r.roles[pair.role]}</strong></div>
      <div class="pick-row">
        ${side(home, pair.home, pair.away, at(from, 0.15), 'x')}
        <div class="display pick-versus in pop" style="--t: ${at(from, 0.3)}">VS</div>
        ${side(away, pair.away, pair.home, at(from, 0.25), 'o')}
      </div>
      <div class="pick-timer"><i style="--t: ${from}; --d: ${until - from}"></i></div>
    </div>`;
  });

  cue(at(call, -0.1), 'whoosh', 0.7);
  cue(call, 'impact', 0.9);
  cue(score, 'impact', 0.8);
  cue(at(score, 0.2), 'win', 0.6);
  const recap = PICKS.pairs
    .map((pair, index) => {
      const shown = at(call, 0.3 + index * 0.1);
      return `<div class="recap-row in rise" style="--t: ${shown}"><b>${index + 1}</b><small>${r.roles[pair.role]}</small><span>${
        FOOTBALLERS[pair.home.key].short
      }</span><em>—</em><span>${FOOTBALLERS[pair.away.key].short}</span></div>`;
    })
    .join('');
  const duo = `<div class="duo in pop" style="--t: ${time(1)}"><i>${appCrest(home.crest)}</i><em class="display">×</em><i>${appCrest(away.crest)}</i></div>`;

  return `<div class="display mark">CHALLENGE<span>GOAL</span></div>
    <div class="layer state" style="--start: ${start}; --end: ${time(PICKS.first)}">
      <p class="eyebrow centered reel-eyebrow in rise" style="--t: ${time(0.1)}">${r.eyebrow}</p>
      ${titleLines(r.hook, start, 'reel-title')}
      <div class="crest-row hook-duos">${duo}</div>
      <p class="q-line pick-lead in rise" style="--t: ${time(1.3)}">${r.lead}</p>
      <p class="q-line send pick-critical in rise" style="--t: ${time(PICKS.critical)}">${r.critical}</p>
    </div>
    ${rounds.join('')}
    <div class="layer state" style="--start: ${call}; --end: ${NEVER}">
      <div class="display centered q-call pick-call in slam" style="--t: ${call}" data-fit>${r.call}</div>
      <div class="recap">${recap}</div>
      <div class="display centered pick-score in slam" style="--t: ${score}" data-fit>${r.score}</div>
    </div>
    <p class="q-note">${r.note}</p>`;
}

function verdict(texts, start) {
  const r = texts.reel.verdict;
  const time = (offset) => at(start, offset);
  const total = VERDICT.rounds.length;
  const call = time(VERDICT.first + total * VERDICT.period);
  const clubLine = (code) => `<p class="pick-club verdict-club">${appCrest(SHIRT_CLUBS[code].crest)}${SHIRT_CLUBS[code].name}</p>`;
  const slots = (from, step, classes) =>
    VERDICT.slots
      .map(
        (slot, index) =>
          `<div class="verdict-slot ${slot} ${classes}" style="--t: ${at(from, index * step)}"><strong class="display">${r.slots[slot]}</strong><em class="display">?</em></div>`,
      )
      .join('');

  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(time(offset), 'impact', index === 1 ? 1 : 0.6));
  cue(time(1.05), 'impact', 0.5);
  [2, 2.25, 2.5].forEach((offset) => cue(time(offset), 'tick', 0.5));
  const crests = `<div class="crest-row verdict-crests">${['GS', 'FB', 'BJK']
    .map((code, index) => `<i class="in pop" style="--t: ${time(1.05 + index * 0.12)}">${appCrest(SHIRT_CLUBS[code].crest)}</i>`)
    .join('')}</div>`;

  const rounds = VERDICT.rounds.map((round, index) => {
    const from = time(VERDICT.first + index * VERDICT.period);
    const until = index + 1 < total ? at(from, VERDICT.period) : call;
    cue(at(from, -0.1), 'whoosh', 0.7);
    round.forEach((_, slot) => cue(at(from, 0.2 + slot * 0.3), 'impact', 0.55 + slot * 0.15));
    [1.4, 1.7, 2].forEach((offset) => cue(at(from, offset), 'tick', 0.45));
    [0.8, 0.5, 0.25].forEach((left, tick) => cue(at(until, -left), 'tick', 0.45, 1 + tick * 0.12));
    const cards = round
      .map(
        (entry, slot) =>
          `<div class="pick-side">${card(texts, entry.key, 'v', 'flip shiny', at(from, 0.15 + slot * 0.3))}${clubLine(entry.club)}</div>`,
      )
      .join('');
    return `<div class="layer state" style="--start: ${from}; --end: ${until}">
      <div class="verdict-head in slam" style="--t: ${from}"><span class="chip">${fill(r.step, { n: index + 1, total })}</span></div>
      <div class="verdict-row">${cards}</div>
      <div class="verdict-slots">${slots(at(from, 1.4), 0.3, 'in pop')}</div>
      <div class="pick-timer verdict-timer"><i style="--t: ${from}; --d: ${until - from}"></i></div>
    </div>`;
  });

  cue(at(call, -0.1), 'whoosh', 0.7);
  cue(call, 'impact', 0.9);
  cue(at(call, 0.3), 'win', 0.6);
  const blanks = VERDICT.slots.map((slot) => `<span class="${slot}"><small>${r.slots[slot]}</small><i></i></span>`).join('');
  const recap = VERDICT.rounds
    .map(
      (_, index) =>
        `<div class="verdict-recap-row in rise" style="--t: ${at(call, 0.4 + index * 0.25)}"><b>${fill(r.round, { n: index + 1 })}</b><div>${blanks}</div></div>`,
    )
    .join('');

  return `<div class="display mark">CHALLENGE<span>GOAL</span></div>
    <div class="layer state" style="--start: ${start}; --end: ${time(VERDICT.first)}">
      ${titleLines(r.hook, start, 'reel-title')}
      ${crests}
      <p class="q-line verdict-lead in rise" style="--t: ${time(1.45)}">${r.lead}</p>
      <div class="verdict-slots verdict-preview">${slots(time(2), 0.25, 'in rise')}</div>
    </div>
    ${rounds.join('')}
    <div class="layer state" style="--start: ${call}; --end: ${NEVER}">
      <div class="display centered q-call verdict-call in slam" style="--t: ${call}" data-fit>${r.call}</div>
      <div class="verdict-recap">${recap}</div>
    </div>`;
}

function crossover(texts, start) {
  const r = texts.reel.crossover;
  const time = (offset) => at(start, offset);
  const { hook, lead, step, hold, groups } = CROSSOVER;
  const duos = (base) =>
    groups
      .map((group, index) => {
        const [home, away] = group.clubs.map((club) => `<i>${appCrest(SHIRT_CLUBS[club].crest)}</i>`);
        return `<div class="duo in pop" style="--t: ${at(base, index * 0.2)}">${home}<em class="display">×</em>${away}</div>`;
      })
      .join('');

  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(time(offset), 'impact', index === 1 ? 1 : 0.6));
  cue(time(1.1), 'impact', 0.5);

  let from = time(hook);
  const layers = groups.map((group) => {
    const until = at(from, lead + (group.players.length - 1) * step + hold);
    const [home, away] = group.clubs.map((club) => SHIRT_CLUBS[club]);
    const base = from;
    cue(at(base, -0.1), 'whoosh', 0.7);
    cue(at(base, 0.15), 'impact', 0.8);
    const cells = group.players
      .map((player, index) => {
        const shown = at(base, lead + index * step);
        cue(shown, 'whoosh', 0.45);
        cue(at(shown, 0.2), 'correct', 0.7, 0.95 + index * 0.05);
        const stints = player.stints.map(([club, years]) => `<span>${appCrest(SHIRT_CLUBS[club].crest)}${years}</span>`).join('');
        return `<div class="count-answer cross-answer">
          <div class="count-ghost in pop" style="--t: ${at(base, 0.3 + index * 0.08)}"><b class="display">${index + 1}</b></div>
          <div class="count-filled in pop" style="--t: ${shown}">${card(texts, player.key, 'x', 'flip shiny', shown)}<p class="cross-stints">${stints}</p></div>
        </div>`;
      })
      .join('');
    from = until;
    return `<div class="layer state" style="--start: ${base}; --end: ${until}">
      <div class="matchup in slam" style="--t: ${at(base, 0.1)}"><i>${appCrest(home.crest)}</i><strong class="display" data-fit>${home.name}<em> × </em>${away.name}</strong><i>${appCrest(away.crest)}</i></div>
      <div class="count-answers cross-answers ${group.players.length > 3 ? '' : 'single'}">${cells}</div>
    </div>`;
  });

  const call = from;
  cue(at(call, -0.1), 'whoosh', 0.7);
  cue(call, 'impact', 0.9);
  cue(at(call, 0.3), 'win', 0.6);

  return `<div class="display mark">CHALLENGE<span>GOAL</span></div>
    <div class="layer state" style="--start: ${start}; --end: ${time(hook)}">
      ${titleLines(r.hook, start, 'reel-title')}
      <p class="q-line cross-lead in rise" style="--t: ${time(1.3)}">${r.lead}</p>
      <div class="crest-row cross-duos">${duos(time(1.1))}</div>
    </div>
    ${layers.join('')}
    <div class="layer state" style="--start: ${call}; --end: ${NEVER}">
      <div class="display centered q-call cross-call in slam" style="--t: ${call}" data-fit>${r.call}</div>
      <div class="crest-row cross-duos cross-end">${duos(at(call, 0.4))}</div>
    </div>`;
}

function maskedName(name) {
  const words = name.toLocaleUpperCase('tr-TR').split(' ');
  const extra = Math.floor(words[0].length * 0.6);
  return words.map((word, wordIndex) =>
    [...word].map((letter, index) => ({ letter, shown: index === 0 || (wordIndex === 0 && index === extra) })),
  );
}

function nameTiles(name, classes, from, step, sound) {
  let count = 0;
  const words = maskedName(name).map((word) => {
    const tiles = word.map(({ letter, shown }) => {
      const shownAt = at(from, count * step);
      count += 1;
      if (sound) cue(shownAt, shown ? 'pop' : 'tick', shown ? 0.7 : 0.3, 0.9 + count * 0.03);
      return `<span class="${shown ? 'shown' : 'hidden'} in pop" style="--t: ${shownAt}">${shown ? letter : ''}</span>`;
    });
    return `<div class="name-word">${tiles.join('')}</div>`;
  });
  return `<div class="name-tiles ${classes}">${words.join('')}</div>`;
}

function scorers(texts, start) {
  const r = texts.reel.scorers;
  const time = (offset) => at(start, offset);
  const { hook, lead, step, clubs } = SCORERS;
  const kickoff = time(hook);
  const goals = SCORERS.goals.map((goal, index) => ({ ...goal, time: at(kickoff, lead + index * step) }));
  const call = at(goals[goals.length - 1].time, step);
  const crestOf = (code) => appCrest(SHIRT_CLUBS[code].crest);

  const digits = (code) => {
    const times = goals.filter((goal) => goal.club === code).map((goal) => goal.time);
    const bounds = [start, kickoff, ...times, NEVER];
    const values = [times.length, 0, ...times.map((_, index) => index + 1)];
    return values
      .map(
        (value, index) =>
          `<span class="state" style="--start: ${bounds[index]}; --end: ${bounds[index + 1]}"><span class="${index > 1 ? 'in slam' : ''}" style="--t: ${bounds[index]}">${value}</span></span>`,
      )
      .join('');
  };
  const [home, away] = clubs;
  const board = `<div class="score-board in pop" style="--t: ${time(1.05)}">
      <i>${crestOf(home)}</i><b class="display">${home}</b>
      <strong class="display">${digits(home)}</strong><em class="display">–</em><strong class="display">${digits(away)}</strong>
      <b class="display">${away}</b><i>${crestOf(away)}</i>
    </div>`;

  cue(time(0.05), 'whoosh', 0.8);
  [0.35, 0.7].forEach((offset, index) => cue(time(offset), 'impact', index === 1 ? 1 : 0.6));
  cue(time(1.05), 'impact', 0.7);
  goals.forEach((_, index) => cue(time(1.6 + index * 0.15), 'tick', 0.5, 1 + index * 0.08));
  cue(at(kickoff, 0.05), 'whistle', 0.8);
  const chips = goals
    .map((goal, index) => `<span class="in pop" style="--t: ${time(1.6 + index * 0.15)}"><i>${crestOf(goal.club)}</i>${goal.minute}'</span>`)
    .join('');

  const layers = goals.map((goal, index) => {
    const until = index + 1 < goals.length ? goals[index + 1].time : call;
    cue(at(goal.time, -0.1), 'whoosh', 0.6);
    cue(goal.time, 'impact', 1);
    cue(at(goal.time, 0.2), 'impact', 0.5);
    return `<div class="layer state" style="--start: ${goal.time}; --end: ${until}">
      <p class="goal-minute display in slam" style="--t: ${goal.time}">${goal.minute}'</p>
      <p class="goal-team display in pop" style="--t: ${at(goal.time, 0.2)}"><i>${crestOf(goal.club)}</i>${SHIRT_CLUBS[goal.club].name}</p>
      ${nameTiles(goal.name, 'big', at(goal.time, 0.45), 0.05, true)}
    </div>`;
  });

  cue(at(call, -0.1), 'whoosh', 0.7);
  cue(call, 'impact', 0.9);
  cue(at(call, 0.15), 'whistle', 0.9);
  const recap = goals
    .map((goal, index) => {
      const shown = at(call, 0.45 + index * 0.25);
      cue(shown, 'tick', 0.45, 1 + index * 0.08);
      return `<div class="goal-recap-row in rise" style="--t: ${shown}"><b class="display">${goal.minute}'</b><i>${crestOf(goal.club)}</i>${nameTiles(goal.name, 'small', shown, 0, false)}</div>`;
    })
    .join('');

  return `<div class="display mark">CHALLENGE<span>GOAL</span></div>
    ${board}
    <div class="layer state" style="--start: ${start}; --end: ${kickoff}">
      <p class="eyebrow centered scorers-eyebrow in rise" style="--t: ${time(0.2)}">${r.eyebrow}</p>
      ${titleLines(r.hook, start, 'reel-title')}
      <div class="goal-chips">${chips}</div>
    </div>
    ${layers.join('')}
    <div class="layer state" style="--start: ${call}; --end: ${NEVER}">
      <div class="display centered q-call scorers-call in slam" style="--t: ${call}" data-fit>${r.call}</div>
      <div class="goal-recap">${recap}</div>
    </div>`;
}

function signature(texts, start) {
  cue(at(start, 0.05), 'whoosh', 0.7);
  cue(at(start, 0.3), 'impact', 0.9);
  cue(at(start, 0.8), 'impact', 0.7);
  cue(at(start, 1.3), 'win', 0.7);
  const pills = storeNames(texts).map(
    (name, index) => `<div class="in ${index % 2 ? 'from-right' : 'from-left'}" style="--t: ${at(start, 1.1 + index * 0.1)}">${name}</div>`,
  );
  return `<canvas class="ball in pop" style="--t: ${at(start, 0.05)}" width="1400" height="1400" data-job="alev-large" data-count="79" data-at="0" data-rate="30" data-loop="1"></canvas>
    <p class="eyebrow centered tagline in rise" style="--t: ${at(start, 0.2)}">${texts.reel.signature}</p>
    <div class="display centered wordmark in slam" style="--t: ${at(start, 0.3)}">CHALLENGE<span>GOAL</span></div>
    <i class="underline" style="--t: ${at(start, 0.55)}"></i>
    <div class="centered promise in slam" style="--t: ${at(start, 0.8)}"><span class="display no-ads">${texts.noAds.title}</span></div>
    <p class="eyebrow centered call in rise" style="--t: ${at(start, 1)}">${texts.end.call}</p>
    <div class="stores">${pills.join('')}</div>
    <p class="centered site in rise" style="--t: ${at(start, 1.3)}">${texts.end.site}</p>
    <p class="notice in rise" style="--t: ${at(start, 1.45)}">${texts.end.notice}</p>`;
}

function friend(texts, start) {
  const f = texts.quiz.friend;
  const letters = QUIZ.friend.code.split('');
  cue(at(start, 0.05), 'whoosh', 0.7);
  [0.35, 0.65, 0.95].forEach((offset) => cue(at(start, offset), 'impact', 0.6));
  letters.forEach((_, index) => cue(at(start, 1.2 + index * 0.12), 'tick', 0.6, 0.9 + index * 0.06));
  cue(at(start, 2.3), 'correct', 0.9);
  const tiles = letters.map((letter, index) => `<span class="in pop" style="--t: ${at(start, 1.2 + index * 0.12)}">${letter}</span>`);
  return `<p class="eyebrow centered q-eyebrow in rise" style="--t: ${at(start, 0.15)}">${f.eyebrow}</p>
    ${titleLines(f.lines, start, 'q-friend-title')}
    <p class="q-code-label in rise" style="--t: ${at(start, 1.1)}">${f.codeLabel}</p>
    <div class="q-code">${tiles.join('')}</div>
    <div class="layer in rise" style="--t: ${at(start, 2)}"><div class="button primary press" style="top: 1370px; --t: ${at(start, 2.3)}">${f.button}</div></div>`;
}

const SCENES = {
  hook,
  play,
  duel,
  auction,
  chain,
  games,
  features,
  finale,
  qgrid,
  qhigher,
  qtop,
  qauction,
  qduel,
  qcareer,
  qchain,
  qwho,
  qxox,
  qcount,
  friend,
  shirts,
  pick,
  trio: verdict,
  crossover,
  scorers,
  signature,
};

function video(texts) {
  let start = 0;
  const parts = [backdrop()];
  cut.forEach(([name, length], index) => {
    const end = index + 1 < cut.length ? at(start, length) : NEVER;
    parts.push(`<section class="scene ${name}" style="--start: ${start}; --end: ${end}">${SCENES[name](texts, start)}</section>`);
    if (index > 0) {
      parts.push(`<i class="wipe" style="--t: ${start}"></i>`);
      cue(at(start, -0.1), 'whoosh', 0.6);
    }
    start = at(start, length);
  });
  return { markup: parts.join(''), duration: start };
}

function poster(texts) {
  const [first, second, third] = texts.hook;
  const markup = `${backdrop()}
    <div class="brand display"><img src="/artwork/ball.png" alt="" />CHALLENGE<span>GOAL</span></div>
    <h1 class="display" data-fit><span>${first}</span><span>${second}</span><em>${third}</em></h1>
    <div class="pitch"><span class="display no-ads">${texts.poster.noAds.join('<br />')}</span><strong>${texts.games.count}</strong><small>${texts.games.title}</small><strong>${texts.features.number}</strong><small>${texts.features.numberLabel}</small></div>
    ${board(texts, 0)}
    <p class="eyebrow call">${texts.poster.call[stores]}</p>
    <p class="site">${texts.end.site}</p>
    <p class="notice">${texts.end.notice}</p>`;
  return { markup, duration: 0 };
}

function fit(element) {
  const lines = element.children.length ? [...element.children] : [element];
  let size = parseFloat(getComputedStyle(element).fontSize);
  while (size > 20 && lines.some((line) => line.scrollWidth > line.clientWidth)) {
    size -= 2;
    element.style.fontSize = `${size}px`;
  }
}

function frame(job, index) {
  const url = `/frames/${job}/${String(index).padStart(4, '0')}.png`;
  if (!loaded.has(url)) {
    const image = new Image();
    image.src = url;
    loaded.set(
      url,
      image.decode().then(() => image),
    );
  }
  return loaded.get(url);
}

async function draw(canvas, seconds) {
  const { job, count, at: startsAt, rate, loop } = canvas.dataset;
  const step = Math.floor(Math.max(0, seconds - Number(startsAt)) * Number(rate) + 1e-6);
  const index = loop ? step % Number(count) : Math.min(Number(count) - 1, step);
  if (canvas.shown === index) return;
  const image = await frame(job, index);
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  canvas.shown = index;
}

const APPLY = {
  steps(element, steps, seconds) {
    const current = steps.findLast(([time]) => seconds >= time);
    if (!current) return;
    const [, text, state] = current;
    if (text !== null && text !== undefined && element.textContent !== text) element.textContent = text;
    if (state) element.dataset.state = state;
  },
  clock(element, turns, seconds) {
    const current = turns.findLast(([time]) => seconds >= time);
    const [startedAt = 0, state, length = TURN_SECONDS, rate = 1, urgent = 0] = current ?? [];
    const elapsed = current ? Math.floor((seconds - startedAt) * rate + 1e-6) : 0;
    const left = Math.max(0, length - elapsed);
    const text = String(left);
    if (element.textContent !== text) element.textContent = text;
    if (current) element.dataset.state = urgent > 0 && left <= urgent ? 'urgent' : state;
  },
  countdown(element, { from, start, rate = 1, urgent: threshold = Math.min(3, Math.ceil(from / 3)) }, seconds) {
    const left = Math.min(from, Math.max(0, from - (seconds - start) * rate));
    const shown = String(Math.ceil(left - 1e-6));
    const urgent = Math.ceil(left - 1e-6) <= threshold;
    if (element.dataset.n !== shown) element.dataset.n = shown;
    element.dataset.state = urgent ? 'urgent' : 'calm';
    element.style.setProperty('--p', (left / from).toFixed(3));
  },
  typing(element, { entries, placeholder }, seconds) {
    const entry = entries.find((candidate) => seconds >= candidate.from && seconds < candidate.release);
    const share = entry ? Math.min(1, (seconds - entry.from) / (entry.until - entry.from)) : 0;
    const text = entry ? entry.text.slice(0, Math.ceil(share * entry.text.length)) : placeholder;
    if (element.textContent !== text) element.textContent = text;
    element.classList.toggle('empty', !entry);
    element.classList.toggle('live', Boolean(entry));
  },
};

const nextPaint = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

const texts = (await (await fetch('/promo/texts.json')).json())[language];
const { markup, duration } = mode === 'poster' ? poster(texts) : video(texts);
document.documentElement.lang = language;
document.body.classList.toggle('poster', mode === 'poster');
stage.innerHTML = markup;

await document.fonts.ready;
await Promise.all([...document.images].map((image) => image.decode()));
document.querySelectorAll('[data-fit]').forEach(fit);

const animations = document.getAnimations();
animations.forEach((animation) => animation.pause());
const sequences = [...document.querySelectorAll('canvas[data-job]')];
const driven = [...document.querySelectorAll('[data-script]')].map((element) => ({ element, ...scripts[Number(element.dataset.script)] }));

window.seek = async (seconds) => {
  animations.forEach((animation) => {
    animation.currentTime = seconds * 1000;
  });
  await Promise.all(sequences.map((canvas) => draw(canvas, seconds)));
  driven.forEach(({ element, kind, payload }) => APPLY[kind](element, payload, seconds));
  await nextPaint();
};

await window.seek(0);
window.cues = cues.sort((first, second) => first.time - second.time);
window.duration = duration;
