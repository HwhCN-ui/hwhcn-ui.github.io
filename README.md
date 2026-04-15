# Wenhan Hu Academic Homepage

一个可直接部署到 GitHub Pages 的简洁学术主页项目，包含：

- 中英文切换
- 学术风格首页
- 教育经历 / 实习经历 / 研究方向 / 论文成果
- 头像占位图
- 论文大图展示
- GitHub Actions 自动刷新论文引用数据

## 目录结构

```text
.
├── .github/workflows/update-scholar.yml
├── assets
│   ├── css/style.css
│   ├── images
│   │   ├── avatar-placeholder.svg
│   │   ├── jlu-badge.svg
│   │   ├── jxust-badge.svg
│   │   └── publication_ai_flow.png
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

## 自动更新引用量

项目已经包含 GitHub Actions 工作流：

- 每天自动执行一次
- 运行 `scripts/update_scholar.py`
- 刷新 `data/scholar.json`
- 自动提交到仓库

默认更新的是论文：

- **AI Flow: Perspectives, Scenarios, and Approaches**
- DOI: `10.1007/s44336-025-00031-y`

> 说明：由于 Google Scholar 前端爬取稳定性较差，这里优先采用 OpenAlex / Semantic Scholar 公开接口更新引用量。前端页面读取 `data/scholar.json` 并展示最新结果。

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
