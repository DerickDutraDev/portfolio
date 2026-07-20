import ControllerSvg from './ControllerSvg'
import { useKeyboardController } from '../../hooks/useKeyboardController'

export default function Controller() {
  useKeyboardController()

  return (
    <div className="controller-wrapper controller-float">
      <ControllerSvg />
      <p className="keybinds-hint">
        Click buttons or hold keys: <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> D-pad &middot; <kbd>&uarr;</kbd><kbd>&darr;</kbd><kbd>&larr;</kbd><kbd>&rarr;</kbd> Face &middot; <kbd>Q</kbd><kbd>E</kbd> Bumpers &middot; <kbd>Tab</kbd><kbd>R</kbd> Triggers &middot; <kbd>Z</kbd><kbd>C</kbd> Sticks
      </p>
    </div>
  )
}
