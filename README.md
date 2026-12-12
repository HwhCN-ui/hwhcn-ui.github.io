# Wenhan Hu Academic Homepage

一个可直接部署到 GitHub Pages 的简洁学术主页项目，包含：

- 中英文切换
- 学术风格首页
- 教育经历 / 实习经历 / 研究方向 / 论文成果
- 头像占位图
- 论文大图展示
- 按论文展示 Google Scholar 引用量及核对日期

## 目录结构

```text
.
├── assets
│   ├── css/style.css
│   ├── images
│   │   ├── avatar-placeholder.svg
│   │   ├── jlu-badge.svg
│   │   ├── jxust-badge.svg
│   │   └── publication_*.png
│   └── js/main.js
├── data/scholar.json
├── index.html
└── scripts/update_scholar.py
```

## 如何使用

1. 把这些文件全部上传到你的 GitHub Pages 仓库根目录。
2. 在仓库 **Settings → Pages** 中选择从 `main` 分支部署。
3. 打开站点地址：
   - `https://hwhcn-ui.github.io/`
4. 如果你想替换头像，把你的头像文件放到：
   - `assets/images/avatar.jpg`
   然后把 `index.html` 里的 `avatar-placeholder.svg` 改成 `avatar.jpg`。

## 更新引用量

在仓库根目录运行 `python3 scripts/update_scholar.py`，或传入从本人公开 Google Scholar 主页保存的 UTF-8 HTML 文件路径。检查 `git diff -- data/scholar.json` 后再发布。正式仓库未配置定时任务。

脚本按个人主页、论文标题和已知条目 ID 核对每篇论文，遇到空值、未收录或匹配不唯一时保留原记录。没有可信数字的论文不显示引用徽标。为避免混用不同数据库的统计口径，不用其他来源覆盖 Scholar 数字。页面从 `data/scholar.json` 加载数据，HTML 中保留首次发布时的引用快照。

## 可继续自定义

- 替换学校 badge 为官方 logo
- 增加邮箱 / CV 下载 / 荣誉奖励 / 项目经历
- 增加更多论文条目
- 把单页改成多页结构

## 推荐下一步

你可以先直接把整个目录覆盖到仓库里，确认页面上线；然后我再帮你做第二版：

- 加头像
- 加 CV 下载
- 加更多论文
- 把“论文页面”拆成独立页面
