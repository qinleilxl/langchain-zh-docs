---
title: parseBase64DataUrl
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/parseBase64DataUrl
descriptionZh: 解析 Base64 数据 URL，并按需解码为字节。
status: translated
qualifiedName: "@langchain/core/messages/parseBase64DataUrl"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L323
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseBase64DataUrl

读取形如 `data:type/subtype;base64,...` 的 URL，返回小写的 MIME 类型。默认保留 Base64 字符串；若传入 `asTypedArray: true`，则使用 `atob()` 解码并返回 `Uint8Array`。

> **弃用说明：** 此函数已弃用。新代码请使用 [`ContentBlock/Multimodal/Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 表示多模态数据，避免依赖旧版数据内容块格式。

## 签名 {#signature}

```typescript
export function parseBase64DataUrl({
  dataUrl,
  asTypedArray,
}: {
  dataUrl: string;
  asTypedArray: true;
}): { data: Uint8Array; mime_type: string } | undefined;

export function parseBase64DataUrl({
  dataUrl,
  asTypedArray,
}: {
  dataUrl: string;
  asTypedArray?: false;
}): { data: string; mime_type: string } | undefined;
```

## 参数 {#parameters}

### `dataUrl` {#dataUrl}

参数对象中的必填字符串字段。要解析的 Base64 数据 URL。

### `asTypedArray` {#asTypedArray}

同一参数对象中的可选布尔字段，默认值为 `false`。设为 `true` 时返回解码后的字节。

## 返回值 {#returns}

匹配 URL 格式时返回 `{ data, mime_type }`；不匹配时返回 `undefined`。如果字符符合 URL 形式却不是有效的 Base64，解码时仍可能抛出异常。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L323)
