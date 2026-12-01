---
title: APIURL
kind: function
source: https://reference.langchain.com/go/langsmith/APIURL
status: translated
qualifiedName: env.APIURL
descriptionZh: 按优先级从环境变量读取 LangSmith API 基础地址。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/lib/langsmithtracing/internal/env/env.go#L17
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

从 `LANGSMITH_ENDPOINT` 或 `LANGCHAIN_ENDPOINT` 中获取 LangSmith API 的基础地址。

## 签名

```go
func APIURL() string
```

## 返回值

返回字符串。优先使用非空的 `LANGSMITH_ENDPOINT`，其次使用非空的 `LANGCHAIN_ENDPOINT`。这两个变量均未设置或均为空时，返回 `https://api.smith.langchain.com`。

此条目由官方参考站收录在 `langsmith` 的索引中。固定版本的声明位于跟踪 SDK 的内部 `env` 包，不能通过根包调用 `langsmith.APIURL()`。
