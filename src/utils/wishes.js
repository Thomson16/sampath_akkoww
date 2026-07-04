export const WISHES = [
  '✨ May your life always shine with happiness, Akka.',
  '🌙 May every dream you hold close come true this year.',
  '💖 May God bless you with endless joy and good health.',
  '🎂 May this birthday bring you love, laughter and success.',
  '🌟 You deserve every beautiful thing life has to offer.',
  '❤️ Stay happy, stay healthy, stay blessed — always.',
  '🌸 May this year be your most beautiful one yet, Akka.',
  '🦋 May your kindness return to you a thousand times over.',
]

export const getRandomWish = () =>
  WISHES[Math.floor(Math.random() * WISHES.length)]
