---
title: "UnmarshalJSON"
kind: "method"
source: "https://reference.langchain.com/go/langsmith/OnlineEvaluator/UnmarshalJSON"
status: "translated"
qualifiedName: "langsmith.OnlineEvaluator.UnmarshalJSON"
descriptionZh: "将 JSON 数据解码到在线评估器结构体。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/onlineevaluator.go#L485"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
func (r *OnlineEvaluator) UnmarshalJSON(data []byte) (err error)
```

## 说明

将 JSON 数据解码到在线评估器结构体。

调用 SDK 的响应解码器，将 `data` 解析到当前 `OnlineEvaluator` 实例，并为响应字段保留 JSON 元数据。

## 参数 {#parameters}

### `data` {#data}

`[]byte`：待解码的 JSON 字节。

## 返回值

返回解码错误；成功时返回 `nil`。
