import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { commandLabel, formatAccelerator, type ShortcutDraft } from './model';
import { ShortcutIcon } from './ShortcutIcon';
import styles from './ShortcutSummary.module.scss';

const ICON_SIZE = 18;
const ARROW_SPACE = 33;
const MORE_SPACE = 40;

function CompactSequence({ commands, width }: { commands: ShortcutDraft['commands']; width: number }) {
    const condensed = commands.length * ICON_SIZE + (commands.length - 1) * ARROW_SPACE > width;
    const space = condensed ? 18 : ARROW_SPACE;
    const capacity = Math.floor((width + space) / (ICON_SIZE + space));
    const visible =
        commands.length <= capacity
            ? commands.length
            : Math.max(0, Math.floor((width - MORE_SPACE + space) / (ICON_SIZE + space)));

    return (
        <>
            {commands.slice(0, visible).map((command, index) => (
                <Fragment key={command.id}>
                    {index > 0 && (
                        <span className={styles.arrow} style={{ width: space }}>
                            <ShortcutIcon name="Right" size={condensed ? 12 : 15} />
                        </span>
                    )}
                    <span className={styles.icon} title={commandLabel(command)}>
                        <ShortcutIcon name={command.action} size={ICON_SIZE} />
                    </span>
                </Fragment>
            ))}
            {commands.length > visible && (
                <span className={styles.more} title={commands.slice(visible).map(commandLabel).join(' → ')}>
                    +{commands.length - visible}
                </span>
            )}
        </>
    );
}

type SummaryProps = {
    shortcut: ShortcutDraft;
    expanded: boolean;
    disabled: boolean;
    onClick: () => void;
};

export function ShortcutSummary({ shortcut, expanded, disabled, onClick }: SummaryProps) {
    const viewport = useRef<HTMLSpanElement>(null);
    const full = useRef<HTMLSpanElement>(null);
    const [compactWidth, setCompactWidth] = useState<number>();
    const { commands } = shortcut;

    useLayoutEffect(() => {
        const container = viewport.current;
        const content = full.current;

        if (!container || !content || typeof ResizeObserver === 'undefined') {
            return;
        }

        const fit = () => {
            const width = container.getBoundingClientRect().width;

            setCompactWidth(content.getBoundingClientRect().width > width ? width : undefined);
        };
        const observer = new ResizeObserver(fit);

        fit();
        observer.observe(container);
        observer.observe(content);

        return () => observer.disconnect();
    }, []);

    return (
        <button
            type="button"
            className={styles.summary}
            aria-label={`${formatAccelerator(shortcut.accelerator)}. ${commands.map(commandLabel).join(' → ')}`}
            aria-expanded={expanded}
            aria-controls={expanded ? shortcut.id : undefined}
            disabled={disabled}
            onClick={onClick}
        >
            <span className={styles.viewport} ref={viewport} aria-hidden="true">
                <span className={styles.full} data-compact={compactWidth !== undefined} ref={full}>
                    {commands.map((command, index) => (
                        <Fragment key={command.id}>
                            {index > 0 && (
                                <span className={styles.arrow}>
                                    <ShortcutIcon name="Right" size={15} />
                                </span>
                            )}
                            <span className={styles.action}>
                                <ShortcutIcon name={command.action} size={ICON_SIZE} />
                                {commandLabel(command)}
                            </span>
                        </Fragment>
                    ))}
                </span>
                {compactWidth !== undefined && <CompactSequence commands={commands} width={compactWidth} />}
            </span>
            <span className={styles.icon} title={expanded ? 'Сохранить и свернуть' : 'Настроить действия'}>
                <ShortcutIcon name={expanded ? 'fold' : 'expand'} size={17} />
            </span>
        </button>
    );
}
