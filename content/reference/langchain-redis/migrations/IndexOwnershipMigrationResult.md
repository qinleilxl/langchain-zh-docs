---
source: https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult
title: IndexOwnershipMigrationResult
kind: class
descriptionZh: 记录索引迁移预览或执行时的架构操作及所有权标记计数。
qualifiedName: langchain_redis.migrations.IndexOwnershipMigrationResult
version: 0.3.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain-redis/blob/1c04fde5ec9b8e17f98f16bb64f205656fdcfafe/libs/redis/langchain_redis/migrations.py#L31
licenseSource: https://github.com/langchain-ai/langchain-redis/blob/1c04fde5ec9b8e17f98f16bb64f205656fdcfafe/libs/redis/LICENSE
status: translated
---

记录索引迁移预览或执行时的架构操作及所有权标记计数。

## 签名 {#signature}

```python
IndexOwnershipMigrationResult(
    self,
    schema_action: Literal['none', 'alter', 'rebuild'],
    dry_run: bool,
    would_update: int,
    updated: int,
    completed: bool,
)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    schema_action: Literal['none', 'alter', 'rebuild'],
    dry_run: bool,
    would_update: int,
    updated: int,
    completed: bool,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `schema_action` | `Literal['none', 'alter', 'rebuild']` |
| `dry_run` | `bool` |
| `would_update` | `int` |
| `updated` | `int` |
| `completed` | `bool` |

## 字段与属性 {#properties}

- <span id="member-schema_action-0"></span>[`schema_action`](https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult/schema_action)（`Literal['none', 'alter', 'rebuild']`）：索引架构的处理方式：无需修改、就地修改或重建。
- <span id="member-dry_run-1"></span>[`dry_run`](https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult/dry_run)（`bool`）：是否仅预览。
- <span id="member-would_update-2"></span>[`would_update`](https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult/would_update)（`int`）：计划补写所有权标记的文档数。
- <span id="member-updated-3"></span>[`updated`](https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult/updated)（`int`）：已补写所有权标记的文档数。
- <span id="member-completed-4"></span>[`completed`](https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult/completed)（`bool`）：标记写入是否完成。该字段不表示 Redis 是否已完成重新索引。
