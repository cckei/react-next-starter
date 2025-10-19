import 'server-only'
import { Language } from '@/app/types/locales'
 
const dictionaries = {
  en: () => import('../dictionaries/en.json').then((module) => module.default),
  tc: () => import('../dictionaries/tc.json').then((module) => module.default),
  sc: () => import('../dictionaries/sc.json').then((module) => module.default)
}

const displayErrorMessage = (type: string, locale: Language) => {
  return dictionaries[locale]().then((dictionary) => {
    return dictionary.errors[type as keyof typeof dictionary.errors]
  })
}

// fallback to en if locale is not found
const getDictionary = async (locale: Language) => {
  if(!dictionaries[locale]) {
    return dictionaries.en();
  } 
  
  return dictionaries[locale]();
}

export { getDictionary, displayErrorMessage }