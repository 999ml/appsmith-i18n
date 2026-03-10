import { useTranslation } from 'react-i18next';

/**
 * Custom hook for internationalization with enhanced functionality.
 * Provides a convenient interface for using translations in components.
 */
export const useI18n = () => {
  const { t, i18n } = useTranslation();

  const getLanguageDisplayName = (code: string, locale: string) => {
    try {
      return new Intl.DisplayNames([locale], { type: 'language' }).of(code) || code;
    } catch {
      return code;
    }
  };

  /**
   * Translate a key with optional parameters and namespace.
   * 
   * @param key - The translation key
   * @param options - Translation options including parameters and namespace
   * @returns The translated string
   */
  const translate = (key: string, options?: {
    params?: Record<string, any>;
    ns?: string;
    defaultValue?: string;
  }) => {
    const { params, ns, defaultValue } = options || {};
    
    if (ns) {
      return t(`${ns}:${key}`, { ...params, defaultValue: defaultValue || key });
    }
    
    return t(key, { ...params, defaultValue: defaultValue || key });
  };

  /**
   * Translate a key with parameters using template syntax.
   * 
   * @param key - The translation key
   * @param params - Parameters to replace in the translation
   * @param ns - Optional namespace
   * @returns The translated string with parameters replaced
   */
  const translateWithParams = (key: string, params: Record<string, any>, ns?: string) => {
    if (ns) {
      return t(`${ns}:${key}`, params);
    }
    return t(key, params);
  };

  /**
   * Check if a translation key exists.
   * 
   * @param key - The translation key
   * @param ns - Optional namespace
   * @returns True if the key exists, false otherwise
   */
  const hasTranslation = (key: string, ns?: string) => {
    const fullKey = ns ? `${ns}:${key}` : key;
    const translation = t(fullKey);
    return translation !== fullKey;
  };

  /**
   * Get the current language code.
   * 
   * @returns The current language code (e.g., 'en', 'zh')
   */
  const getCurrentLanguage = () => {
    return i18n.language;
  };

  /**
   * Get the current language name.
   * 
   * @returns The current language name (e.g., 'English', '中文')
   */
  const getCurrentLanguageName = () => {
    const code = i18n.language;
    return getLanguageDisplayName(code, code) || getLanguageDisplayName(code, 'en');
  };

  /**
   * Change the current language.
   * 
   * @param language - The language code to change to
   */
  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };

  /**
   * Get all available languages.
   * 
   * @returns Array of available language objects
   */
  const getAvailableLanguages = () => {
    const languageCodes = [
      'en',
      'zh',
      'fr',
      'es',
      'de',
      'ja',
      'ko',
      'pt',
      'ru',
      'ar',
    ];

    return languageCodes.map((code) => ({
      code,
      name: getLanguageDisplayName(code, 'en'),
      nativeName: getLanguageDisplayName(code, code),
    }));
  };

  /**
   * Check if the current language is RTL (Right-to-Left).
   * 
   * @returns True if the current language is RTL, false otherwise
   */
  const isRTL = () => {
    const rtlLanguages = ['ar', 'he', 'fa', 'ur'];
    return rtlLanguages.includes(i18n.language);
  };

  /**
   * Get the text direction for the current language.
   * 
   * @returns 'ltr' or 'rtl'
   */
  const getTextDirection = () => {
    return isRTL() ? 'rtl' : 'ltr';
  };

  return {
    // Original i18next functions
    t,
    i18n,
    
    // Enhanced functions
    translate,
    translateWithParams,
    hasTranslation,
    getCurrentLanguage,
    getCurrentLanguageName,
    changeLanguage,
    getAvailableLanguages,
    isRTL,
    getTextDirection,
  };
};

export default useI18n;
