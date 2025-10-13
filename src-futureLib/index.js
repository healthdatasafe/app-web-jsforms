import { l } from '@hds/lib-js';
import { schemaFor } from './schemas';


export function jsonFormForItemDef(itemDef) {
  const jsonFrom = _jsonFormForItemDef(itemDef);

  function eventDataForFormData(formData) {
    const copyFormData = structuredClone(formData);
    if (jsonFrom.processData) {
      const status = jsonFrom.processData(copyFormData);
      if (status.createEvent === false) return null;
    }
    const eventData = itemDef.eventTemplate();
    Object.assign(eventData, copyFormData);
    return eventData;
  }
  return { schema: jsonFrom.schema, eventDataForFormData };
}

function _jsonFormForItemDef(itemDef) {
  const type = itemDef.data.type;
  const content = schemaFor(itemDef.data);

  // special cases ----

  if (type === 'checkbox' && itemDef.data.eventType === 'activity/plain') {
    return {
      schema: content, // no content
      processData: (data) => {
        if (data === true) return {};
        return { createEvent: false };
      }
    };
  }

  if (type === 'select' && itemDef.data.eventType === 'ratio/generic') {
    const relativeTo = Math.max(...Object.keys(itemDef.data.options));
    return {
      schema: {
        title: '',
        type: 'object',
        properties: {
          content: {
            title: '',
            type: 'object',
            properties: {
               value: content
            },
            required: ['value']
          }
        }
      },
      processData: (data) => {
        if (data.content == null) return { createEvent: false };
        data.content.relativeTo = relativeTo;
        return {};
      }
    };
  }


  // ---------- standard case

  const result = {
    schema: {
      title: '',
      type: 'object',
      properties: {
        content
      },
      required: ['content']
    }
  };

  if (itemDef.data?.variations?.eventType) {
    const eventTypesV = itemDef.data.variations.eventType;
    result.schema.properties.type = {
      title: l(eventTypesV.label),
      type: 'string',
      oneOf: eventTypesV.options.map((o) => ({ const: o.value, title: l(o.label)}))
    };
  }
  return result;
}
