import { skills } from '../data/skills'

/**
 * 关于我区块
 * 展示个人介绍与技能列表
 */
function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-8 text-3xl font-bold">
          关于 <span className="text-gradient">我</span>
        </h2>
        <p className="mb-12 max-w-2xl text-muted leading-relaxed">
          这里填写你的个人介绍。可以描述你的背景、兴趣、职业方向，以及你在开发过程中的理念与追求。
        </p>

        <h3 className="mb-6 text-xl font-semibold">技能</h3>
        <ul className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-foreground"
            >
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
