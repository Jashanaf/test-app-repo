
import { type AnySchema } from "ajv";
export type CardinalityRule = { minCardinality?: number; maxCardinality?: number };
type IgluUrl = string;
type EventSpecificationId = string;

export const entityRules: Record<EventSpecificationId, Record<IgluUrl, CardinalityRule>> = {
  '626e61b6-fd14-4459-8755-9e4723a48d16': {
    'iglu:com.snplow.eng.aws/entity_button/jsonschema/1-0-0': { minCardinality: 0, maxCardinality: undefined }
  },
  '9ecb80b7-15f8-4c8f-ad0c-dcf68d5555b4': {
    'iglu:com.jashana_test2.event/jashana-test2/jsonschema/2-0-0': { minCardinality: 0, maxCardinality: undefined }
  }
}
export const schemasObject: Record<IgluUrl | EventSpecificationId, AnySchema | Record<IgluUrl, AnySchema>> = {
  'iglu:com.jashana_test.event/jashana-test1/jsonschema/1-0-0': {
    description: 'Schema to test button click events',
    properties: {
      name: { type: 'string', description: 'name of the button' },
      size: { type: 'string', description: 'size of the button' }
    },
    additionalProperties: false,
    type: 'object',
    required: [ 'name', 'size' ],
    self: {
      vendor: 'com.jashana_test.event',
      name: 'jashana-test1',
      format: 'jsonschema',
      version: '1-0-0'
    },
    '$schema': 'http://json-schema.org/draft-04/schema#'
  },
  'iglu:com.snplow.eng.aws/entity_button/jsonschema/1-0-0': {
    description: 'Attributes of the button',
    properties: {
      section: {
        type: 'string',
        enum: [ 'header', 'footer', 'body' ],
        description: 'section where the button is situated'
      }
    },
    additionalProperties: false,
    type: 'object',
    self: {
      vendor: 'com.snplow.eng.aws',
      name: 'entity_button',
      format: 'jsonschema',
      version: '1-0-0'
    },
    '$schema': 'http://json-schema.org/draft-04/schema#'
  },
  'iglu:com.jashana_test3.aws/jashana-test3/jsonschema/1-0-0': {
    description: 'test 3 ',
    properties: { test: { type: 'integer', description: 'test' } },
    additionalProperties: false,
    type: 'object',
    required: [ 'test' ],
    self: {
      vendor: 'com.jashana_test3.aws',
      name: 'jashana-test3',
      format: 'jsonschema',
      version: '1-0-0'
    },
    '$schema': 'http://json-schema.org/draft-04/schema#'
  },
  'iglu:com.jashana_test2.event/jashana-test2/jsonschema/2-0-0': {
    description: 'Schema to test an item selected from a list event',
    properties: {
      item_selected: {
        type: 'string',
        enum: [ 'New York', 'San Francisco', 'Tokyo', 'London', 'Paris' ],
        description: 'Item selected from the list'
      },
      item_id: { type: 'integer', description: 'Index of each item' }
    },
    additionalProperties: false,
    type: 'object',
    required: [ 'item_selected', 'item_id' ],
    self: {
      vendor: 'com.jashana_test2.event',
      name: 'jashana-test2',
      format: 'jsonschema',
      version: '2-0-0'
    },
    '$schema': 'http://json-schema.org/draft-04/schema#'
  },
  'iglu:com.snowplowanalytics.snowplow/event_specification/jsonschema/1-0-3': {
    description: 'Entity schema for referencing an event specification',
    properties: {
      id: {
        description: 'Identifier for the event specification that the event adheres to',
        type: 'string',
        maxLength: 254,
        minLength: 1
      },
      name: {
        description: 'Name for the event specification that the event adheres to',
        type: [ 'string', 'null' ],
        maxLength: 256,
        minLength: 1
      },
      data_product_id: {
        description: 'Identifier for the data product that the event specification belongs to',
        type: [ 'string', 'null' ],
        maxLength: 256,
        minLength: 1
      },
      data_product_name: {
        description: 'Name for the data product that the event specification belongs to',
        type: [ 'string', 'null' ],
        maxLength: 256,
        minLength: 1
      },
      data_product_domain: {
        description: 'Domain for the data product that the event specification belongs to',
        type: [ 'string', 'null' ],
        maxLength: 256,
        minLength: 1
      }
    },
    additionalProperties: false,
    type: 'object',
    required: [ 'id' ],
    self: {
      vendor: 'com.snowplowanalytics.snowplow',
      name: 'event_specification',
      format: 'jsonschema',
      version: '1-0-3'
    },
    '$schema': 'http://json-schema.org/draft-04/schema#'
  },
  '626e61b6-fd14-4459-8755-9e4723a48d16': {
    'iglu:com.jashana_test.event/jashana-test1/jsonschema/1-0-0': {
      description: 'Schema to test button click events',
      properties: {
        name: { type: 'string', description: 'name of the button' },
        size: { type: 'string', description: 'size of the button' }
      },
      additionalProperties: false,
      type: 'object',
      required: [ 'name', 'size' ],
      self: {
        vendor: 'com.jashana_test.event',
        name: 'jashana-test1',
        format: 'jsonschema',
        version: '1-0-0'
      },
      '$schema': 'http://json-schema.org/draft-04/schema#'
    },
    'iglu:com.snplow.eng.aws/entity_button/jsonschema/1-0-0': {
      description: 'Attributes of the button',
      properties: {
        section: {
          type: 'string',
          enum: [ 'header', 'footer', 'body' ],
          description: 'section where the button is situated'
        }
      },
      additionalProperties: false,
      type: 'object',
      self: {
        vendor: 'com.snplow.eng.aws',
        name: 'entity_button',
        format: 'jsonschema',
        version: '1-0-0'
      },
      '$schema': 'http://json-schema.org/draft-04/schema#'
    }
  },
  '9ecb80b7-15f8-4c8f-ad0c-dcf68d5555b4': {
    'iglu:com.jashana_test3.aws/jashana-test3/jsonschema/1-0-0': {
      description: 'test 3 ',
      properties: { test: { type: 'integer', description: 'test' } },
      additionalProperties: false,
      type: 'object',
      required: [ 'test' ],
      self: {
        vendor: 'com.jashana_test3.aws',
        name: 'jashana-test3',
        format: 'jsonschema',
        version: '1-0-0'
      },
      '$schema': 'http://json-schema.org/draft-04/schema#'
    },
    'iglu:com.jashana_test2.event/jashana-test2/jsonschema/2-0-0': {
      description: 'Schema to test an item selected from a list event',
      properties: {
        item_selected: {
          type: 'string',
          enum: [ 'New York', 'San Francisco', 'Tokyo', 'London', 'Paris' ],
          description: 'Item selected from the list'
        },
        item_id: { type: 'integer', description: 'Index of each item' }
      },
      additionalProperties: false,
      type: 'object',
      required: [ 'item_selected', 'item_id' ],
      self: {
        vendor: 'com.jashana_test2.event',
        name: 'jashana-test2',
        format: 'jsonschema',
        version: '2-0-0'
      },
      '$schema': 'http://json-schema.org/draft-04/schema#'
    }
  }
}