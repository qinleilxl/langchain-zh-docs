---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/asdict
title: asdict
kind: method
descriptionZh: 返回提示的字典表示。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.asdict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L362
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回提示的字典表示。

## 签名 {#signature}

```python
def asdict(self, **kwargs: Any) -> builtins.dict[str, Any]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给字典转换操作的其他参数。 |

## 返回值 {#returns}

`builtins.dict[str, Any]`

提示的字典表示。
