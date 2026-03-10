import React from "react";
import {
  EMAIL_SETUP_DOC,
  GITHUB_SIGNUP_SETUP_DOC,
  GOOGLE_SIGNUP_SETUP_DOC,
} from "constants/ThirdPartyConstants";
import type { AdminConfigType } from "ee/pages/AdminSettings/config/types";
import {
  CategoryType,
  SettingCategories,
  SettingSubtype,
  SettingTypes,
} from "ee/pages/AdminSettings/config/types";
import type { AuthMethodType } from "pages/AdminSettings/Authentication/AuthPage";
import { AuthPage } from "pages/AdminSettings/Authentication/AuthPage";
import Google from "assets/images/Google.png";
import SamlSso from "assets/images/saml.svg";
import OIDC from "assets/images/oidc.svg";
import Github from "assets/images/Github.png";
import Lock from "assets/images/lock-password-line.svg";
import { useSelector } from "react-redux";
import {
  getThirdPartyAuths,
  getIsFormLoginEnabled,
} from "ee/selectors/organizationSelectors";
import {
  ADMIN_SETTINGS_ALLOW_ALL_USERS_TO_SIGNUP,
  ADMIN_SETTINGS_ALLOW_ONLY_INVITED_USERS_TO_SIGNUP,
  ADMIN_SETTINGS_ALLOWED_DOMAINS_LABEL,
  ADMIN_SETTINGS_ALLOWED_DOMAINS_PLACEHOLDER,
  ADMIN_SETTINGS_AUTHENTICATION_TITLE,
  ADMIN_SETTINGS_CLIENT_ID_LABEL,
  ADMIN_SETTINGS_CLIENT_SECRET_LABEL,
  ADMIN_SETTINGS_EMAIL_VERIFICATION_LABEL,
  ADMIN_SETTINGS_FORM_EMAIL_VERIFICATION_SMTP_REQUIRED,
  ADMIN_SETTINGS_FORM_LOGIN_LABEL,
  ADMIN_SETTINGS_FORM_LOGIN_TITLE,
  ADMIN_SETTINGS_FORM_SIGNUP_LABEL,
  ADMIN_SETTINGS_GITHUB_AUTH_TITLE,
  ADMIN_SETTINGS_GOOGLE_AUTH_TITLE,
  ADMIN_SETTINGS_GITHUB_HOMEPAGE_URL_TOOLTIP,
  ADMIN_SETTINGS_GITHUB_REDIRECT_URL_TOOLTIP,
  ADMIN_SETTINGS_HOMEPAGE_URL_LABEL,
  ADMIN_SETTINGS_HOW_TO_CONFIGURE,
  ADMIN_SETTINGS_JAVASCRIPT_ORIGIN_URL_LABEL,
  ADMIN_SETTINGS_JS_ORIGIN_URL_TOOLTIP,
  ADMIN_SETTINGS_PASTE_URL_IN_GITHUB_SETTINGS,
  ADMIN_SETTINGS_PASTE_URL_IN_GOOGLE_CONSOLE,
  ADMIN_SETTINGS_REDIRECT_URL_LABEL,
  ADMIN_SETTINGS_REDIRECT_URL_TOOLTIP,
  ADMIN_SETTINGS_SMTP_INVALID_CALLOUT,
  ADMIN_SETTINGS_SMTP_SETTINGS_CALLOUT,
  ADMIN_SETTINGS_AUTH_PROVIDER_GITHUB,
  ADMIN_SETTINGS_AUTH_PROVIDER_GOOGLE,
  ADMIN_SETTINGS_AUTH_PROVIDER_OIDC,
  ADMIN_SETTINGS_AUTH_PROVIDER_SAML,
  FORM_LOGIN_DESC,
  GITHUB_AUTH_DESC,
  GOOGLE_AUTH_DESC,
  OIDC_AUTH_DESC,
  SAML_AUTH_DESC,
  createMessage,
} from "ee/constants/messages";
import { isSAMLEnabled, isOIDCEnabled } from "ee/utils/planHelpers";
import { selectFeatureFlags } from "ee/selectors/featureFlagsSelectors";
import store from "store";
import { isMultiOrgFFEnabled } from "ee/utils/planHelpers";
import { getAppsmithConfigs } from "ee/configs";
import type { Setting } from "./types";

