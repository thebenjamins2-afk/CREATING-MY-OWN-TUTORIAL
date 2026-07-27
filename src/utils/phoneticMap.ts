export const PHONETIC_MAP: Record<string, string> = {
  // Cocina
  boil: '[bɔɪl]',
  fry: '[fraɪ]',
  bake: '[beɪk]',
  roast: '[roʊst]',
  cook: '[kʊk]',
  heat: '[hiːt]',
  cool: '[kuːl]',
  melt: '[melt]',
  mix: '[mɪks]',
  stir: '[stɜːr]',
  blend: '[blend]',
  whisk: '[wɪsk]',
  pour: '[pɔːr]',
  add: '[æd]',
  measure: '[ˈmeʒ.ər]',
  cut: '[kʌt]',
  chop: '[tʃɒp]',
  slice: '[slaɪs]',
  peel: '[piːl]',
  season: '[ˈsiː.zən]',
  serve: '[sɜːrv]',

  // Tecnología
  open: '[ˈoʊ.pən]',
  close: '[kloʊz]',
  launch: '[lɔːntʃ]',
  click: '[klɪk]',
  tap: '[tæp]',
  press: '[pres]',
  swipe: '[swaɪp]',
  select: '[sɪˈlekt]',
  type: '[taɪp]',
  download: '[ˈdaʊn.loʊd]',
  install: '[ɪnˈstɔːl]',
  charge: '[tʃɑːrdʒ]',
  'plug in': '[plʌɡ ɪn]',
  unplug: '[ʌnˈplʌɡ]',
  search: '[sɜːrtʃ]',

  // Limpieza
  clean: '[kliːn]',
  wash: '[wɒʃ]',
  wipe: '[waɪp]',
  sweep: '[swiːp]',
  mop: '[mɒp]',
  dry: '[draɪ]',
  fold: '[foʊld]',
  organize: '[ˈɔːr.ɡə.naɪz]',
  empty: '[ˈemp.ti]',

  // Manualidades
  glue: '[ɡluː]',
  attach: '[əˈtætʃ]',
  screw: '[skruː]',
  unscrew: '[ʌnˈskruː]',
  assemble: '[əˈsem.bəl]',
  build: '[bɪld]',

  // Cuidado Personal
  brush: '[brʌʃ]',
  stretch: '[stretʃ]',
  breathe: '[briːð]',
  hold: '[hoʊld]',
  repeat: '[rɪˈpiːt]',

  // Oficina
  print: '[prɪnt]',
  submit: '[səbˈmɪt]',
  schedule: '[ˈskedʒ.uːl]',
  sign: '[saɪn]',
  highlight: '[ˈhaɪ.laɪt]',

  // Generales
  put: '[pʊt]',
  take: '[teɪk]',
  place: '[pleɪs]',
  check: '[tʃek]',
  wait: '[weɪt]',

  // Phrasals
  'set up': '[set ʌp]',
  'figure out': '[ˈfɪɡ.jər aʊt]',
  'turn up': '[tɜːrn ʌp]',
  'turn down': '[tɜːrn daʊn]',
  'take off': '[teɪk ɒf]',
  'put away': '[pʊt əˈweɪ]',
  'look up': '[lʊk ʌp]',
  'check out': '[tʃek aʊt]',
  'clean up': '[kliːn ʌp]',
};

export function getVerbPhonetic(english: string): string {
  const lower = english.toLowerCase().trim();
  if (PHONETIC_MAP[lower]) return PHONETIC_MAP[lower];
  return `[${lower}]`;
}
