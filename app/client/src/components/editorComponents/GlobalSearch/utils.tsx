import React from "react";
import {
  ACTION_OPERATION_DESCRIPTION,
  ACTION_CREATOR_NEW_JS_OBJECT,
  CREATE_A_NEW_ITEM,
  CREATE_NEW_DATASOURCE,
  CREATE_NEW_DATASOURCE_GRAPHQL_API,
  CREATE_NEW_DATASOURCE_IN_WORKSPACE,
  CREATE_NEW_DATASOURCE_REST_API,
  CREATE_QUERY_IN_DATASOURCE,
  DATASOURCE_QUERY_SHORT_TITLE,
  createMessage,
  EDITOR_PANE_TEXTS,
  IMPORT_CURL_REQUEST,
  IMPORT_FROM_CURL,
  NAV_DESCRIPTION,
  NEW_API_BUTTON_TEXT,
  NEW_CURL_IMPORT,
  NEW_QUERY_FROM_DATASOURCE,
  OMNIBAR_CATEGORY_CREATE_NEW,
  OMNIBAR_CATEGORY_NAVIGATE,
  OMNIBAR_FILTER_ALL_QUERIES,
  OMNIBAR_FILTER_ALL_WIDGETS,
  OMNIBAR_FILTER_JS_OBJECTS,
  PLUS_KEY,
  SLASH_COMMAND_CREATE_A_QUERY_HEADER,
} from "ee/constants/messages";
import type { ValidationTypes } from "constants/WidgetValidation";
import type { Datasource } from "entities/Datasource";
import { PluginPackageName, PluginType } from "entities/Plugin";
import type { WidgetType } from "constants/WidgetConstants";
import type { EntityTypeValue } from "ee/entities/DataTree/types";
import { getPluginByPackageName } from "ee/selectors/entitiesSelector";
import type { DefaultRootState } from "react-redux";
import WidgetFactory from "WidgetProvider/factory";
import {
  CurlIconV2,
  EntityIcon,
  GraphQLIconV2,
  JsFileIconV2,
} from "pages/Editor/Explorer/ExplorerIcons";
import type { EventLocation } from "ee/utils/analyticsUtilTypes";
import { isMacOrIOS, modText, shiftText } from "utils/helpers";
import { FocusEntity } from "navigation/FocusEntity";
import AnalyticsUtil from "ee/utils/AnalyticsUtil";
import { Icon } from "@appsmith/ads";
import type { ActionParentEntityTypeInterface } from "ee/entities/Engine/actionHelpers";
import {
  createNewAPIBasedOnParentEntity,
  createNewJSCollectionBasedOnParentEntity,
} from "ee/actions/helpers";
import { openCurlImportModal } from "pages/Editor/CurlImport/store/curlImportActions";

export type SelectEvent =
  | React.MouseEvent
  | React.KeyboardEvent
  | KeyboardEvent
  | null;

export interface RecentEntity {
  type: FocusEntity;
  id: string;
  pageId: string;
}

export enum SEARCH_CATEGORY_ID {
  NAVIGATION = "Navigate",
  INIT = "INIT",
  ACTION_OPERATION = "Create new",
}

export enum SEARCH_ITEM_TYPES {
  action = "action",
  widget = "widget",
  datasource = "datasource",
  page = "page",
  sectionTitle = "sectionTitle",
  placeholder = "placeholder",
  jsAction = "jsAction",
  category = "category",
  actionOperation = "actionOperation",
}

export const getComboHelpText = (categoryId: SEARCH_CATEGORY_ID) => {
  switch (categoryId) {
    case SEARCH_CATEGORY_ID.NAVIGATION:
      return <>{modText()} P</>;
    case SEARCH_CATEGORY_ID.INIT:
      return <>{modText()} K</>;
    case SEARCH_CATEGORY_ID.ACTION_OPERATION:
      return (
        <>
          {modText()} {shiftText()}{" "}
          {isMacOrIOS() ? "+" : createMessage(PLUS_KEY)}
        </>
      );
  }
  return null;
};