const featureFlags = selectFeatureFlags(store.getState());
const isMultiOrgEnabled = isMultiOrgFFEnabled(featureFlags);
const { mailEnabled } = getAppsmithConfigs();

export const FormAuth: AdminConfigType = {
  type: SettingCategories.FORM_AUTH,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.GROUP,
  title: createMessage(ADMIN_SETTINGS_FORM_LOGIN_TITLE),
  subText: createMessage(FORM_LOGIN_DESC),
  canSave: true,
  settings: [
    {
      id: "isFormLoginEnabled",
      category: SettingCategories.FORM_AUTH,
      controlType: SettingTypes.TOGGLE,
      label: createMessage(ADMIN_SETTINGS_FORM_LOGIN_LABEL),
    },
    {
      id: "isSignupDisabled",
      category: SettingCategories.FORM_AUTH,
      controlType: SettingTypes.TOGGLE,
      label: createMessage(ADMIN_SETTINGS_FORM_SIGNUP_LABEL),
      toggleText: (value: boolean) =>
        value
          ? createMessage(ADMIN_SETTINGS_ALLOW_ONLY_INVITED_USERS_TO_SIGNUP)
          : createMessage(ADMIN_SETTINGS_ALLOW_ALL_USERS_TO_SIGNUP),
    },
    {
      id: "emailVerificationEnabled",
      category: SettingCategories.FORM_AUTH,
      controlType: SettingTypes.TOGGLE,
      label: createMessage(ADMIN_SETTINGS_EMAIL_VERIFICATION_LABEL),
      isVisible: () => {
        return !isMultiOrgEnabled;
      },
      isDisabled: (settings) => {
        // Disabled when mail is not enabled, unless setting already enabled then enabled
        if (!settings) {
          return true;
        }

        if (settings.emailVerificationEnabled) {
          return false;
        }

        return !mailEnabled;
      },
    },
    {
      id: "APPSMITH_FORM_DISABLED_BANNER",
      category: SettingCategories.FORM_AUTH,
      controlType: SettingTypes.CALLOUT,
      label: createMessage(
        ADMIN_SETTINGS_FORM_EMAIL_VERIFICATION_SMTP_REQUIRED,
      ),
      url: EMAIL_SETUP_DOC,
      calloutType: "warning",
      isVisible: (settings) => {
        // Visible when mail is disabled, unless setting already enabled then visible
        if (!settings) {
          return false;
        }

        if (settings.emailVerificationEnabled) {
          return false;
        }

        return !mailEnabled && !isMultiOrgEnabled;
      },
    },
    {
      id: "APPSMITH_FORM_CALLOUT_BANNER",
      category: SettingCategories.FORM_AUTH,
      controlType: SettingTypes.CALLOUT,
      label: createMessage(ADMIN_SETTINGS_SMTP_SETTINGS_CALLOUT),
      calloutType: "warning",
      isVisible: (settings) => {
        // Visible when mail is enabled and setting is true
        if (!settings) {
          return false;
        }

        return (
          settings.emailVerificationEnabled && mailEnabled && !isMultiOrgEnabled
        );
      },
    },
    {
      id: "APPSMITH_FORM_ERROR_BANNER",
      category: SettingCategories.FORM_AUTH,
      controlType: SettingTypes.CALLOUT,
      label: createMessage(ADMIN_SETTINGS_SMTP_INVALID_CALLOUT),
      calloutType: "error",
      isVisible: (settings) => {
        // Visible when mail is disabled but settings is true
        if (!settings) {
          return false;
        }

        if (
          !mailEnabled &&
          settings.emailVerificationEnabled &&
          !isMultiOrgEnabled
        ) {
          return true;
        }

        return false;
      },
    },
  ],
};

