---
title: Error
kind: method
source: https://reference.langchain.com/go/langsmith/APIError/Error
status: translated
qualifiedName: multipart.APIError.Error
descriptionZh: 将跟踪导出器的 HTTP 状态码和正文预览格式化为错误消息。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/lib/langsmithtracing/internal/multipart/exporter.go#L36
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

[`APIError`](https://reference.langchain.com/go/langsmith/APIError) 的 `Error` 方法返回由 HTTP 状态码和响应正文预览组成的错误消息。指针接收者 `*APIError` 通过此方法满足 Go 的 `error` 接口。

## 签名

```go
func (e *APIError) Error() string
```

## 返回值

返回字符串。固定版本使用的格式为 `langsmith API error (status %d): %s`，依次代入 `StatusCode` 和 `Body`。