export interface Snippet {
  entities?: [string];
  fields?: [string];
  dataType?: string;
  language: string;
  body: SnippetBody;
}

export interface SnippetBody {
  title: string;
  snippet: string;
  isTrigger?: boolean;
  args: [SnippetArgument];
  summary: string;
  template: string;
  snippetMeta?: string;
  shortTitle?: string;
}

export type FilterEntity = WidgetType | EntityTypeValue;

const filterEntityTypeLabelMessages: Partial<
  Record<EntityTypeValue, () => string>
> = {
  ACTION: OMNIBAR_FILTER_ALL_QUERIES,
  WIDGET: OMNIBAR_FILTER_ALL_WIDGETS,
  JSACTION: OMNIBAR_FILTER_JS_OBJECTS,
};

export const getSnippetFilterLabel = (
  state: DefaultRootState,
  label: string,
) => {
  const labelMessage = filterEntityTypeLabelMessages[label as EntityTypeValue];
  return (
    WidgetFactory.widgetConfigMap.get(label as WidgetType)?.widgetName ||
    getPluginByPackageName(state, label)?.name ||
    (labelMessage ? createMessage(labelMessage) : undefined) ||
    label
  );
};

export interface SnippetArgument {
  identifier: string;
  name: string;
  type: ValidationTypes;
  placeholder?: boolean;
}

export interface SearchCategory {
  id: SEARCH_CATEGORY_ID;
  kind?: SEARCH_ITEM_TYPES;
  title?: string;
  desc?: string;
  show?: () => boolean;
}

// TODO: Fix this the next time the file is edited
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getOptionalFilters(optionalFilterMeta: any) {
  return Object.entries(optionalFilterMeta || {}).reduce(
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (acc: Array<string>, [key, value]: any) => {
      value.forEach((value: string) => acc.push(`${key}:${value}`));

      return acc;
    },
    [],
  );
}

export const initCategory: SearchCategory = {
  id: SEARCH_CATEGORY_ID.INIT,
};

export const getFilterCategories = (): Record<
  SEARCH_CATEGORY_ID,
  SearchCategory
> => {
  return {
    [SEARCH_CATEGORY_ID.NAVIGATION]: {
      title: createMessage(OMNIBAR_CATEGORY_NAVIGATE),
      kind: SEARCH_ITEM_TYPES.category,
      id: SEARCH_CATEGORY_ID.NAVIGATION,
      desc: createMessage(NAV_DESCRIPTION),
    },
    [SEARCH_CATEGORY_ID.ACTION_OPERATION]: {
      title: createMessage(OMNIBAR_CATEGORY_CREATE_NEW),
      kind: SEARCH_ITEM_TYPES.category,
      id: SEARCH_CATEGORY_ID.ACTION_OPERATION,
      desc: createMessage(ACTION_OPERATION_DESCRIPTION),
    },
    [SEARCH_CATEGORY_ID.INIT]: initCategory,
  };
};

export const isNavigation = (category: SearchCategory) =>
  category.id === SEARCH_CATEGORY_ID.NAVIGATION;
export const isMenu = (category: SearchCategory) =>
  category.id === SEARCH_CATEGORY_ID.INIT;
export const isActionOperation = (category: SearchCategory) =>
  category.id === SEARCH_CATEGORY_ID.ACTION_OPERATION;

export const getFilterCategoryList = () =>
  Object.values(getFilterCategories()).filter((cat: SearchCategory) => {
    return cat.show ? cat.show() : true;
  });

// TODO: Fix this the next time the file is edited
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SearchItem = Datasource | any;