export const SingleOrgGoogleAuthSettings: Setting[] = [
  {
    id: "APPSMITH_OAUTH2_GOOGLE_READ_MORE",
    category: SettingCategories.GOOGLE_AUTH,
    controlType: SettingTypes.CALLOUT,
    label: createMessage(ADMIN_SETTINGS_HOW_TO_CONFIGURE),
    url: GOOGLE_SIGNUP_SETUP_DOC,
  },
  {
    id: "APPSMITH_OAUTH2_GOOGLE_JS_ORIGIN_URL",
    category: SettingCategories.GOOGLE_AUTH,
    controlType: SettingTypes.UNEDITABLEFIELD,
    label: createMessage(ADMIN_SETTINGS_JAVASCRIPT_ORIGIN_URL_LABEL),
    fieldName: "js-origin-url-form",
    value: "",
    tooltip: createMessage(ADMIN_SETTINGS_JS_ORIGIN_URL_TOOLTIP),
    helpText: createMessage(ADMIN_SETTINGS_PASTE_URL_IN_GOOGLE_CONSOLE),
  },
  {
    id: "APPSMITH_OAUTH2_GOOGLE_REDIRECT_URL",
    category: SettingCategories.GOOGLE_AUTH,
    controlType: SettingTypes.UNEDITABLEFIELD,
    label: createMessage(ADMIN_SETTINGS_REDIRECT_URL_LABEL),
    fieldName: "redirect-url-form",
    value: "/login/oauth2/code/google",
    tooltip: createMessage(ADMIN_SETTINGS_REDIRECT_URL_TOOLTIP),
    helpText: createMessage(ADMIN_SETTINGS_PASTE_URL_IN_GOOGLE_CONSOLE),
  },
  {
    id: "APPSMITH_OAUTH2_GOOGLE_CLIENT_ID",
    category: SettingCategories.GOOGLE_AUTH,
    controlType: SettingTypes.TEXTINPUT,
    controlSubType: SettingSubtype.TEXT,
    label: createMessage(ADMIN_SETTINGS_CLIENT_ID_LABEL),
    isRequired: true,
  },
  {
    id: "APPSMITH_OAUTH2_GOOGLE_CLIENT_SECRET",
    category: SettingCategories.GOOGLE_AUTH,
    controlType: SettingTypes.TEXTINPUT,
    controlSubType: SettingSubtype.TEXT,
    label: createMessage(ADMIN_SETTINGS_CLIENT_SECRET_LABEL),
    isRequired: true,
  },
  {
    id: "APPSMITH_SIGNUP_ALLOWED_DOMAINS",
    category: SettingCategories.GOOGLE_AUTH,
    controlType: SettingTypes.TEXTINPUT,
    controlSubType: SettingSubtype.TEXT,
    label: createMessage(ADMIN_SETTINGS_ALLOWED_DOMAINS_LABEL),
    placeholder: createMessage(ADMIN_SETTINGS_ALLOWED_DOMAINS_PLACEHOLDER),
  },
];

export const GoogleAuth: AdminConfigType = {
  type: SettingCategories.GOOGLE_AUTH,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.GROUP,
  title: createMessage(ADMIN_SETTINGS_GOOGLE_AUTH_TITLE),
  subText: createMessage(GOOGLE_AUTH_DESC),
  canSave: true,
  settings: SingleOrgGoogleAuthSettings,
};

export const GithubAuth: AdminConfigType = {
  type: SettingCategories.GITHUB_AUTH,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.GROUP,
  title: createMessage(ADMIN_SETTINGS_GITHUB_AUTH_TITLE),
  subText: createMessage(GITHUB_AUTH_DESC),
  canSave: true,
  settings: [
    {
      id: "APPSMITH_OAUTH2_GITHUB_READ_MORE",
      category: SettingCategories.GITHUB_AUTH,
      controlType: SettingTypes.CALLOUT,
      label: createMessage(ADMIN_SETTINGS_HOW_TO_CONFIGURE),
      url: GITHUB_SIGNUP_SETUP_DOC,
    },
    {
      id: "APPSMITH_OAUTH2_GITHUB_HOMEPAGE_URL",
      category: SettingCategories.GITHUB_AUTH,
      controlType: SettingTypes.UNEDITABLEFIELD,
      label: createMessage(ADMIN_SETTINGS_HOMEPAGE_URL_LABEL),
      fieldName: "homepage-url-form",
      value: "",
      tooltip: createMessage(ADMIN_SETTINGS_GITHUB_HOMEPAGE_URL_TOOLTIP),
      helpText: createMessage(ADMIN_SETTINGS_PASTE_URL_IN_GITHUB_SETTINGS),
    },
    {
      id: "APPSMITH_OAUTH2_GITHUB_REDIRECT_URL",
      category: SettingCategories.GITHUB_AUTH,
      controlType: SettingTypes.UNEDITABLEFIELD,
      label: createMessage(ADMIN_SETTINGS_REDIRECT_URL_LABEL),
      fieldName: "callback-url-form",
      value: "/login/oauth2/code/github",
      tooltip: createMessage(ADMIN_SETTINGS_GITHUB_REDIRECT_URL_TOOLTIP),
      helpText: createMessage(ADMIN_SETTINGS_PASTE_URL_IN_GITHUB_SETTINGS),
    },
    {
      id: "APPSMITH_OAUTH2_GITHUB_CLIENT_ID",
      category: SettingCategories.GITHUB_AUTH,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.TEXT,
      label: createMessage(ADMIN_SETTINGS_CLIENT_ID_LABEL),
      isRequired: true,
    },
    {
      id: "APPSMITH_OAUTH2_GITHUB_CLIENT_SECRET",
      category: SettingCategories.GITHUB_AUTH,
      controlType: SettingTypes.TEXTINPUT,
      controlSubType: SettingSubtype.TEXT,
      label: createMessage(ADMIN_SETTINGS_CLIENT_SECRET_LABEL),
      isRequired: true,
    },
  ],
};

