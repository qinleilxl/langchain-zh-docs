---
source: https://reference.langchain.com/python/langchain-core/runnables/router/RouterInput
title: RouterInput
kind: class
descriptionZh: 路由组件接收的输入格式。
qualifiedName: langchain_core.runnables.router.RouterInput
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/router.py#L37
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

路由组件接收的输入格式。

## 签名 {#signature}

```python
class RouterInput(TypedDict):
    key: str
    input: Any

RouterInput()
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    key: str,
    input: Any,
)
```

| 名称 | 类型 |
| ------ | ------ |
| `key` | `str` |
| `input` | `Any` |

## 属性 {#properties}

- <span id="member-key-0"></span>[`key`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterInput/key)：用来决定路由目标的键。
- <span id="member-input-1"></span>[`input`](https://reference.langchain.com/python/langchain-core/runnables/router/RouterInput/input)：要传给所选 `Runnable) 的输入。
