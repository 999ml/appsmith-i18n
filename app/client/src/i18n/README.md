# Appsmith i18n

## Architecture

- Frontend: i18next + react-i18next. Uses i18next-http-backend to load namespaces on demand from `/locales/{{lng}}/{{ns}}.json`.
- Language selection: i18next-browser-languagedetector, prefers `localStorage.appsmith-language`.
- Backend: Spring MessageSource (`messages*.properties`).

## Structure

```
app/client/src/i18n/
├── index.ts                   # i18n init + load path
├── locales/
│   └── <lng>/                 # language code (e.g. zh, fr)
│       ├── common.json
│       ├── errors.json
│       ├── widgets.json
│       └── messages.json
└── README.md

app/client/scripts/build.js     # copies src/i18n/locales -> build/locales

app/server/appsmith-server/src/main/resources/
├── messages.properties
└── messages_<lng>.properties
```

## Add A New Language Quickly

Example: add Italian `it`:

1. Create `app/client/src/i18n/locales/it/`
2. Copy all namespace files from `app/client/src/i18n/locales/zh/` into `it/`, then use AI to translate values while keeping keys unchanged
3. Ensure the build serves `/locales/it/<ns>.json` (this repo copies `src/i18n/locales` into `build/locales`)
4. To show it in the language switcher, add `it` to `languageCodes` in `app/client/src/components/LanguageSwitcher/index.tsx`
5. If backend also needs it, add `app/server/appsmith-server/src/main/resources/messages_it.properties`
