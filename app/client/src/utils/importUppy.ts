// We’re setting this flag to true when we know for sure the Uppy module was loaded and initialized.
// When it’s `true`, the other modules will know that the importUppy function will resolve immediately
// (in the next tick). They can use it to e.g. decide whether to show the loading spinner
export let isUppyLoaded = false;

export async function importUppy() {
  const [Uppy, Dashboard, GoogleDrive, OneDrive, Url, Webcam] =
    await Promise.all([
      import(/* webpackChunkName: "uppy" */ "@uppy/core").then(
        (m) => m.default,
      ),
      import(/* webpackChunkName: "uppy" */ "@uppy/dashboard").then(
        (m) => m.default,
      ),
      import(/* webpackChunkName: "uppy" */ "@uppy/google-drive").then(
        (m) => m.default,
      ),
      import(/* webpackChunkName: "uppy" */ "@uppy/onedrive").then(
        (m) => m.default,
      ),
      import(/* webpackChunkName: "uppy" */ "@uppy/url").then((m) => m.default),
      import(/* webpackChunkName: "uppy" */ "@uppy/webcam").then(
        (m) => m.default,
      ),
    ]);

  isUppyLoaded = true;

  return {
    Uppy,
    Dashboard,
    GoogleDrive,
    OneDrive,
    Url,
    Webcam,
  };
}

export async function importUppyLocale(language?: string) {
  try {
    const localeKey = resolveUppyLocaleKey(language);
    const loader = uppyLocaleLoaders[localeKey] || uppyLocaleLoaders.en_US;
    const locale = await loader();

    return locale.default;
  } catch {
    return undefined;
  }
}

type UppyLocaleModule = { default: unknown };

const uppyLocaleLoaders: Record<string, () => Promise<UppyLocaleModule>> = {
  ar_SA: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/ar_SA"),
  bg_BG: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/bg_BG"),
  cs_CZ: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/cs_CZ"),
  da_DK: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/da_DK"),
  de_DE: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/de_DE"),
  el_GR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/el_GR"),
  en_US: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/en_US"),
  es_ES: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/es_ES"),
  es_GL: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/es_GL"),
  fa_IR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/fa_IR"),
  fi_FI: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/fi_FI"),
  fr_FR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/fr_FR"),
  gl_ES: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/gl_ES"),
  he_IL: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/he_IL"),
  hr_HR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/hr_HR"),
  hu_HU: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/hu_HU"),
  id_ID: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/id_ID"),
  is_IS: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/is_IS"),
  it_IT: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/it_IT"),
  ja_JP: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/ja_JP"),
  ko_KR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/ko_KR"),
  nb_NO: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/nb_NO"),
  nl_NL: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/nl_NL"),
  pl_PL: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/pl_PL"),
  pt_BR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/pt_BR"),
  pt_PT: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/pt_PT"),
  ro_RO: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/ro_RO"),
  ru_RU: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/ru_RU"),
  sk_SK: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/sk_SK"),
  sr_RS_Cyrillic: () =>
    import(
      /* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/sr_RS_Cyrillic"
    ),
  sr_RS_Latin: () =>
    import(
      /* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/sr_RS_Latin"
    ),
  sv_SE: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/sv_SE"),
  th_TH: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/th_TH"),
  tr_TR: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/tr_TR"),
  uk_UA: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/uk_UA"),
  vi_VN: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/vi_VN"),
  zh_CN: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/zh_CN"),
  zh_TW: () =>
    import(/* webpackChunkName: "uppy-locales" */ "@uppy/locales/lib/zh_TW"),
};

const defaultUppyLocaleByLanguage: Record<string, string> = {
  ar: "ar_SA",
  bg: "bg_BG",
  cs: "cs_CZ",
  da: "da_DK",
  de: "de_DE",
  el: "el_GR",
  en: "en_US",
  es: "es_ES",
  fa: "fa_IR",
  fi: "fi_FI",
  fr: "fr_FR",
  gl: "gl_ES",
  he: "he_IL",
  hr: "hr_HR",
  hu: "hu_HU",
  id: "id_ID",
  is: "is_IS",
  it: "it_IT",
  ja: "ja_JP",
  ko: "ko_KR",
  nb: "nb_NO",
  nl: "nl_NL",
  pl: "pl_PL",
  pt: "pt_PT",
  ro: "ro_RO",
  ru: "ru_RU",
  sk: "sk_SK",
  sr: "sr_RS_Latin",
  sv: "sv_SE",
  th: "th_TH",
  tr: "tr_TR",
  uk: "uk_UA",
  vi: "vi_VN",
  zh: "zh_CN",
};

function resolveUppyLocaleKey(language?: string) {
  const normalized = (language || "").trim().toLowerCase().replace(/-/g, "_");
  if (!normalized) return "en_US";

  const parts = normalized.split("_").filter(Boolean);
  const lang = parts[0];
  const part1 = parts[1];
  const part2 = parts[2];

  const directVariant = normalizeUppyLocaleKey(
    `${lang}_${(part1 || "").toUpperCase()}_${capitalizeUppyLocalePart(part2)}`,
  );
  if (directVariant in uppyLocaleLoaders) return directVariant;

  const directRegion = normalizeUppyLocaleKey(
    `${lang}_${(part1 || "").toUpperCase()}`,
  );
  if (directRegion in uppyLocaleLoaders) return directRegion;

  if (lang === "zh") {
    const region = (part1 || "").toLowerCase();
    const candidate =
      region === "tw" || region === "hk" || region === "mo" ? "zh_TW" : "zh_CN";
    if (candidate in uppyLocaleLoaders) return candidate;
  }

  if (lang === "pt") {
    const region = (part1 || "").toLowerCase();
    if (region === "br" && "pt_BR" in uppyLocaleLoaders) return "pt_BR";
    if ("pt_PT" in uppyLocaleLoaders) return "pt_PT";
  }

  if (lang === "sr") {
    const hint = (part1 || "").toLowerCase();
    if (
      (hint === "cyrl" || hint === "cyrillic") &&
      "sr_RS_Cyrillic" in uppyLocaleLoaders
    ) {
      return "sr_RS_Cyrillic";
    }
    if (
      (hint === "latn" || hint === "latin") &&
      "sr_RS_Latin" in uppyLocaleLoaders
    ) {
      return "sr_RS_Latin";
    }
    if ("sr_RS_Latin" in uppyLocaleLoaders) return "sr_RS_Latin";
  }

  const defaultKey = defaultUppyLocaleByLanguage[lang];
  if (defaultKey && defaultKey in uppyLocaleLoaders) return defaultKey;

  return "en_US";
}

function capitalizeUppyLocalePart(part?: string) {
  if (!part) return "";
  const lower = part.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function normalizeUppyLocaleKey(key: string) {
  return key.replace(/_+$/, "");
}
