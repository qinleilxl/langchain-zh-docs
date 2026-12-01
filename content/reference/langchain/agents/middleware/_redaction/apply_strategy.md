---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_redaction/apply_strategy"
title: "apply_strategy"
qualifiedName: "langchain.agents.middleware._redaction.apply_strategy"
descriptionZh: "对内容中的匹配项应用配置的策略。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_redaction.py#L306"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对内容中的匹配项应用配置的策略。

## 签名 {#signature}

```python
def apply_strategy(
    content: str,
    matches: list[PIIMatch],
    strategy: RedactionStrategy,
) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="content"></span>`content` | `str` | 是 | 要应用策略的内容。 |
| <span id="matches"></span>`matches` | `list[PIIMatch]` | 是 | 检出的个人身份信息匹配项列表。 |
| <span id="strategy"></span>`strategy` | `RedactionStrategy` | 是 | 要使用的脱敏策略。 |

## 返回值 {#returns}

`str`

应用策略后的内容。

## 异常 {#raises}

- `PIIDetectionError`：策略为 `'block'` 且检出匹配项时抛出。
- `ValueError`：指定了未知的策略时抛出。
