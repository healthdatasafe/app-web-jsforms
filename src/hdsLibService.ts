import { initHDSModel, type HDSModel } from 'hds-lib';

import { jsonFormForItemDef, isSupportedItem } from '../src-futureLib/index.js';

type HDSItemDef = NonNullable<ReturnType<HDSModel['itemsDefs']['forKey']>>;

let model: HDSModel | null = null;

async function ensureInit() {
  if (model != null) return model;
  model = await initHDSModel();
}

export async function getItems() {
  await ensureInit();
  if (model == null) return []; // not possible - but here to avoid ts error
  const items = [];
  for (const itemDef of model.itemsDefs.getAllActive()) {
    if (!isSupportedItem(itemDef.data)) continue; // types this form builder has no schema for yet
    items.push({
      key: itemDef.key,
      label: itemDef.label
    });
  }
  return items;
}

export function getSchema(itemKey: string): ResultSchema {
  if (model == null) throw new Error('Call getItems() first to initialize model');
  const itemDef = model.itemsDefs.forKey(itemKey);
  if (itemDef == null) throw new Error(`Cannot find item with key: "${itemKey}"`);
  const jsonForm = jsonFormForItemDef(itemDef);
  return {schema: jsonForm.schema, eventDataForFormData: jsonForm.eventDataForFormData, uiSchema: {}, itemDef};
}

// type defs

export enum LocalizableTextLanguages {
    English = 'en',
    French = 'fr',
    Spanish = 'es'
}

export type LocalizableText = {
    [LocalizableTextLanguages.English]: string;
    [LocalizableTextLanguages.French]?: string;
    [LocalizableTextLanguages.Spanish]?: string;
};


export type ErrorResult = {
    error: string
};


export type ResultSchema = {
  schema: any,
  uiSchema: any,
  itemDef: HDSItemDef,
  eventDataForFormData: (data: any) => any
}