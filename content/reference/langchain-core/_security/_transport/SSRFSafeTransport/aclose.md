---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/_security/_transport/SSRFSafeTransport/aclose"
title: "aclose"
qualifiedName: "langchain_core._security._transport.SSRFSafeTransport.aclose"
descriptionZh: "以异步方式关闭底层 HTTPX 传输层。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/_security/_transport.py#L121"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

> 这是 LangChain Core 的内部实现，不属于稳定的公开 API。上游可能不经通知就更改或移除该实现；外部项目请勿直接导入或依赖它。若发现安全问题，请报告使用此实现的公开 API。

以异步方式关闭底层 HTTPX 传输层。

## 签名 {#signature}

~~~python
async def aclose(self) -> None
~~~

释放此传输层持有的连接资源。在异步代码中应等待此协程完成。 此方法不返回值。
