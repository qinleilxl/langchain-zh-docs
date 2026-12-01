---
title: "objectURL"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/VideoMedia/objectURL"
descriptionZh: "首次访问时通过 `URL.createObjectURL` 为 `blob` 创建并缓存对象 URL。"
status: "translated"
qualifiedName: "@langchain/react/VideoMedia/objectURL"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L119"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# objectURL

所属类型：[`VideoMedia`](https://reference.langchain.com/javascript/langchain-react/VideoMedia#member-objectURL-8)。

首次访问时通过 `URL.createObjectURL` 为 `blob` 创建并缓存对象 URL。重复访问返回同一个 URL。调用 `revoke()` 释放它，下一次访问会重新创建。关闭 `ThreadStream` 时也会自动撤销，以防资源泄露。

## 签名 {#signature}

```javascript
objectURL: Promise<string>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L119)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
