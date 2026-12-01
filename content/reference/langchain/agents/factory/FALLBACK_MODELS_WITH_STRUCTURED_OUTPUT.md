---
source: "https://reference.langchain.com/python/langchain/agents/factory/FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT"
title: "FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT"
kind: "constant"
descriptionZh: "用于判断模型是否支持原生结构化输出的一组后备正则表达式。"
qualifiedName: "langchain.agents.factory.FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py#L185"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于判断模型是否支持原生结构化输出的一组后备正则表达式。

## 签名 {#signature}

```python
FALLBACK_MODELS_WITH_STRUCTURED_OUTPUT = ['(^|[/:.])gpt-4\\.1($|[-/:])', '(^|[/:.])gpt-4o($|[-/:])', '(^|[/:.])gpt-5($|[-/:])', '(^|[/:.])gpt-5\\.1($|[-/:])', '(^|[/:.])gpt-5\\.2(-\\d{4}-\\d{2}-\\d{2})?($|[/:])', '(^|[/:.])gpt-5\\.2-(chat|codex)($|[-/:])', '(^|[/:.])gpt-5\\.3($|[-/:])', '(^|[/:.])gpt-5\\.4(-\\d{4}-\\d{2}-\\d{2})?($|[/:])', '(^|[/:.])gpt-5\\.4-(mini|nano)($|[-/:])', '(^|[/:.])gpt-5\\.5($|[-/:])', '(^|[/:.])gpt-6-(astra|luna|sol)($|[-/:])', '(^|[/:.])claude-(fable|mythos)-5(?:-\\d{8})?(?:-v\\d(?::\\d)?)?($|[/:])', '(^|[/:.])claude-haiku-4-5(?:-\\d{8})?(?:-v\\d(?::\\d)?)?($|[/:])', '(^|[/:.])claude-opus-4-(5|6|7|8)(?:-\\d{8})?(?:-v\\d(?::\\d)?)?($|[/:])', '(^|[/:.])claude-sonnet-4-(5|6)(?:-\\d{8})?(?:-v\\d(?::\\d)?)?($|[/:])', '(^|[/:.])grok-4($|[-.:/])', '(^|[/:.])grok-build($|[-/:])']
```

模型能力配置未能确认原生支持时，代码会用这些正则表达式匹配小写的模型名称。匹配规则为模型名称设置了边界，避免任意子字符串产生误匹配。

这些规则对应 LangChain 1.5.0 的实现，并不列出所有支持结构化输出的模型。
