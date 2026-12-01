---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromSchema"
title: "OmitFromSchema"
qualifiedName: "langchain.agents.middleware.types.OmitFromSchema"
descriptionZh: "标记状态字段应从输入模式或输出模式中排除的注解。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L330"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

标记状态字段应从输入模式或输出模式中排除的注解。

## 签名 {#signature}

```python
OmitFromSchema(input: bool=True, output: bool=True)
```

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    input: bool = True,
    output: bool = True,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `input` | `bool` |
| `output` | `bool` |

## 属性 {#properties}

- <span id="member-input-0"></span>[`input`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromSchema/input)：是否从输入模式中排除该字段。
- <span id="member-output-1"></span>[`output`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromSchema/output)：是否从输出模式中排除该字段。
