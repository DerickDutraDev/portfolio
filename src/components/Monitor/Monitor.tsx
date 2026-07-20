import TrackpadCarousel from './TrackpadCarousel'

export default function Monitor() {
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
          <TrackpadCarousel />
        </div>
      </div>

      <div className="monitor-stand" />
      <div className="monitor-base" />
    </div>
  )
}
