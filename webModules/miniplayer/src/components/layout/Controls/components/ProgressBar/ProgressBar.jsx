import { useEffect, useRef, useState } from 'react'

import Slider from '../../../../ui/Slider/Slider.jsx'

import './ProgressBar.css'
import TimeStamp from '../TimeStamp/TimeStamp.jsx'

export default function ProgressBar({
    duration,
    initialProgress,
    initialTimestamp,
    isPlaying,
    onSeeked = undefined,
    alwaysShowTimestamp = false,
    style = undefined,
}) {
    const pointer = useRef(null)
    const [draft, setDraft] = useState(null)
    const [pending, setPending] = useState(null)
    const [now, setNow] = useState(() => Date.now())
    const durationSeconds = Number.isFinite(duration) ? Math.max(0, duration / 1000) : 0
    const elapsed = isPlaying ? Math.max(0, now - initialTimestamp) / 1000 : 0
    const playback = (initialProgress || 0) + (elapsed || 0)
    const progress = Math.min(durationSeconds, Math.max(0, draft ?? pending?.value ?? playback))

    // An unrelated player update can precede the seek acknowledgement.
    if (pending && initialTimestamp >= pending.sentAt) {
        const advance = isPlaying ? (initialTimestamp - pending.sentAt) / 1000 : 0

        if (initialProgress >= pending.value - 0.5 && initialProgress <= pending.value + advance + 0.5) {
            setPending(null)
        }
    }

    useEffect(() => {
        if (!isPlaying) {
            return
        }

        const intervalId = setInterval(() => setNow(Date.now()), 250)

        return () => clearInterval(intervalId)
    }, [isPlaying])

    useEffect(() => {
        if (!pending) {
            return
        }

        const timeout = setTimeout(() => setPending(null), 2000)

        return () => clearTimeout(timeout)
    }, [pending])

    const seek = value => {
        setPending({ value, sentAt: Date.now() })
        onSeeked?.(value)
    }

    const cancelDrag = event => {
        if (pointer.current === event.pointerId) {
            pointer.current = null
            setDraft(null)
        }
    }

    return (
        <div className="ProgressBar_container" style={style}>
            <TimeStamp
                seconds={progress}
                className={!alwaysShowTimestamp ? 'ProgressBar_timestamp_hover' : undefined}
            />
            <Slider
                className="ProgressBar_slider"
                value={progress}
                min={0}
                aria-label="Позиция трека"
                max={durationSeconds}
                disabled={!durationSeconds}
                step={1}
                onChange={value => {
                    if (pointer.current === null) {
                        seek(value)
                    } else {
                        setDraft(value)
                    }
                }}
                onPointerDown={event => {
                    if (event.button !== 0 || pointer.current !== null) {
                        return
                    }

                    event.currentTarget.setPointerCapture(event.pointerId)
                    pointer.current = event.pointerId
                    setDraft(progress)
                }}
                onPointerUp={event => {
                    if (pointer.current !== event.pointerId) {
                        return
                    }

                    cancelDrag(event)
                    seek(event.currentTarget.valueAsNumber)
                }}
                onPointerCancel={cancelDrag}
                onLostPointerCapture={cancelDrag}
            />
            <TimeStamp
                seconds={durationSeconds}
                className={!alwaysShowTimestamp ? 'ProgressBar_timestamp_hover' : undefined}
            />
        </div>
    )
}
