---
title: "URLQuery"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/EvaluatorListV2Params/URLQuery"
status: "translated"
qualifiedName: "langsmith.EvaluatorListV2Params.URLQuery"
descriptionZh: "将运行规则查询参数序列化为 `url.Values`。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/evaluator.go#L1124"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r EvaluatorListV2Params) URLQuery() (v url.Values)
```

## 说明

将运行规则查询参数序列化为 `url.Values`。

数组以同名键重复编码，嵌套字段采用方括号形式。返回值可用作请求 URL 的查询参数。