export const FormAuthCallout: AuthMethodType = {
  id: "APPSMITH_FORM_LOGIN_AUTH",
  category: SettingCategories.FORM_AUTH,
  label: createMessage(ADMIN_SETTINGS_FORM_LOGIN_TITLE),
  subText: createMessage(FORM_LOGIN_DESC),
  image: Lock,
  icon: "lock-password-line",
  isFeatureEnabled: true,
};

export const GoogleAuthCallout: AuthMethodType = {
  id: "APPSMITH_GOOGLE_AUTH",
  category: SettingCategories.GOOGLE_AUTH,
  label: createMessage(ADMIN_SETTINGS_AUTH_PROVIDER_GOOGLE),
  subText: createMessage(GOOGLE_AUTH_DESC),
  image: Google,
  isFeatureEnabled: true,
};

export const GithubAuthCallout: AuthMethodType = {
  id: "APPSMITH_GITHUB_AUTH",
  category: SettingCategories.GITHUB_AUTH,
  label: createMessage(ADMIN_SETTINGS_AUTH_PROVIDER_GITHUB),
  subText: createMessage(GITHUB_AUTH_DESC),
  image: Github,
  isFeatureEnabled: true,
};

export const SamlAuthCallout: AuthMethodType = {
  id: "APPSMITH_SAML_AUTH",
  category: SettingCategories.SAML_AUTH,
  label: createMessage(ADMIN_SETTINGS_AUTH_PROVIDER_SAML),
  subText: createMessage(SAML_AUTH_DESC),
  image: SamlSso,
  isFeatureEnabled: isSAMLEnabled(featureFlags),
};

export const OidcAuthCallout: AuthMethodType = {
  id: "APPSMITH_OIDC_AUTH",
  category: SettingCategories.OIDC_AUTH,
  label: createMessage(ADMIN_SETTINGS_AUTH_PROVIDER_OIDC),
  subText: createMessage(OIDC_AUTH_DESC),
  image: OIDC,
  isFeatureEnabled: isOIDCEnabled(featureFlags),
};

const AuthMethods = [
  OidcAuthCallout,
  SamlAuthCallout,
  GoogleAuthCallout,
  GithubAuthCallout,
  FormAuthCallout,
];

function AuthMain() {
  FormAuthCallout.isConnected = useSelector(getIsFormLoginEnabled);
  const socialLoginList = useSelector(getThirdPartyAuths);

  GoogleAuth.isConnected = GoogleAuthCallout.isConnected =
    socialLoginList.includes("google");
  GithubAuth.isConnected = GithubAuthCallout.isConnected =
    socialLoginList.includes("github");

  return <AuthPage authMethods={AuthMethods} />;
}

export const config: AdminConfigType = {
  icon: "shield-user-line",
  type: SettingCategories.AUTHENTICATION,
  categoryType: CategoryType.USER_MANAGEMENT,
  controlType: SettingTypes.PAGE,
  title: createMessage(ADMIN_SETTINGS_AUTHENTICATION_TITLE),
  canSave: false,
  children: [FormAuth, GoogleAuth, GithubAuth],
  component: AuthMain,
};