// todo better checks here?
export const getItemType = (item: SearchItem): SEARCH_ITEM_TYPES => {
  let type: SEARCH_ITEM_TYPES;

  if (item.widgetName) type = SEARCH_ITEM_TYPES.widget;
  else if (
    item.kind === SEARCH_ITEM_TYPES.page ||
    item.kind === SEARCH_ITEM_TYPES.sectionTitle ||
    item.kind === SEARCH_ITEM_TYPES.placeholder ||
    item.kind === SEARCH_ITEM_TYPES.category ||
    item.kind === SEARCH_ITEM_TYPES.actionOperation
  )
    type = item.kind;
  else if (item.config?.pluginType === PluginType.JS)
    type = SEARCH_ITEM_TYPES.jsAction;
  else if (item.config?.name) type = SEARCH_ITEM_TYPES.action;
  else type = SEARCH_ITEM_TYPES.datasource;

  return type;
};

export const getItemTitle = (item: SearchItem): string => {
  const type = getItemType(item);

  switch (type) {
    case SEARCH_ITEM_TYPES.action:
    case SEARCH_ITEM_TYPES.jsAction:
      return item?.config?.name;
    case SEARCH_ITEM_TYPES.widget:
      return item?.widgetName;
    case SEARCH_ITEM_TYPES.datasource:
      return item?.name;
    case SEARCH_ITEM_TYPES.page:
      return item?.pageName;
    case SEARCH_ITEM_TYPES.sectionTitle:
    case SEARCH_ITEM_TYPES.placeholder:
      return item?.title;
    case SEARCH_ITEM_TYPES.actionOperation:
      return item.title;
    default:
      return "";
  }
};

export const getItemPage = (item: SearchItem): string => {
  const type = getItemType(item);

  switch (type) {
    case SEARCH_ITEM_TYPES.action:
    case SEARCH_ITEM_TYPES.jsAction:
      return item?.config?.pageId;
    case SEARCH_ITEM_TYPES.widget:
    case SEARCH_ITEM_TYPES.page:
      return item?.pageId;
    default:
      return "";
  }
};

// TODO: Fix this the next time the file is edited
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const attachKind = (source: any[], kind: string) => {
  return source.map((s) => ({
    ...s,
    kind,
  }));
};

export const getEntityId = (entity: {
  entityType: FocusEntity;
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}) => {
  const { entityType } = entity;

  switch (entityType) {
    case FocusEntity.DATASOURCE:
      return entity.id;
    case FocusEntity.API:
    case FocusEntity.QUERY:
    case FocusEntity.JS_OBJECT:
      return entity.config?.id;
    case FocusEntity.WIDGET:
      return entity.widgetId;
    case FocusEntity.CANVAS:
    case FocusEntity.EDITOR:
      return entity.pageId;
    case FocusEntity.NONE:
      break;
  }
};

export interface ActionOperation {
  title: string;
  desc: string;
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon?: any;
  kind: SEARCH_ITEM_TYPES;
  action?: (
    entityId: string,
    location: EventLocation,
    entityType?: ActionParentEntityTypeInterface,
    // TODO: Fix this the next time the file is edited
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ) => any;
  // TODO: Fix this the next time the file is edited
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  redirect?: (entityId: string, location: EventLocation) => any;
  pluginId?: string;
  focusEntityType?: FocusEntity;
  dsName?: string;
  entityExplorerTitle?: string;
  isBeta?: boolean;
  tooltip?: string;
}

