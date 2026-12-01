---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/aadd
title: aadd
kind: function
descriptionZh: 异步依次相加一系列支持加法的对象。
qualifiedName: langchain_core.runnables.utils.aadd
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L561
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步依次相加一系列支持加法的对象。

## 签名 {#signature}

```python
async def aadd(addables: AsyncIterable[Addable]) -> Addable | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="addables"></span>`addables` | `AsyncIterable[Addable]` | 是 | 要执行相加操作的对象。 |

## 返回值 {#returns}

`Addable | None`

这些对象依次相加所得的结果。
