---
title: utils/ssrf
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/ssrf
descriptionZh: "校验 URL 和来源，辅助防范服务端请求伪造（SSRF）。"
status: translated
qualifiedName: "@langchain/core/utils/ssrf"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/ssrf.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

本模块提供连接前的静态校验，包括识别本地地址、私有地址和云元数据端点。`validateSafeUrl()` 不会进行 DNS 解析。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/ssrf";
```

## 函数 {#functions}

### [`isCloudMetadata`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isCloudMetadata) {#member-isCloudMetadata-0}

检查主机名或 IP 地址是否为已知的云元数据端点。

### [`isLocalhost`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isLocalhost) {#member-isLocalhost-1}

检查主机名或 IP 地址是否指向本地主机。

### [`isPrivateIp`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isPrivateIp) {#member-isPrivateIp-2}

检查 IP 地址是否属于私有或本地使用的范围，例如 RFC 1918 私有网段、环回地址和链路本地地址。

### [`isSafeUrl`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isSafeUrl) {#member-isSafeUrl-3}

检查 URL 是否可以安全连接。返回检查结果，不抛出校验异常。

### [`isSameOrigin`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isSameOrigin) {#member-isSameOrigin-4}

比较两个 URL 的协议方案、主机和端口，判断它们是否同源。使用 URL 的结构化解析，避免仅由写法不同导致的校验绕过。

### [`validateSafeUrl`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/validateSafeUrl) {#member-validateSafeUrl-5}

校验 URL 是否可以安全连接。对主机名和直接使用的 IP 地址进行静态检查，不执行 DNS 解析。
