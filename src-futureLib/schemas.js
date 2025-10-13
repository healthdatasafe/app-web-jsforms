import { l } from '@hds/lib-js';


export function schemaFor(v) {
  const schema = {
    title: l(v.label)
  };
  if (v.description != null) {
    schema.description = l(v.description);
  }
  switch (v.type) {
    case 'checkbox':
      schema.type = 'boolean';
      break;
    case 'date':
      schema.type = 'string';
      schema.format = 'date';
      schema.dateSaveFormat = 'YYYY-MM-DD';
      break;
    case 'text':
      schema.type = 'string';
      if (v.canBeNull !== true) schema.minLength = 1; // ensure at least one character
      break;
    case 'number':
      schema.type = 'number';
      break;
    case 'select':
      // check if keys are numbers or string
      const foundNaN = v.options.find(option => isNaN(option.value));
      const options = v.options.map((option) => ({ const: option.value, title: l(option.label)}));
       schema.type = foundNaN ? 'string' : 'number';
       schema.oneOf = options;
       break;
    case 'composite':
      schema.type = 'object';
      schema.properties = {};
      schema.required = [];
      for (const [key, value] of Object.entries(v.composite)) {
        schema.properties[key] = schemaFor(value);
        if (value.canBeNull !== true) schema.required.push(key);
      }
      break;
    default:
      throw new Error(`Cannot find jsonFrom Schema for type: "${v.type}".`)
  }
  return schema;
}