import React from "react";
import type {
  AdminConfigType,
  Setting,
} from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingSubtype,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import { TagInput } from "@appsmith/ads-old";
import localStorage from "utils/localStorage";
import isUndefined from "lodash/isUndefined";
import { AppsmithFrameAncestorsSetting } from "pages/Applications/EmbedSnippet/Constants/constants";
import { formatEmbedSettings } from "pages/Applications/EmbedSnippet/Utils/utils";
import { isAirgapped } from "ee/utils/airgapHelpers";
import {
  ADMIN_SETTINGS_ALLOW_EMBEDDING_EVERYWHERE_LABEL,
  ADMIN_SETTINGS_APPSMITH_DB_URL_LABEL,
  ADMIN_SETTINGS_APPSMITH_DB_URL_SUBTEXT,
  ADMIN_SETTINGS_APPSMITH_BASE_URL_EMPTY_VALIDATION,
  ADMIN_SETTINGS_APPSMITH_BASE_URL_LABEL,
  ADMIN_SETTINGS_APPSMITH_BASE_URL_PLACEHOLDER,
  ADMIN_SETTINGS_APPSMITH_BASE_URL_PROTOCOL_VALIDATION,
  ADMIN_SETTINGS_APPSMITH_BASE_URL_SUBTEXT,
  ADMIN_SETTINGS_CONFIGURATION_TITLE,
  ADMIN_SETTINGS_CONNECTION_POOL_SIZE_LABEL,
  ADMIN_SETTINGS_CONNECTION_POOL_SIZE_PLACEHOLDER,
  ADMIN_SETTINGS_CONNECTION_POOL_SIZE_SUBTEXT,
  ADMIN_SETTINGS_CONNECTION_POOL_SIZE_TOO_HIGH,
  ADMIN_SETTINGS_CONNECTION_POOL_SIZE_TOO_LOW,
  ADMIN_SETTINGS_DISABLE_EMBEDDING_EVERYWHERE_LABEL,
  ADMIN_SETTINGS_EMBED_NOT_RECOMMENDED_BADGE,
  ADMIN_SETTINGS_EMBED_SETTINGS_EMPTY_VALIDATION,
  ADMIN_SETTINGS_EMBED_SETTINGS_LABEL,
  ADMIN_SETTINGS_EMBED_TOOLTIP_LINK_TEXT,
  ADMIN_SETTINGS_EMBED_TOOLTIP_TEXT,
  ADMIN_SETTINGS_LIMIT_EMBEDDING_LABEL,
  ADMIN_SETTINGS_LIMIT_EMBEDDING_NODE_LABEL,
  ADMIN_SETTINGS_REDIS_URL_LABEL,
  ADMIN_SETTINGS_REDIS_URL_SUBTEXT,
  createMessage,
} from "ee/constants/messages";

const isAirgappedInstance = isAirgapped();

export const APPSMITH_DB_URL: Setting = {
  id: "APPSMITH_DB_URL",
  category: SettingCategories.CONFIGURATION,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.TEXT,
  label: createMessage(ADMIN_SETTINGS_APPSMITH_DB_URL_LABEL),
  subText: createMessage(ADMIN_SETTINGS_APPSMITH_DB_URL_SUBTEXT),
};

export const APPSMITH_REDIS_URL: Setting = {
  id: "APPSMITH_REDIS_URL",
  category: SettingCategories.CONFIGURATION,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.TEXT,
  label: createMessage(ADMIN_SETTINGS_REDIS_URL_LABEL),
  subText: createMessage(ADMIN_SETTINGS_REDIS_URL_SUBTEXT),
};

export const APPSMITH_BASE_URL: Setting = {
  id: "APPSMITH_BASE_URL",
  category: SettingCategories.CONFIGURATION,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.TEXT,
  label: createMessage(ADMIN_SETTINGS_APPSMITH_BASE_URL_LABEL),
  subText: createMessage(ADMIN_SETTINGS_APPSMITH_BASE_URL_SUBTEXT),
  placeholder: createMessage(ADMIN_SETTINGS_APPSMITH_BASE_URL_PLACEHOLDER),
  validate: (value: string) => {
    if (!value || value.trim() === "") {
      return createMessage(ADMIN_SETTINGS_APPSMITH_BASE_URL_EMPTY_VALIDATION);
    }

    if (!value.startsWith("http://") && !value.startsWith("https://")) {
      return createMessage(
        ADMIN_SETTINGS_APPSMITH_BASE_URL_PROTOCOL_VALIDATION,
      );
    }
  },
};

