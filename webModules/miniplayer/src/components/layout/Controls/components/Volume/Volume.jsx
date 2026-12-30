import Slider from '../../../../ui/Slider/Slider.jsx'
import Icon from '../../../../ui/Icon.jsx'

import './Volume.css'

const VOLUME_STEP = 0.01

export default function Volume({ value = 0.5, variant = 'default', style = undefined, alwaysShow = true }) {
    const onChange = volume => window.musicDesktop?.pulsesync.miniplayer.playerAction('SET_VOLUME', volume)
    const toggleMute = () => window.musicDesktop?.pulsesync.miniplayer.playerAction('TOGGLE_MUTE')
    const onWheel = event => {
        event.preventDefault()

        if (event.deltaY !== 0) {
            window.musicDesktop?.pulsesync.miniplayer.playerAction(
                'ADJUST_VOLUME',
                event.deltaY < 0 ? VOLUME_STEP : -VOLUME_STEP,
            )
        }
    }

    return (
        <div
            className={'Volume_container ' + (variant ? 'Volume_container_' + variant : '')}
            style={style}
            onWheel={onWheel}
        >
            <button className={'Volume_MuteButton ' + (!alwaysShow ? 'Volume_hover' : '')} onClick={toggleMute}>
                <Icon size={28} name={(value ?? 0) > 0 ? 'volume_xs' : 'volumeOff_xs'} />
            </button>
            <Slider className="Volume_slider" value={value} min={0} max={1} step={VOLUME_STEP} onChange={onChange} />
            <span className={'Volume_label ' + (!alwaysShow ? 'Volume_hover' : '')}>{Math.round(value * 100)}%</span>
        </div>
    )
}
