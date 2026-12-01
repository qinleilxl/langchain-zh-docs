---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot/_FewShotPromptTemplateMixin/check_examples_and_selector
title: check_examples_and_selector
kind: method
descriptionZh: 检查是否在 `examples` 和 `example_selector` 中恰好提供了一项。
qualifiedName: langchain_core.prompts.few_shot._FewShotPromptTemplateMixin.check_examples_and_selector
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot.py#L53
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查是否在 `examples` 和 `example_selector` 中恰好提供了一项。

## 签名 {#signature}

```python
@classmethod
def check_examples_and_selector(cls, values: dict[str, Any]) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="values"></span>`values` | `dict[str, Any]` | 是 | 待检查的值。 |

## 返回值 {#returns}

`Any`

通过检查的值。

## 异常 {#raises}

- `ValueError`：两项都缺失或都为 `None`，或者两项都为真值。按当前实现，空示例列表不会触发第二项检查。
