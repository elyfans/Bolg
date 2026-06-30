/** 联系方式配置，后续可直接修改 */
const contactLinks = [
  { label: '邮箱', href: 'mailto:hello@example.com', value: 'hello@example.com' },
  { label: 'GitHub', href: 'https://github.com', value: 'github.com/username' },
]

/**
 * 联系方式区块
 * 展示邮箱、GitHub 等社交链接
 */
function Contact() {
  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-3xl font-bold">
          联系 <span className="text-gradient">方式</span>
        </h2>
        <p className="mb-8 text-muted">
          欢迎通过以下方式与我取得联系。
        </p>
        <ul className="space-y-4">
          {contactLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-gradient"
              >
                <span className="font-medium">{link.label}:</span>
                <span className="text-muted">{link.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Contact
