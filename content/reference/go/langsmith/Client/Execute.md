---
title: "Execute"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/Client/Execute"
status: "translated"
qualifiedName: "langsmith.Client.Execute"
descriptionZh: "用现有客户端配置发送自定义 HTTP 请求。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/client.go#L230"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *Client) Execute(ctx context.Context, method string, path string, params interface{}, res interface{}, opts ...option.RequestOption) error
```

## 说明

用现有客户端配置发送自定义 HTTP 请求。

传入上下文、HTTP 方法、URL、请求参数、响应目标和请求选项。这样可以对 SDK 没有封装成方法的端点发起请求，同时复用客户端的基础 URL、身份验证、重试和其他设置。

若 `params` 是字节切片或 `io.Reader`，会直接用作请求体。默认使用 `encoding/json` 序列化；若参数类型实现了 `MarshalJSON`，则使用其自定义序列化方法。实现了 `URLQuery` 时，其返回的 `url.Values` 用于构造 URL 查询字符串。

若参数结构体使用 `param.Field`，须根据编码格式实现 `MarshalJSON`、`URLQuery` 或 `MarshalForm`。未指定如何序列化时，行为未定义。SDK 中的各类 `…Params` 对象都可以直接作为请求参数，但其中的路径参数不会自动代入 URL。

响应的处理方式取决于 `res` 的类型：

- 若传入用于接收 `*http.Response` 的指针，SDK 会填入原始响应。
- 若传入字节切片的指针，会读入响应体的原始字节。上游注释虽然说的是请求体，实际实现读取的是响应体。
- 其他指针类型由 SDK 默认的 JSON 解码器处理；如果该类型实现了 `UnmarshalJSON`，就调用它。
- 传入 `nil` 时不读取响应体。

如果需要单独获取原始响应或改变响应体的解码目标，可以使用 `option.WithResponseInto` 或 `option.WithResponseBodyInto`。

## 参数 {#parameters}

### `ctx` {#ctx}

`context.Context`：请求上下文，用于控制取消和截止时间。

### `method` {#method}

`string`：要使用的 HTTP 方法。

### `path` {#path}

`string`：请求 URL 或相对于客户端基础 URL 的路径。

### `params` {#params}

`interface{}`：要发送的请求参数。按照参数类型编码请求体或 URL 查询参数。

### `res` {#res}

`interface{}`：响应解码目标。传入 `nil` 时不读取响应体。

### `opts` {#opts}

[`...option.RequestOption`](https://reference.langchain.com/go/langsmith/RequestOption)：仅应用到本次请求的选项。

## 返回值

返回请求配置、传输、HTTP 响应处理或解码错误；无错误时返回 `nil`。
