---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/uuid/uuid7"
title: "uuid7"
qualifiedName: "langchain_core.utils.uuid.uuid7"
descriptionZh: "根据 Unix 纳秒时间戳和随机位生成 UUIDv7。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/uuid.py#L26"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据 Unix 纳秒时间戳和随机位生成 UUIDv7。

同一毫秒内生成的 UUIDv7 具有单调性。实现交给 `uuid_utils`；显式时间戳会拆成整秒和剩余纳秒之后再传入。

## 签名 {#signature}

~~~python
uuid7(nanoseconds: int | None = None) -> UUID
~~~

## 参数 {#parameters}

- <span id="nanoseconds"></span>`nanoseconds`（`int | None`）：自 Unix 纪元起经过的纳秒数。默认值为 `None`，此时使用当前时间。

## 返回值 {#returns}

`UUID`：生成的 UUIDv7 对象。

## 相关文档 {#related-docs}

- [Agent Server 的 A2A 端点](https://docs.langchain.com/langsmith/server-a2a)
- [用按需加载的技能构建 SQL 助手](https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant)
- [构建 LangChain 语音智能体](https://docs.langchain.com/oss/python/langchain/voice-agent)
- [通过交接构建客户支持流程](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [配置线程](https://docs.langchain.com/langsmith/threads)