export const APPSMITH_POOL_SIZE_CONFIG: Setting = {
  id: "connectionMaxPoolSize",
  category: SettingCategories.CONFIGURATION,
  controlType: SettingTypes.TEXTINPUT,
  controlSubType: SettingSubtype.NUMBER,
  isFeatureEnabled: false,
  isDisabled: () => true,
  isEnterprise: true,
  label: createMessage(ADMIN_SETTINGS_CONNECTION_POOL_SIZE_LABEL),
  subText: createMessage(ADMIN_SETTINGS_CONNECTION_POOL_SIZE_SUBTEXT),
  placeholder: createMessage(ADMIN_SETTINGS_CONNECTION_POOL_SIZE_PLACEHOLDER),
  validate: (value: string) => {
    if (parseInt(value) > 50) {
      return createMessage(ADMIN_SETTINGS_CONNECTION_POOL_SIZE_TOO_HIGH);
    } else if (parseInt(value) < 5) {
      return createMessage(ADMIN_SETTINGS_CONNECTION_POOL_SIZE_TOO_LOW);
    }
  },
  isVisible: () => !isAirgappedInstance,
};

export const APPSMITH_ALLOWED_FRAME_ANCESTORS_SETTING: Setting = {
  id: "APPSMITH_ALLOWED_FRAME_ANCESTORS",
  name: "APPSMITH_ALLOWED_FRAME_ANCESTORS",
  category: SettingCategories.CONFIGURATION,
  controlType: SettingTypes.RADIO,
  label: createMessage(ADMIN_SETTINGS_EMBED_SETTINGS_LABEL),
  controlTypeProps: {
    options: [
      {
        badge: createMessage(ADMIN_SETTINGS_EMBED_NOT_RECOMMENDED_BADGE),
        tooltip: {
          icon: "question-line",
          text: `${createMessage(ADMIN_SETTINGS_EMBED_TOOLTIP_TEXT)} `,
          linkText: createMessage(ADMIN_SETTINGS_EMBED_TOOLTIP_LINK_TEXT),
          link: "https://docs.appsmith.com/getting-started/setup/instance-configuration/frame-ancestors#why-should-i-control-this",
        },
        label: createMessage(ADMIN_SETTINGS_ALLOW_EMBEDDING_EVERYWHERE_LABEL),
        value: AppsmithFrameAncestorsSetting.ALLOW_EMBEDDING_EVERYWHERE,
      },
      {
        label: createMessage(ADMIN_SETTINGS_LIMIT_EMBEDDING_LABEL),
        value: AppsmithFrameAncestorsSetting.LIMIT_EMBEDDING,
        nodeLabel: createMessage(ADMIN_SETTINGS_LIMIT_EMBEDDING_NODE_LABEL),
        node: <TagInput input={{}} placeholder={""} type={"text"} />,
        nodeInputPath: "input",
        nodeParentClass: "tag-input",
      },
      {
        label: createMessage(ADMIN_SETTINGS_DISABLE_EMBEDDING_EVERYWHERE_LABEL),
        value: AppsmithFrameAncestorsSetting.DISABLE_EMBEDDING_EVERYWHERE,
      },
    ],
  },
  format: formatEmbedSettings,
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parse: (value: { value: string; additionalData?: any }) => {
    // Retrieve values from local storage while switching to limit by url option
    const sources = isUndefined(value.additionalData)
      ? localStorage.getItem("ALLOWED_FRAME_ANCESTORS") ?? ""
      : value.additionalData.replaceAll(",", " ");

    // If they are one of the other options we don't store it in storage since it will
    // set in the env variable on save
    if (sources !== "*" && sources !== "'none'") {
      localStorage.setItem("ALLOWED_FRAME_ANCESTORS", sources);
    }

    if (
      value.value === AppsmithFrameAncestorsSetting.ALLOW_EMBEDDING_EVERYWHERE
    ) {
      return "*";
    } else if (
      value.value === AppsmithFrameAncestorsSetting.DISABLE_EMBEDDING_EVERYWHERE
    ) {
      return "'none'";
    } else {
      return sources;
    }
  },
  validate: (value: string) => {
    if (!value) {
      return createMessage(ADMIN_SETTINGS_EMBED_SETTINGS_EMPTY_VALIDATION);
    }
  },
};

export const config: AdminConfigType = {
  icon: "equalizer-line",
  type: SettingCategories.CONFIGURATION,
  categoryType: CategoryType.INSTANCE,
  controlType: SettingTypes.GROUP,
  title: createMessage(ADMIN_SETTINGS_CONFIGURATION_TITLE),
  canSave: true,
  settings: [
    APPSMITH_DB_URL,
    APPSMITH_REDIS_URL,
    APPSMITH_BASE_URL,
    APPSMITH_POOL_SIZE_CONFIG,
    APPSMITH_ALLOWED_FRAME_ANCESTORS_SETTING,
  ],
};
