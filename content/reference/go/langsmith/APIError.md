---
title: APIError
kind: struct
source: https://reference.langchain.com/go/langsmith/APIError
status: translated
qualifiedName: multipart.APIError
descriptionZh: 跟踪数据导出器收到非 2xx HTTP 响应时返回的错误。
version: 0.32.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/lib/langsmithtracing/internal/multipart/exporter.go#L30
licenseSource: https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE
---

当 LangSmith API 返回非 2xx HTTP 状态码时，跟踪数据导出器会返回 `APIError`。

## 签名

```go
type APIError struct
```

该类型来自跟踪导出器的内部 `multipart` 包，不是 SDK 根包为 REST 请求公开的 `langsmith.Error` 类型。

## 字段

### `StatusCode` {#member-StatusCode-0}

[`int`](https://pkg.go.dev/builtin#int)：API 响应的 HTTP 状态码。

### `Body` {#member-Body-1}

[`string`](https://pkg.go.dev/builtin#string)：响应正文的预览。固定版本只读取前 4 KiB。

### `RetryAfter` {#member-RetryAfter-2}

`time.`[`Duration`](https://pkg.go.dev/time#Duration)：重试前等待的时间。优先使用 `Retry-After` 响应头中的正整数秒数。如果未能解析到有效秒数，HTTP 429 响应使用默认等待时间，其他响应返回零。

## 方法

### [`Error`](https://reference.langchain.com/go/langsmith/APIError/Error) {#member-Error-0}

`func (e *APIError) Error() string` 返回包含 HTTP 状态码和正文预览的错误消息。
