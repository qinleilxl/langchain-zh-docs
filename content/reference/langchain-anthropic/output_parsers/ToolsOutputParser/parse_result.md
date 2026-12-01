---
source: "https://reference.langchain.com/python/langchain-anthropic/output_parsers/ToolsOutputParser/parse_result"
title: "parse_result"
kind: "method"
descriptionZh: "将模型生成结果的候选列表解析为指定格式。"
status: "translated"
qualifiedName: "langchain_anthropic.output_parsers.ToolsOutputParser.parse_result"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/output_parsers.py#L28"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

将模型生成结果的候选列表解析为指定格式。


## 签名 {#signature}


~~~python
parse_result(
    self,
    result: list[Generation],
    *,
    partial: bool = False,
) -> Any
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="result"></span>`result` | `list[Generation]` | 是 | 要解析的 `Generation` 列表。列表中的各项应是同一模型输入对应的不同候选输出。 |
| <span id="partial"></span>`partial` | `bool` | 否 | （未使用）是否为部分结果。若为 `True`，解析器可返回可能不完整或无效的部分结果。默认值：`False`。 |

## 返回值 {#returns}


`Any`

返回结构化输出。
