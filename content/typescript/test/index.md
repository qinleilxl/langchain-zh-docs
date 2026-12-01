---
title: "Test"
titleZh: "测试"
source: https://docs.langchain.com/oss/javascript/langchain/test/index
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 测试

> 测试 LangChain 智能体的三种方式：单元测试、集成测试和执行轨迹评估。

智能体应用让大语言模型（LLM）自行决定解决问题的下一步。这种灵活性很有用，但模型内部不透明，很难预料对某个环节的小改动会怎样影响整个智能体。要让智能体能用于生产，必须充分测试。

常见的测试方式有三种：

* **单元测试（Unit tests）**：用内存中的替代组件，隔离测试智能体中小而确定的部分，快速、稳定地断言其行为是否符合预期。
* **集成测试（Integration tests）**：用真实网络请求测试智能体，确认各组件能协同工作、凭据和数据模式能正确对接，且响应延迟可以接受。
* **评估（Evals）**：使用评估器检查智能体的执行轨迹，可以采用确定性规则匹配，也可以由 LLM 充当评判者（LLM-as-a-judge）。

智能体应用通常更依赖集成测试，因为它们会串联多个组件，而且必须应对 LLM 输出不确定导致的偶发失败。

> [!TIP]
>
> 用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-test-index) 批量运行评估、跟踪结果变化和比较实验。参见[评估 LLM 应用](https://docs.langchain.com/langsmith/evaluate-llm-application.md)。

<CardGroup cols={1}>
<Card title="单元测试" icon="flask" arrow href="https://docs.langchain.com/oss/javascript/langchain/test/unit-testing.md">
模拟聊天模型并使用内存持久化，在不发起 API 请求的情况下测试智能体逻辑。
</Card>

<Card title="集成测试" icon="plug" arrow href="https://docs.langchain.com/oss/javascript/langchain/test/integration-testing.md">
使用真实的 LLM API 测试智能体。了解如何组织测试、管理密钥、处理偶发失败和控制成本。
</Card>

<Card title="评估" icon="scale" arrow href="https://docs.langchain.com/oss/javascript/langchain/test/evals.md">
用确定性匹配或 LLM-as-a-judge 评估智能体的执行轨迹。
</Card>
</CardGroup>

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/index.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
