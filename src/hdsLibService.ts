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
  itemKey: string
}

export async function getSchema(itemKey: string): Promise<ResultSchema> {
  return {schema, uiSchema, itemKey};
}

const schema = {
  'type': 'object',
  'properties': {
    'name': {
      'type': 'string',
      'minLength': 1
    },
    'description': {
      'title': 'Long Description',
      'type': 'string'
    },
    'done': {
      'type': 'boolean'
    },
    'due_date': {
      'type': 'string',
      'format': 'date'
    },
    'rating': {
      'type': 'integer',
      'maximum': 5
    },
    'recurrence': {
      'type': 'string',
      'enum': ['Never', 'Daily', 'Weekly', 'Monthly']
    },
    'recurrence_interval': {
      'type': 'integer'
    }
  },
  'required': ['name', 'due_date']
};

const uiSchema = {
  'type': 'VerticalLayout',
  'elements': [
    {
      'type': 'Control',
      'label': 'Completed',
      'scope': '#/properties/done'
    },
    {
      'type': 'Control',
      'scope': '#/properties/name'
    },
    {
      'type': 'HorizontalLayout',
      'elements': [
        {
          'type': 'Control',
          'scope': '#/properties/due_date'
        },
        {
          'type': 'Control',
          'scope': '#/properties/rating'
        }
      ]
    },
    {
      'type': 'HorizontalLayout',
      'elements': [
        {
          'type': 'Control',
          'scope': '#/properties/recurrence'
        },
        {
          'type': 'Control',
          'scope': '#/properties/recurrence_interval',
          'rule': {
            'effect': 'HIDE',
            'condition': {
              'type': 'LEAF',
              'scope': '#/properties/recurrence',
              'expectedValue': 'Never'
            }
          }
        }
      ]
    },
    {
      'type': 'Control',
      'scope': '#/properties/description',
      'options': {
        'multi': true
      }
    }
  ]
};

