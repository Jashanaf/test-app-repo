
# Implementation instructions

_A guide on how to implement tracking for the generated Event Specifications._

**Table of contents:**
- [test-1](#test-1)
- [test-2](#test-2)


## [test-1](https://console.snowplowanalytics.com/3883f10d-d184-4c33-af53-32ae57aaf14b/data-products/f2645a5d-9073-4059-a917-770e5d91457b/event-specifications/626e61b6-fd14-4459-8755-9e4723a48d16)

|       |  |
| ----------- | ----------- |  
| **Id** | 626e61b6-fd14-4459-8755-9e4723a48d16 |
| **Version** | 2 |
| **Data Product Id** | f2645a5d-9073-4059-a917-770e5d91457b | 
| **Source Application/s** | jashana-web |
| **Event Data Structure** | jashana-test1/1-0-0 |
| **Entity Data Structures** | entity_button/1-0-0 |
| **Code** | [Link](./snowplow.ts#L335) |
| **Data Product Domain** | _N/A_ |



#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
entity_button | ❌ | At least `0`




## [test-2](https://console.snowplowanalytics.com/3883f10d-d184-4c33-af53-32ae57aaf14b/data-products/f2645a5d-9073-4059-a917-770e5d91457b/event-specifications/9ecb80b7-15f8-4c8f-ad0c-dcf68d5555b4)

|       |  |
| ----------- | ----------- |  
| **Id** | 9ecb80b7-15f8-4c8f-ad0c-dcf68d5555b4 |
| **Version** | 2 |
| **Data Product Id** | f2645a5d-9073-4059-a917-770e5d91457b | 
| **Source Application/s** | jashana-web |
| **Event Data Structure** | jashana-test3/1-0-0 |
| **Entity Data Structures** | jashana-test2/2-0-0 |
| **Code** | [Link](./snowplow.ts#L365) |
| **Data Product Domain** | _N/A_ |



#### Entity Cardinality Rules
|    Name   | Required  | Number of entities  |
| ----------- | ----------- |  ----------- |
jashana-test2 | ❌ | At least `0`



