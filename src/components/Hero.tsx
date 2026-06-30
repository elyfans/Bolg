import { profile } from '../data/profile'

/** Hero 组件可配置属性，便于复用与测试 */
export interface HeroProps {
  name?: string
  title?: string
  intro?: string
  avatarUrl?: string
  avatarAlt?: string
}

/**
 * 首页 Hero 区块
 * 包含大标题、简介与头像，深色主题 + 渐变色强调
 */
function Hero({
  name = profile.name,
  title = profile.title,
  intro = profile.intro,
  avatarUrl = profile.avatarUrl,
  avatarAlt = profile.avatarAlt,
}: HeroProps) {
  const initials = name.slice(0, 1)

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* 背景渐变光晕 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.18),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 bg-[radial-gradient(circle,rgba(168,85,247,0.12),transparent_70%)]"
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 text-center md:flex-row md:gap-16 md:text-left">
        {/* 头像：渐变描边 + 懒加载 */}
        <div className="group relative shrink-0">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-accent-from to-accent-to opacity-75 blur-sm transition-opacity group-hover:opacity-100" />
          <div className="relative rounded-full bg-gradient-to-br from-accent-from to-accent-to p-[3px]">
            <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-background md:h-44 md:w-44">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={avatarAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="bg-gradient-to-br from-accent-from to-accent-to bg-clip-text text-5xl font-bold text-transparent md:text-6xl">
                  {initials}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 文字内容 */}
        <div className="max-w-xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-widest text-muted">
            你好，我是
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl md:leading-tight">
            <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
              {name}
            </span>
          </h1>

          <p className="text-xl font-medium text-foreground/90 md:text-2xl">
            {title}
          </p>

          <p className="text-base leading-relaxed text-muted md:text-lg">
            {intro}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-accent-from to-accent-to px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              查看项目
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/30 hover:bg-white/5"
            >
              联系我
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
