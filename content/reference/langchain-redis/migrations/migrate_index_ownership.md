---
source: https://reference.langchain.com/python/langchain-redis/migrations/migrate_index_ownership
title: migrate_index_ownership
kind: function
descriptionZh: 升级旧版 Redis 索引，并补写经过哈希处理的所有权标记。
qualifiedName: langchain_redis.migrations.migrate_index_ownership
version: 0.3.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain-redis/blob/1c04fde5ec9b8e17f98f16bb64f205656fdcfafe/libs/redis/langchain_redis/migrations.py#L42
licenseSource: https://github.com/langchain-ai/langchain-redis/blob/1c04fde5ec9b8e17f98f16bb64f205656fdcfafe/libs/redis/LICENSE
status: translated
---

升级旧版 Redis 索引，并补写经过哈希处理的所有权标记。

默认只预览；传入 `dry_run=False` 才会执行迁移。索引必须有专用的文档命名空间，其中所有已索引的文档都必须归该索引所有。缺失、值为 `null` 或仍使用原始索引名称的标记会被补写；已哈希的标记保持不变。遇到冲突标记时，函数会在写入任何修改前拒绝迁移。JSON 文档的根节点必须是对象。

请使用配置了 `protocol=2` 的客户端。显式配置 `protocol=3` 的客户端会在执行任何 Redis 操作前被拒绝。

> **警告：仅支持持久索引。** 请勿对使用 `FT.CREATE TEMPORARY` 创建的索引运行本工具。重建时删除此类索引，即使未传入 `DD`，也会一并删除文档。`FT.INFO` 不报告索引是否使用了该选项，因此本工具无法自动识别并拒绝这类索引。

执行前，请停止应用和后台的所有写入进程，并备份索引架构。执行后，请重启这些进程，或重新创建所有 `RedisVectorStore` 实例，避免旧进程继续按缓存的旧版架构写入标记。缺失字段用 `FT.ALTER` 添加；旧式 `TEXT` 字段或不兼容的 `TAG` 字段则需要重建索引定义，重新索引期间查询不可用。对于支持的持久索引，文档键、嵌入向量和生存时间（TTL）都会保留。请在 `aliases` 中列出所有需要的别名，以便在重建或运行中断后恢复。重建时必须显式传入这一参数；没有别名时，传入空的可迭代对象。

使用自定义 `FT.CREATE` 选项或非标准所有权字段路径的索引需要手动迁移。存储类型相同且键前缀重叠的索引无法自动迁移，应改用互不重叠的前缀重新创建。无论是预览还是实际迁移，凭据都必须允许对所有索引执行 `FT._LIST` 和 `FT.INFO`，包括目标键前缀之外的索引，以便检查所有索引定义是否存在重叠。

每次迁移（包括预览和重跑）都必须且只能传入下列一项：部署时使用的完整 `source_schema`，或当初生成架构所用的 `source_config`。传入的来源是迁移的依据，只有其中的所有权字段会被修改。修改前，函数会与线上索引核对索引名称、存储类型、前缀、字段、显式指定的停用词，以及 Redis 报告的主要向量设置（包括向量字段的 `INDEXMISSING` 标志）。所有向量调优参数直接采用所提供来源中的值，不做比较，即使 `FT.INFO` 报告了其中部分参数。来源还必须保留 `FT.INFO` 不报告的语音匹配设置。启用了 `INDEXALL` 的索引必须手动重建。如果需要重建的索引中有使用 `INDEXMISSING` 的向量字段，也必须手动重建，因为目前的 RedisVL 序列化器无法编码该标志。

此操作不具备事务性，也不会自动回滚。运行中断后，可重新执行标记补写。`completed` 只表示标记写入是否完成，不表示 Redis 已经完成此后的重新索引。补写只更新架构变更前已检查过的键，不会修改新索引的文档。预览重建操作时，函数会创建并删除一个不使用 `TEMPORARY` 的空探测索引，用来验证 Redis 能否接受所提供的架构；此时不会替换线上索引。

## 签名 {#signature}

```python
migrate_index_ownership(
    index_name: str,
    *,
    redis_client: Redis,
    source_schema: Optional[IndexSchema] = None,
    source_config: Optional[RedisConfig] = None,
    dry_run: bool = True,
    aliases: Optional[Iterable[str]] = None,
    batch_size: int = 500,
) -> IndexOwnershipMigrationResult
```

## 返回值 {#returns}

[`IndexOwnershipMigrationResult`](https://reference.langchain.com/python/langchain-redis/migrations/IndexOwnershipMigrationResult)：预览或执行时的索引架构操作及所有权标记计数。
