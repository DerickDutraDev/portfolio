import { ControllerProvider } from '../context/ControllerContext'
import Controller from './Controller/Controller'
import Monitor from './Monitor/Monitor'
import BackgroundGrid from './BackgroundGrid'

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <BackgroundGrid className="skills-canvas" />
      <div className="skills-inner">
        <span className="section-label">/skills</span>
        <h2 className="skills-title">The Stack</h2>
        <p className="skills-subtitle">
          Click the controller buttons to explore.
        </p>

        <ControllerProvider>
          <div className="skills-interactive">
            <div className="skills-interactive-left">
              <Controller />
            </div>
            <div className="skills-interactive-right">
              <Monitor />
            </div>
          </div>
        </ControllerProvider>
      </div>
    </section>
  )
}