export const getActionOperations = (): ActionOperation[] => [
  {
    title: createMessage(NEW_API_BUTTON_TEXT),
    entityExplorerTitle: createMessage(CREATE_NEW_DATASOURCE_REST_API),
    desc: createMessage(CREATE_A_NEW_ITEM, "API"),
    kind: SEARCH_ITEM_TYPES.actionOperation,
    action: (
      entityId: string,
      location: EventLocation,
      entityType?: ActionParentEntityTypeInterface,
    ) =>
      createNewAPIBasedOnParentEntity(
        entityId,
        location,
        undefined,
        entityType,
      ),
    focusEntityType: FocusEntity.API,
  },
  {
    title: createMessage(NEW_API_BUTTON_TEXT),
    entityExplorerTitle: createMessage(CREATE_NEW_DATASOURCE_GRAPHQL_API),
    desc: createMessage(CREATE_A_NEW_ITEM, "API"),
    icon: <GraphQLIconV2 />,
    kind: SEARCH_ITEM_TYPES.actionOperation,
    action: (
      entityId: string,
      location: EventLocation,
      entityType?: ActionParentEntityTypeInterface,
    ) =>
      createNewAPIBasedOnParentEntity(
        entityId,
        location,
        PluginPackageName.GRAPHQL,
        entityType,
      ),
    focusEntityType: FocusEntity.API,
  },
  {
    title: createMessage(ACTION_CREATOR_NEW_JS_OBJECT),
    entityExplorerTitle: createMessage(IMPORT_FROM_CURL),
    desc: createMessage(
      CREATE_A_NEW_ITEM,
      createMessage(EDITOR_PANE_TEXTS.search_objects.jsObject),
    ),
    kind: SEARCH_ITEM_TYPES.actionOperation,
    icon: JsFileIconV2(),
    action: (
      entityId: string,
      from: EventLocation,
      entityType?: ActionParentEntityTypeInterface,
    ) => createNewJSCollectionBasedOnParentEntity(entityId, from, entityType),
    focusEntityType: FocusEntity.JS_OBJECT,
  },
  {
    title: createMessage(NEW_CURL_IMPORT),
    desc: createMessage(IMPORT_CURL_REQUEST),
    kind: SEARCH_ITEM_TYPES.actionOperation,
    icon: <CurlIconV2 />,
    action: () => openCurlImportModal(),
    focusEntityType: FocusEntity.API,
  },
];

export const getCreateQueryOption = (): ActionOperation => ({
  desc: "",
  title: createMessage(SLASH_COMMAND_CREATE_A_QUERY_HEADER),
  kind: SEARCH_ITEM_TYPES.sectionTitle,
  focusEntityType: FocusEntity.QUERY,
});

export const generateCreateQueryForDSOption = (
  ds: Datasource,
  onClick: (entityId: string, from: EventLocation) => void,
) => {
  return {
    title: createMessage(NEW_QUERY_FROM_DATASOURCE, ds.name),
    shortTitle: createMessage(DATASOURCE_QUERY_SHORT_TITLE, ds.name),
    desc: createMessage(CREATE_QUERY_IN_DATASOURCE, ds.name),
    pluginId: ds.pluginId,
    kind: SEARCH_ITEM_TYPES.actionOperation,
    action: onClick,
    focusEntityType: FocusEntity.QUERY,
    dsName: ds.name,
  };
};

export const generateCreateNewDSOption = (
  filteredFileOperations: ActionOperation[],
  onRedirect: (id: string) => void,
) => {
  return [
    ...filteredFileOperations,
    {
      desc: createMessage(CREATE_NEW_DATASOURCE_IN_WORKSPACE),
      title: createMessage(CREATE_NEW_DATASOURCE),
      icon: (
        <EntityIcon>
          <Icon name="plus" size="lg" />
        </EntityIcon>
      ),
      kind: SEARCH_ITEM_TYPES.actionOperation,
      redirect: (id: string, entryPoint: string) => {
        onRedirect(id);
        // Event for datasource creation click
        AnalyticsUtil.logEvent("NAVIGATE_TO_CREATE_NEW_DATASOURCE_PAGE", {
          entryPoint,
        });
      },
      focusEntityType: FocusEntity.DATASOURCE,
    },
  ];
};

export const isMatching = (text = "", query = "") => {
  if (typeof text === "string" && typeof query === "string") {
    return text.toLowerCase().indexOf(query.toLowerCase()) > -1;
  }

  return false;
};
