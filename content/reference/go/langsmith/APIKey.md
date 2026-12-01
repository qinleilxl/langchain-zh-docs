---
title: APIKey
kind: function
source: https://reference.langchain.com/go/langsmith/APIKey
status: translated
qualifiedName: env.APIKey
descriptionZh: 按优先级从环境变量读取 LangSmith API 密钥。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/lib/langsmithtracing/internal/env/env.go#L28
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

从 `LANGSMITH_API_KEY` 或 `LANGCHAIN_API_KEY` 中获取 API 密钥。

## 签名

```go
func APIKey() string
```

## 返回值

返回字符串。若 `LANGSMITH_API_KEY` 非空，则使用其值；否则返回 `LANGCHAIN_API_KEY` 的值，未设置时返回空字符串。

此条目由官方参考站收录在 `langsmith` 的索引中。固定版本的声明位于跟踪 SDK 的内部 `env` 包，不能通过根包调用 `langsmith.APIKey()`。
