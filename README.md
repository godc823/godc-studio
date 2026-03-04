# AI 电商图设计 - 个人作品集网站

极简黑白设计师风格的 AI 电商图服务展示网站。

## 功能特点

- ✨ 极简黑白设计，高级感十足
- 📱 响应式设计，手机/平板/电脑完美适配
- 🎨 作品集瀑布流展示，悬停动效
- 💰 价格透明展示
- 📞 联系方式清晰可见
- ⚡ 基于 Next.js 15 + Tailwind CSS，性能优秀

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开 http://localhost:3000 查看效果。

## 自定义内容

### 1. 修改联系方式

编辑 `app/page.tsx`，找到 Contact 部分，替换：
- `your_wechat_id` → 你的微信号
- `@your_telegram` → 你的 Telegram
- `your@email.com` → 你的邮箱

### 2. 添加真实作品图片

在 `public/portfolio/` 目录下放入作品图片（命名为 1.jpg, 2.jpg...），然后修改 `app/page.tsx` 中的作品集部分。

### 3. 修改价格

编辑 `app/page.tsx`，找到 Pricing 部分，修改价格和描述。

## 部署到 Vercel（免费）

1. 注册 [Vercel](https://vercel.com)
2. 连接你的 GitHub 账号
3. 把这个项目推送到 GitHub
4. 在 Vercel 导入项目
5. 点击 Deploy，等待 1-2 分钟
6. 获得免费域名：`your-project.vercel.app`

## 绑定自定义域名

在 Vercel 项目设置中：
1. Settings → Domains
2. 添加你的域名（如 `ai-design.com`）
3. 按提示在域名服务商添加 DNS 记录
4. 等待生效（通常 5-10 分钟）

## 技术栈

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Vercel 部署

## License

MIT
