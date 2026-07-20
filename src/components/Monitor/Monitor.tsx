import { useController } from '../../context/ControllerContext'
import TrackpadCarousel from './TrackpadCarousel'

export default function Monitor() {
  const { selectedZone } = useController()

  return (
    <div className="monitor">
      <div className="monitor-bezel">
        <div className="monitor-topbar">
          <div className="monitor-dots">
            <span className="monitor-dot monitor-dot--red" />
            <span className="monitor-dot monitor-dot--yellow" />
            <span className="monitor-dot monitor-dot--green" />
          </div>
          <span className="monitor-title">skills.sys</span>
        </div>

        <div className="monitor-screen">
          {!selectedZone ? (
            <div className="monitor-idle">
              <img src="https://cdn.simpleicons.org/javascript/F7DF1E" alt="JavaScript" width={48} height={48} />
              <p className="monitor-idle-text">JavaScript</p>
            </div>
          ) : (
            <TrackpadCarousel />
          )}
        </div>
      </div>

      <div className="monitor-stand" />
      <div className="monitor-base" />
    </div>
  )
}
