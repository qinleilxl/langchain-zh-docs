---
title: _isMessageFieldWithRole
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/_isMessageFieldWithRole
descriptionZh: 判断消息输入是否带有字符串类型的 role 字段。
status: translated
qualifiedName: "@langchain/core/messages/_isMessageFieldWithRole"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L741
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _isMessageFieldWithRole

此类型守卫只检查 `role` 是否为字符串，不会进一步校验角色名称或消息内容。

## 签名 {#signature}

```typescript
_isMessageFieldWithRole(x: BaseMessageLike): x is MessageFieldWithRole
```

## 参数 {#parameters}

### `x` {#x}

类型：`BaseMessageLike`。必填。要检查的消息输入。

## 返回值 {#returns}

`x is MessageFieldWithRole`。若 `role` 是字符串，返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L741)
