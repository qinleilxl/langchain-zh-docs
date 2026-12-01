---
source: https://reference.langchain.com/python/deepagents/middleware/_utils/is_anthropic_chat_model
title: is_anthropic_chat_model
kind: function
descriptionZh: 判断模型是不是 langchain_anthropic 提供的聊天模型。
qualifiedName: deepagents.middleware._utils.is_anthropic_chat_model
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_utils.py#L34
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

判断模型是不是 `langchain_anthropic` 提供的聊天模型。

函数查询 `sys.modules`，而不主动导入 `langchain_anthropic`。只要存在 `ChatAnthropic` 实例，其模块就已经加载；主动导入则会让每次导入 `deepagents` 都额外加载 `anthropic` SDK。

## 签名 {#signature}

```python
is_anthropic_chat_model(
    model: object,
) -> TypeGuard[ChatAnthropic]
```

## 参数 {#parameters}

- `model`：待检查的模型对象。

## 返回值 {#returns}

若模型是 `ChatAnthropic` 的实例则返回 `True`，同时为类型检查收窄模型类型。
