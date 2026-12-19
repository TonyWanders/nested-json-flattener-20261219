# Nested JSON Flattener

![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)
![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/TonyWanders/nested-json-flattener-20261219/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/TonyWanders/nested-json-flattener-20261219/reward.svg)

Entry for the make.fun bounty "Fastest Nested JSON Flattener to Dotted CSV"
(https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce).

`main.ts` (Node 22, no dependencies) reads each `/input/<id>.in` JSON array,
flattens nested plain objects into dotted keys, keeps arrays as compact JSON
strings, emits null or missing fields as empty strings, sorts all column
names lexicographically, preserves input row order, and writes RFC 4180 CSV
to `/output/<id>.out`. With no `/input` files it reads stdin and writes
stdout, so the public sample runs as `node main.ts < sample.txt`.
