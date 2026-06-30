import { projects } from '../data/projects'

/**
 * 项目展示区块
 * 以卡片形式展示项目列表
 */
function Projects() {
  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-3xl font-bold">
          项目 <span className="text-gradient">展示</span>
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-colors hover:border-white/20"
            >
              {/* 项目截图，使用 loading="lazy" 懒加载 */}
              <img
                src={project.image}
                alt={project.name}
                loading="lazy"
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{project.name}</h3>
                <p className="mb-4 text-sm text-muted">{project.description}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-white/10 px-2 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="text-sm text-gradient hover:underline"
                    >
                      在线预览
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      className="text-sm text-muted hover:text-foreground"
                    >
                      源码
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
