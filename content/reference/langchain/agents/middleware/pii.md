---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii"
title: "pii"
qualifiedName: "langchain.agents.middleware.pii"
descriptionZh: "为智能体检测和处理个人身份信息（PII）的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为智能体检测和处理个人身份信息（PII）的中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)："表示结构化响应类型的类型变量；未指定时默认为 `Any`。"

## 函数 {#functions}

- <span id="member-apply_strategy-0"></span>[`apply_strategy()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/apply_strategy)
- <span id="member-detect_credit_card-1"></span>[`detect_credit_card()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_credit_card)
- <span id="member-detect_email-2"></span>[`detect_email()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_email)
- <span id="member-detect_ip-3"></span>[`detect_ip()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_ip)
- <span id="member-detect_mac_address-4"></span>[`detect_mac_address()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_mac_address)
- <span id="member-detect_url-5"></span>[`detect_url()`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/detect_url)
- <span id="member-hook_config-6"></span>[`hook_config()`](https://reference.langchain.com/python/langchain/agents/middleware/types/hook_config)："用于配置中间件方法中钩子行为的装饰器。"

## 类 {#classes}

- <span id="member-PIIDetectionError-0"></span>[`PIIDetectionError`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError)
- <span id="member-PIIMatch-1"></span>[`PIIMatch`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch)
- <span id="member-RedactionRule-2"></span>[`RedactionRule`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule)
- <span id="member-ResolvedRedactionRule-3"></span>[`ResolvedRedactionRule`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule)
- <span id="member-AgentMiddleware-4"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-5"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-PIIMiddleware-6"></span>[`PIIMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware)：检测并处理对话中的个人身份信息（PII）。
