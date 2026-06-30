/**
 * 页脚组件
 */
function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto max-w-5xl text-center text-sm text-muted">
        © {year} Portfolio. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
