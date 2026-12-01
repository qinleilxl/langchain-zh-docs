---
source: https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/from_examples
title: from_examples
kind: method
descriptionZh: 使用示例列表及指定的前缀和后缀创建提示。
qualifiedName: langchain_core.prompts.prompt.PromptTemplate.from_examples
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/prompt.py#L203
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用示例列表及指定的前缀和后缀创建提示。

此方法用于根据示例动态创建提示。

## 签名 {#signature}

```python
@classmethod
def from_examples(
    cls,
    examples: list[str],
    suffix: str,
    input_variables: list[str],
    example_separator: str='\n\n',
    prefix: str='',
    **kwargs: Any,
) -> PromptTemplate: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="examples"></span>`examples` | `list[str]` | 是 | 提示所用的示例列表。 |
| <span id="suffix"></span>`suffix` | `str` | 是 | 附在示例列表之后的字符串，通常用来引出用户输入。 |
| <span id="input_variables"></span>`input_variables` | `list[str]` | 是 | 最终提示模板所需的变量名列表。 |
| <span id="example_separator"></span>`example_separator` | `str` | 否 | 示例之间使用的分隔符。 默认值：`'\n\n'`。 |
| <span id="prefix"></span>`prefix` | `str` | 否 | 放在所有示例之前的字符串。上游文档指出它通常也包含示例。 默认值：`''`。 |

## 返回值 {#returns}

`PromptTemplate`

生成的最终提示。
