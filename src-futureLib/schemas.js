import { l } from '@hds/lib-js';


const SCHEMAS_PER_TYPE = { checkbox, date, text, number, select, composite };

export function schemaFor(v) {
  const schema = {
    title: l(v.label)
  };
  if (v.description != null) {
    schema.description = l(v.description);
  }
  const action = SCHEMAS_PER_TYPE[v.type];
  if (action == null) {
    throw new Error(`Cannot find schema for type: "${v.type}"`);
  }
  action(schema, v);
  return schema;
}

// -------- schemas per types ------------ //

function checkbox(schema, v) {
  schema.type = 'boolean';
}

function date(schema, v) {
  schema.type = 'string';
  schema.format = 'date';
  schema.dateSaveFormat = 'YYYY-MM-DD';
}

function text(schema, v) {
   schema.type = 'string';
  if (v.canBeNull !== true) schema.minLength = 1; // ensure at least one character
}

function number(schema, v) {
  schema.type = 'number';
}

function select(schema, v) {
  // check if keys are numbers or string
  const foundNaN = v.options.find(option => isNaN(option.value));
  const options = v.options.map((option) => ({ const: option.value, title: l(option.label)}));
  schema.type = foundNaN ? 'string' : 'number';
  schema.oneOf = options;
}

function composite(schema, v) {
  schema.type = 'object';
  schema.properties = {};
  schema.required = [];
  for (const [key, value] of Object.entries(v.composite)) {
    schema.properties[key] = schemaFor(value);
    if (value.canBeNull !== true) schema.required.push(key);
  }
}