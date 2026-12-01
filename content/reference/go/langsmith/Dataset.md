---
title: "Dataset"
kind: "struct"
source: "https://reference.langchain.com/go/langsmith/Dataset"
status: "translated"
qualifiedName: "langsmith.Dataset"
descriptionZh: "表示 LangSmith API 返回的数据集。"
version: "0.32.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/dataset.go#L313"
licenseSource: "https://github.com/langchain-ai/langsmith-go/blob/908c972f4587224aee9f8012e362a59aebbd7d57/LICENSE"
---

Go 包：`github.com/langchain-ai/langsmith-go`。

## 签名

```go
type Dataset struct
```

## 说明

表示 LangSmith API 返回的数据集。

该结构体包含数据集的标识、名称、时间戳和样例统计，也可包含基准实验、元数据、样例输入与输出的 JSON Schema 以及转换配置。

## 字段

### `ID` {#member-ID-0}

`string`：数据集的 UUID。

### `ModifiedAt` {#member-ModifiedAt-1}

`time.Time`：数据集最近一次修改的时间。

### `Name` {#member-Name-2}

`string`：数据集名称。

### `SessionCount` {#member-SessionCount-3}

`int64`：与数据集关联的实验会话数。

### `TenantID` {#member-TenantID-4}

`string`：数据集所属租户的 UUID。

### `BaselineExperimentID` {#member-BaselineExperimentID-5}

`string`：在此数据集上比较实验时用作基准的实验 UUID。

### `CreatedAt` {#member-CreatedAt-6}

`time.Time`：数据集的创建时间。

### `DataType` {#member-DataType-7}

`DataType`：数据集类型：`kv`（键值对）、`llm`（大语言模型）或 `chat`（聊天）。

### `Description` {#member-Description-8}

`string`：数据集的说明。

### `ExampleCount` {#member-ExampleCount-9}

`int64`：数据集中的样例数。使用 `DatasetListV2Params.Exclude` 排除此字段时，API 返回 `null`。

### `ExternallyManaged` {#member-ExternallyManaged-10}

`bool`：指示数据集是否由外部系统管理。

### `InputsSchemaDefinition` {#member-InputsSchemaDefinition-11}

`map[string]interface{}`：样例输入所需遵循的 JSON Schema。

### `LastSessionStartTime` {#member-LastSessionStartTime-12}

`time.Time`：最近一次在此数据集上运行的实验的开始时间。

### `Metadata` {#member-Metadata-13}

`map[string]interface{}`：数据集的自定义元数据，以 JSON 对象表示。

### `OutputsSchemaDefinition` {#member-OutputsSchemaDefinition-14}

`map[string]interface{}`：样例输出所需遵循的 JSON Schema。

### `Transformations` {#member-Transformations-15}

[`[]DatasetTransformation`](https://reference.langchain.com/go/langsmith/DatasetTransformation)：数据集的样例转换规则，按目标路径和转换类型配置。

### `JSON` {#member-JSON-16}

`datasetJSON`：SDK 保留的 JSON 解码元数据；可通过 `RawJSON()` 读取原始 JSON。

## 方法

### [`UnmarshalJSON`](https://reference.langchain.com/go/langsmith/Dataset/UnmarshalJSON) {#member-UnmarshalJSON-0}

```go
func (r *Dataset) UnmarshalJSON(data []byte) (err error)
```

将 JSON 字节解码为 `Dataset`。
