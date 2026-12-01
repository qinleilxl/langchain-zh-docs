---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils/env"
title: "env"
qualifiedName: "langchain_core.utils.env"
descriptionZh: "环境变量相关的辅助函数，可读取配置值和设置默认值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/env.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

环境变量相关的辅助函数，可读取配置值和设置默认值。

## 函数 {#functions}

- <span id="member-env_var_is_set-0"></span>[`env_var_is_set`](https://reference.langchain.com/python/langchain-core/utils/env/env_var_is_set)：检查环境变量是否存在，并排除指定的空值和假值字符串。
- <span id="member-get_from_dict_or_env-1"></span>[`get_from_dict_or_env`](https://reference.langchain.com/python/langchain-core/utils/env/get_from_dict_or_env)：优先从字典读取值，再从环境变量读值。
- <span id="member-get_from_env-2"></span>[`get_from_env`](https://reference.langchain.com/python/langchain-core/utils/env/get_from_env)：读取指定的环境变量，缺失时使用默认值或报错。
