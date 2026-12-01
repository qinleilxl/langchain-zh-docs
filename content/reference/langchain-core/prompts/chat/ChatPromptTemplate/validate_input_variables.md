---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/validate_input_variables
title: validate_input_variables
kind: method
descriptionZh: 验证输入变量。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.validate_input_variables
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1052
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

验证输入变量。

未设置 `input_variables` 时，取所有消息的输入变量的并集。

## 签名 {#signature}

```python
@classmethod
def validate_input_variables(cls, values: dict[str, Any]) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="values"></span>`values` | `dict[str, Any]` | 是 | 待验证的值。 |

## 返回值 {#returns}

`Any`

完成验证后的值。

## 异常 {#raises}

- `ValueError`：启用 `validate_template` 且显式传入了与推断结果不一致的 `input_variables`。
