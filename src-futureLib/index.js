import { l } from '@hds/lib-js';


export function jsonFormForItemDef(itemDef) {
  console.log({itemDef, data: itemDef.data});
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

  if (type === 'checkbox') {
    if (itemDef.data.eventType === 'activity/plain') {
      return {
        schema: {
          title: itemDef.label,
          description: itemDef.description,
          type: 'boolean'
        },
        processData: (data) => {
          console.log('>>>', data);
          if (data === true) return {};
          return { createEvent: false };
        }
      };
    }
    // default
    return {
        schema: content({
          title: itemDef.label,
          description: itemDef.description,
          type: 'boolean'
        })
      };
  }

  if (type === 'date') {
    return {
      schema: content({
        title: itemDef.label,
        description: itemDef.description,
        type: 'string',
        format: 'date',
        dateSaveFormat: 'YYYY-MM-DD'
      })
    };
  };

  if (type === 'text') {
    return {
      schema: content({
          title: itemDef.label,
          description: itemDef.description,
          type: 'string',
          'minLength': 1
        })
      };
  }


  if (type === 'number') {
    const schema = content({
          title: itemDef.label,
          description: itemDef.description,
          type: 'number'
        });

    // handle variations
    console.log(itemDef.data);
    if (itemDef.data?.variations?.eventType) {
      const eventTypesV = itemDef.data.variations.eventType;
      schema.properties.type = {
        title: l(eventTypesV.label),
        type: 'string',
        oneOf: eventTypesV.options.map((o) => ({ const: o.value, title: l(o.label)}))
      };
    }
    console.log({schema});
    return { schema };
  }

  if (type === 'select') {
    if (itemDef.data.eventType === 'ratio/generic') {
      const options = itemDef.data.options.map((o) => ({ const: o.value, title: l(o.label)}));
      const relativeTo = Math.max(...Object.keys(itemDef.data.options));
      return {
        schema: content({
            type: 'object',
            properties: {
              value: {
                title: itemDef.label,
                description: itemDef.description,
                type: 'number',
                oneOf: options
              }
            },
            require: ['value']
        }),
        processData: (data) => {
          if (data.content.value == null) return { createEvent: false };
          data.content.relativeTo = relativeTo;
          return {};
        }
      };
    }
    return {
      schema: content({
        title: itemDef.label,
        description: itemDef.description,
        type: 'string',
        oneOf: itemDef.data.options.map((o) => ({ const: o.value, title: l(o.label)}))
      })};
  }

  return { };
}

function content(content) {
  return {
    type: 'object',
    properties: {
      content
    },
    required: ['content']
  };
}