---
title: "Delete"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/Client/Delete"
status: "translated"
qualifiedName: "langsmith.Client.Delete"
descriptionZh: "使用客户端配置发送 HTTP DELETE 请求。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L264"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *Client) Delete(ctx context.Context, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

## 说明

使用客户端配置发送 HTTP DELETE 请求。

用指定 URL 和参数发出 `DELETE` 请求，可将响应解码到 `res`。参数序列化、响应解码及选项优先级与 [`Execute`](https://reference.langchain.com/go/langsmith/Client/Execute) 相同。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，用于控制取消和截止时间。

### `path` {#path}

`string`：请求 URL 或相对于客户端基础 URL 的路径。

### `params` {#params}

`interface{}`：要发送的请求参数。按照参数类型编码请求体或 URL 查询参数。

### `res` {#res}

`interface{}`：响应解码目标。传入 `nil` 时不读取响应体。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用到本次请求的选项。

## 返回值

返回请求或解码错误；无错误时返回 `nil`。
