# Catalog 搜索如何工作

> `hyperframes catalog --query` 做什么、背后的本机语义模型、下载内容，以及索引如何构建。

`hyperframes catalog --query "<what you want>"` 按用途查找 catalog 中的 block 与 component，而不只按名称。它在本机以两种方式之一运行，且都不会把查询发到别处。

| 搜索                                         | 何时运行                      | 需要                       |
| -------------------------------------------- | ----------------------------- | -------------------------- |
| **词匹配（Word match）**                     | 默认；以及本机尚无下方模型时  | 无                         |
| **本机语义搜索（On-device meaning search）** | 你同意一次性下载约 33 MB 之后 | 模型、小索引与 ONNX 运行时 |

带 `--query --json` 时，输出会标明实际运行的一档：`"tier": "words"` 或 `"tier": "on-device"`。

## 词匹配

按名称、标题、描述与标签中与查询共享的词打分，去掉常见词与一两字母的词。匹配名称或标题的词比描述中的更重要；少见词比多数条目都用的词更重要；复数匹配单数（「pulses」能找到「pulse」）；复合词双向匹配（「countdown」与「count down」）。无需模型与网络，但只能找到使用了你那些词的条目。

## 本机语义搜索

把查询与每个 catalog 条目变成数值向量，返回与查询向量同向的条目，因此「make the pace feel suddenly faster」能找到描述里从未用这些词的动作。展示最接近的 25 条（最优在前）；`--json` 另加 `top_score`（首条相似度）。

### 开启

下载不会在未同意时开始：

- 在终端里，第一次词匹配搜索会在展示词匹配结果后询问一次是否下载模型。回答会被记住。选 yes 会立刻拉取 catalog 向量，并在下次搜索时拉取模型。
- `--on-device` 在本次运行准备好语义搜索；若尚未询问过，会在终端先提示。
- Agent、CI 与 `--json` 运行不会被提示。它们会被告知去问负责人；`--on-device --yes` 即表示同意，并会记录。
- 选 no 之后，单独的 `--on-device` 会跳过并提示。只有交互式终端中的 `--on-device --yes`（stdin 与 stdout 都是终端、无 `--json`、非 CI）会改答案；其他场合 no 仍然生效。

模型已在本机后，每次 `catalog --query` 都用语义搜索。若无法运行，CLI 会说明原因并回退到词匹配。

### 模型

|          |                                                                       |
| -------- | --------------------------------------------------------------------- |
| 模型     | `bge-small-en-v1.5`，来自 `Xenova/bge-small-en-v1.5` 的量化 ONNX 构建 |
| 固定到   | revision `ea104dacec62c0de699686887e3f920caeb4f3e3`，从不跟 `main`    |
| 向量维度 | 每项 384 个数                                                         |
| 下载     | 32 MB 模型 + 0.7 MB tokenizer，合计约 33 MB                           |

选用它是因为在 MTEB 基准上的平均分接近 OpenAI 的 `text-embedding-3-small`（62.17 对 62.3），向量却只有约四分之一（384 而非 1,536），且小到可按需下载。固定到某一 revision，是因为 catalog 向量由那组权重生成：模型若在底下变了，仍会返回结果，但会是错的。

量化构建也用于生成 catalog 向量，因此查询与 catalog 始终来自同一文件。

### 下载什么、放在哪里

| 内容                                        | 来源                                  | 存于                                                     |
| ------------------------------------------- | ------------------------------------- | -------------------------------------------------------- |
| `model_quantized.onnx`（34,014,426 字节）   | huggingface.co，固定 revision         | `~/.hyperframes/models/bge-small-en-v1.5.onnx`           |
| `tokenizer.json`（711,396 字节）            | huggingface.co，固定 revision         | `~/.hyperframes/models/bge-small-en-v1.5.tokenizer.json` |
| `onnxruntime-node` 1.21.1                   | npm，首次使用                         | `~/.cache/hyperframes/optional`                          |
| `local-vectors.json` 与 `local-vectors.bin` | catalog registry，`catalog-artifact/` | `~/.hyperframes/catalog`                                 |

两个模型文件都会对照固定 SHA-256 校验。不匹配的文件会被删除并回退到词匹配，因此不完整或被篡改的下载绝不会被使用。运行时在模型之前安装，无法运行的机器不会先花掉那 33 MB。

Catalog 向量带有 `revision`。registry 发布新版时，CLI 会在下次语义搜索前拉取新对，新发布条目无需更新 CLI 即可被找到。开发时可用 `HYPERFRAMES_CATALOG_ARTIFACT_DIR` 替代 `~/.hyperframes/catalog` 作为向量存放目录。

### 比较什么

- **每个 catalog 条目**用其标题、描述与标签表示（每行一项）。名称故意不纳入。
- **你的查询**加上 bge 对短搜索期望的前缀：`Represent this sentence for searching relevant passages: `。
- 每个向量是模型首 token 输出缩放到长度 1；条目按与查询的余弦相似度排序。

## 隐私

语义搜索完全在本机运行：查询在本地变成向量，再与磁盘上的向量比较。仅有的网络流量是上述一次性下载与 catalog 向量刷新，都不携带你的查询。

搜索找不到有用结果时，CLI 会打印可运行的 `hyperframes feedback --search-miss` 命令以报告缺口。该命令发送你用 `--wanted` 描述的动作与 tier，从不发送查询，且仅在你运行时发送。

## 索引如何构建

向量随 registry 发布，每个可安装的 block 与 component 一行，由以下构建：

```bash
bun scripts/catalog/build-local-vectors.ts
```

它从仓库读取 `registry/blocks/*` 与 `registry/components/*`，按名排序，并用固定模型每批 16 条做 embedding。批量大小很重要：批内文本会 pad 到同长，会改变量化结果，因此单独 embed 同一文本会略有不同。按 16 一批重建可精确复现已发布行——这是核对索引是否来自本 registry 与本模型的方法。

`revision` 是对模型、其 revision、向量维度、批量大小以及每项名称与文本的 SHA-256，写入 `local-vectors.json` 与 registry 的 `registry.json`，CLI 据此知道本地副本是否过期。

### 重建

添加 catalog 条目的贡献者很少需要手动做。`bun run generate:catalog` 会连同其余生成物重建索引，必要时先下载固定模型；catalog 发布 PR 在源变更合并后也会做同样的事。没有模型时构建脚本会停并说明，而不是中途失败；若任何可搜索条目缺失于索引，「Catalog: search index covers the registry」CI 检查会失败。文件格式见 [`registry/catalog-artifact/README.md`](https://github.com/heygen-com/hyperframes/blob/main/registry/catalog-artifact/README.md)。

## 相关主题

- [CLI](../packages/cli.md)
- [Changelog](../changelog.md)
- [Motion Blur](https://hyperframes.heygen.com/catalog/components/motion-blur)

---

**原文：** [How catalog search works](https://hyperframes.heygen.com/developers/catalog-search)  
**源文件：** `_raw/developers__catalog-search.md`
