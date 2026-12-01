---
source: https://reference.langchain.com/python/langchain-core/messages/base/TextAccessor
title: TextAccessor
kind: class
descriptionZh: 类似字符串的对象，既支持属性访问，也支持方法调用。
qualifiedName: langchain_core.messages.base.TextAccessor
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L46
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

类似字符串的对象，既支持属性访问，也支持方法调用。

在消息对象从方法调用过渡到属性访问时维持向后兼容。LangChain 1.0 以前通过调用 `.text()` 读取消息文本；从 1.0 起建议通过属性 `.text` 读取。

为避免已有代码立即失效，`TextAccessor` 同时支持两种写法：
- 推荐的属性访问：`message.text`（直接返回字符串）。
- 旧版的方法调用：`message.text()`（可调用，会发出弃用警告）。

## 签名 {#signature}

```python
TextAccessor()
```

## 继承关系 {#extends}

- `str`
