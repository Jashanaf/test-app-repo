import { SnowtypeConfig } from "@snowplow/snowtype/types";
const config: SnowtypeConfig = {
  igluCentralSchemas: [],
  dataStructures: [],
  repositories: [],
  eventSpecificationIds: [],
  dataProductIds: ['f2645a5d-9073-4059-a917-770e5d91457b'],
  organizationId: '3883f10d-d184-4c33-af53-32ae57aaf14b',
  tracker: '@snowplow/browser-tracker',
  language: 'typescript',
  outpath: './snowtype'
}

export default config;