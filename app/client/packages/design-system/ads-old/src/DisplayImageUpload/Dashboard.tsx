import React, { useEffect, useMemo, useState } from "react";
import Uppy from "@uppy/core";
import { Dashboard as UppyDashboard, useUppy } from "@uppy/react";
import ImageEditor from "@uppy/image-editor";
import "@uppy/core/dist/style.css";
import "@uppy/dashboard/dist/style.css";
import "@uppy/image-editor/dist/style.css";
import "@blueprintjs/popover2/lib/css/blueprint-popover2.css";
import {
  CANCEL,
  createMessage,
  FILE_SIZE_MUST_NOT_EXCEED_3_MB,
} from "../constants/messages";
import i18n from "i18next";

interface DashboardProps {
  onChange: (file: File) => void;
  onInvalidFileContent?: () => void;
  submit: (uppy: Uppy.Uppy) => void;
  disableUppyInformer?: boolean;
  onModalCloseRequested: () => void;
}

type UppyLocale = {
  strings: Record<string, unknown>;
  pluralize?: (count: number) => number;
};

type UppyLocaleModule = { default: UppyLocale };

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

function capitalizeUppyLocalePart(part?: string) {
  if (!part) return "";
  const lower = part.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function normalizeUppyLocaleKey(key: string) {
  return key.replace(/_+$/, "");
}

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

async function importUppyLocale(language?: string) {
  try {
    const localeKey = resolveUppyLocaleKey(language);
    const loader = uppyLocaleLoaders[localeKey] || uppyLocaleLoaders.en_US;
    const locale = await loader();
    return locale.default;
  } catch {
    return undefined;
  }
}

function Dashboard({
  disableUppyInformer,
  onChange,
  onInvalidFileContent,
  onModalCloseRequested,
  submit,
}: DashboardProps) {
  const [uppyLocale, setUppyLocale] = useState<UppyLocale | undefined>(
    undefined,
  );
  const [language, setLanguage] = useState(i18n.language);

  useEffect(() => {
    function onLanguageChanged(lng: string) {
      setLanguage(lng);
    }

    i18n.on("languageChanged", onLanguageChanged);
    return () => {
      i18n.off("languageChanged", onLanguageChanged);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    importUppyLocale(language).then((locale) => {
      if (cancelled) return;
      setUppyLocale(locale);
    });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const dashboardLocale = useMemo(() => {
    if (!uppyLocale) return undefined;
    return {
      ...uppyLocale,
      strings: {
        ...uppyLocale.strings,
        cancel: createMessage(CANCEL),
        done: createMessage(CANCEL),
      },
    };
  }, [uppyLocale, language]);

  const uppy = useUppy(() => {
    const uppy = Uppy({
      id: "uppy",
      autoProceed: false,
      allowMultipleUploads: false,
      restrictions: {
        maxNumberOfFiles: 1,
        maxFileSize: 3145728, // 3 MB
        allowedFileTypes: ["image/jpg", "image/jpeg", "image/png"],
      },
      infoTimeout: 5000,
      locale: {
        strings: {},
      },
    });

    uppy.use(ImageEditor, {
      id: "ImageEditor",
      quality: 0.3,
      cropperOptions: {
        viewMode: 1,
        aspectRatio: 1,
        background: false,
        responsive: true,
        autoCropArea: 0.8,
        autoCrop: true,
      },
      actions: {
        revert: false,
        rotate: false,
        flip: false,
        zoomIn: false,
        zoomOut: false,
        cropSquare: false,
        cropWidescreen: false,
        cropWidescreenVertical: false,
      },
    });

    uppy.on("file-added", (file: File) => {
      isFileContentAnImageType(file)
        .then(() => {
          onChange(file);
          const dashboard = uppy.getPlugin("uppy-img-upload-dashboard");

          setTimeout(() => {
            (dashboard as any).openFileEditor(file);
          });
        })
        .catch(() => {
          uppy.removeFile(uppy.getFiles()[0].id);
          onInvalidFileContent?.();
        });
    });

    uppy.on("upload", () => {
      submit(uppy);
      onModalCloseRequested();
    });

    uppy.on("file-editor:complete", (updatedFile) => {
      onChange(updatedFile);
    });

    return uppy;
  });

  useEffect(() => {
    const strings = {
      ...(uppyLocale?.strings || {}),
      cancel: createMessage(CANCEL),
      done: createMessage(CANCEL),
    };

    uppy.setOptions({
      locale: {
        strings,
      },
    });
  }, [uppy, uppyLocale, language]);

  return (
    <UppyDashboard
      disableInformer={disableUppyInformer}
      id="uppy-img-upload-dashboard"
      locale={dashboardLocale}
      note={createMessage(FILE_SIZE_MUST_NOT_EXCEED_3_MB)}
      plugins={["ImageEditor"]}
      uppy={uppy}
    />
  );
}

export default Dashboard;

const isFileContentAnImageType = async (file: File) => {
  // ref: https://stackoverflow.com/questions/18299806/how-to-check-file-mime-type-with-javascript-before-upload
  return new Promise((resolve, reject) => {
    // get first 4 bytes of the file
    const blob = (file as any).data.slice(0, 4);
    const reader = new FileReader();

    reader.onloadend = () => {
      if (reader.result) {
        // convert content to a unsigned int array to read it's value
        // then toString(16) converts to hexadecimal
        const initialBytesOfFile = new Uint8Array(
          reader.result as ArrayBufferLike,
        ).reduce((prev, curr) => prev + curr.toString(16), "");

        /*
          compare initialBytesOfFile with magic numbers to identify file signature
          file signatures reference: https://en.wikipedia.org/wiki/List_of_file_signatures
        */
        switch (initialBytesOfFile) {
          // image/png
          case "89504e47":
            resolve(true);
            break;
          // image/jpeg or image/jpg
          case "ffd8ffe0":
          case "ffd8ffe1":
          case "ffd8ffdb":
          case "ffd8ffee":
            resolve(true);
            break;
        }
        reject();
      }
    };
    reader.readAsArrayBuffer(blob);
  });
};
