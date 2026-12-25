BAWK v0.1.0 · Noshi Litecoin edition
原始入口 https://index.noshi.cc/content/ae759cf5cabf3471423ee00a518c826db536c80d568f8cb430b0f98ca2ecc9b2i0

启动
Windows 需要 Python 3.9 或更高版本，不依赖 pip 或 Node.js。双击 Start.cmd 后保留服务窗口。
首页 http://127.0.0.1:4380/
完整目录 http://127.0.0.1:4380/directory.html
完整档案 http://127.0.0.1:4380/archive
Flock 浏览器 http://127.0.0.1:4380/flock
如果端口被占用，可在本目录运行 python -B server.py --port 4389 --open
macOS、Linux 可执行 python3 -B server.py --open
Ctrl+C 停止服务。请不要直接双击 site/index.html，铭文使用绝对 URL 且需要本地 HTTP 服务。
服务器仅监听本机回环地址。取用页面、图像、字体和模型不需要外网。

使用
点击 Load model，等待校验完毕及状态变成 Ready 后输入问题。原应用在浏览器中运行 CPU 推理。
Verify files 仅校验，不启动聊天。会话刷新后清空，需保留时请先使用保存功能。
加载时需要可用内存。推荐使用更新的桌面版 Chrome 或 Edge，关闭不需要的标签页。
Archive 内置五个栏目。Full archive 可阅读独立档案。Source files 包含源码包和试验附件。
Flock 用来查看不同形象。目录页还提供全部 1,000 个单独的模型片段页。
外部引用链接仍归原站点所有，本地未镜像第三方站点。

文件
site/index.html 为原始入口的逐字节副本。site/content 保留原有 1,127 个资源及铭文 ID。
site/r/undelegated-content 存有 1,000 个 HAT2 片段。32 个 PAR1 恢复片在 site/content 下。
模型为 p-e-w Qwen3-0.6B-heretic Q4_K_M，解压拼接后为 396,704,640 字节。
SHA-256 d0fa030c5a40e70304429e14e5bf8f7a5980f26663afd87bae451fa5afa0a5c4
verify.py 可独立离线检查整包文件、片段和恢复数据、完整模型、WASM 运行时和档案附件。
Windows 双击 Verify.cmd，也可运行 python3 -B verify.py。校验时无需将模型再次写入磁盘。
routes.json 是入口与 35 个档案子页的映射。content-types.json 记录响应类型。
原站已有的归属及许可信息见 NOTICES.txt、Licenses 和档案中的源文件说明。
此包是已公开的 BAWK 浏览器应用及其递归依赖，不包含 Noshi 索引站的服务端系统。

备份
原电脑的桌面 github 文件夹通过文件系统链接使用 D 盘保存的大文件。请保留 D 盘的 BAWK-Storage。
如需发送或迁移，使用完整 BAWK.zip。ZIP 内所有内容均为独立实体文件，完整解压后就可启动。
