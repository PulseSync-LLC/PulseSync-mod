import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './SettingSelect.module.scss';

export type SettingSelectOption = {
    description?: string;
    icon?: ReactNode;
    label: string;
    value: string;
};

type SettingSelectProps = {
    description?: string;
    disabled?: boolean;
    inline?: boolean;
    onChange: (value: string) => void;
    options: readonly SettingSelectOption[];
    title: string;
    titleAction?: ReactNode;
    value: string;
};

export function SettingSelect({
    description,
    disabled = false,
    inline = false,
    onChange,
    options,
    title,
    titleAction,
    value,
}: SettingSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const [menuPosition, setMenuPosition] = useState<{
        bottom?: number;
        left: number;
        top?: number;
        width: number;
    }>();
    const rootRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const selected = options.find((option) => option.value === value);
    const resolvedDescription = selected?.description ?? description;
    const closeMenu = useCallback(() => {
        setIsOpen(false);
        triggerRef.current?.focus({ preventScroll: true });
    }, []);

    const updateMenuPosition = useCallback(() => {
        const bounds = triggerRef.current?.getBoundingClientRect();

        if (!bounds) {
            return;
        }

        const estimatedHeight = Math.min(options.length * 55, 360);
        const spaceBelow = window.innerHeight - bounds.bottom - 16;
        const spaceAbove = bounds.top - 16;
        const openAbove = spaceBelow < Math.min(estimatedHeight, 240) && spaceAbove > spaceBelow;
        const basePosition = {
            left: Math.round(bounds.left),
            width: Math.round(bounds.width),
        };

        setMenuPosition(
            openAbove
                ? {
                      ...basePosition,
                      bottom: Math.round(window.innerHeight - bounds.top + 8),
                  }
                : { ...basePosition, top: Math.round(bounds.bottom + 8) },
        );
    }, [options.length]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const closeOnOutsideClick = (event: MouseEvent) => {
            const target = event.target as Node;

            if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
                setIsOpen(false);
            }
        };
        const handleMenuKey = (event: KeyboardEvent) => {
            if (event.key === 'Tab') {
                closeMenu();

                return;
            }

            if (!['Escape', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || event.isComposing) {
                return;
            }

            event.preventDefault();
            event.stopPropagation();

            if (event.key === 'Escape') {
                closeMenu();

                return;
            }

            const buttons = Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? []);
            const index = buttons.findIndex((button) => button === document.activeElement);
            const last = buttons.length - 1;
            const next =
                event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? last
                      : Math.min(last, Math.max(0, index + (event.key === 'ArrowDown' ? 1 : -1)));

            buttons[next]?.focus();
        };

        window.addEventListener('mousedown', closeOnOutsideClick);
        document.addEventListener('keydown', handleMenuKey, true);

        return () => {
            window.removeEventListener('mousedown', closeOnOutsideClick);
            document.removeEventListener('keydown', handleMenuKey, true);
        };
    }, [isOpen, closeMenu]);

    const hasMenu = isOpen && Boolean(menuPosition);

    useLayoutEffect(() => {
        if (hasMenu) {
            const menu = menuRef.current;
            const option =
                menu?.querySelector<HTMLButtonElement>('[aria-selected="true"]') ??
                menu?.querySelector<HTMLButtonElement>('[role="option"]');

            option?.focus();
        }
    }, [hasMenu]);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        updateMenuPosition();
        window.addEventListener('resize', updateMenuPosition);
        document.addEventListener('scroll', updateMenuPosition, true);

        return () => {
            window.removeEventListener('resize', updateMenuPosition);
            document.removeEventListener('scroll', updateMenuPosition, true);
        };
    }, [isOpen, updateMenuPosition]);

    return (
        <div className={inline ? styles.inline : styles.row} data-disabled={disabled} ref={rootRef}>
            {!inline && (
                <span className={styles.text}>
                    <span className={styles.titleLine}>
                        <span className={styles.title}>{title}</span>
                        {titleAction}
                    </span>
                    {resolvedDescription ? <span className={styles.description}>{resolvedDescription}</span> : null}
                </span>
            )}
            <button
                className={styles.trigger}
                ref={triggerRef}
                type="button"
                aria-label={inline ? `${title}. ${selected?.label ?? value}` : undefined}
                title={inline ? (selected?.label ?? value) : undefined}
                aria-haspopup="listbox"
                aria-controls={isOpen ? menuId : undefined}
                aria-expanded={isOpen}
                disabled={disabled}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                        event.preventDefault();
                        event.stopPropagation();
                        setIsOpen(true);
                    }
                }}
                onClick={() => setIsOpen((open) => !open)}
            >
                {selected?.icon}
                <span className={inline ? styles.inlineLabel : undefined}>{selected?.label ?? value}</span>
                <span className={styles.chevron} aria-hidden="true" />
            </button>
            {isOpen && menuPosition
                ? createPortal(
                      <div
                          className={styles.options}
                          id={menuId}
                          ref={menuRef}
                          role="listbox"
                          aria-label={title}
                          style={menuPosition}
                      >
                          {options.map((option) => (
                              <button
                                  className={styles.option}
                                  key={option.value}
                                  type="button"
                                  role="option"
                                  tabIndex={-1}
                                  aria-selected={option.value === value}
                                  onClick={() => {
                                      onChange(option.value);
                                      closeMenu();
                                  }}
                              >
                                  {option.icon}
                                  <span className={styles.optionText}>
                                      <span>{option.label}</span>
                                      {option.description ? (
                                          <span className={styles.optionDescription}>{option.description}</span>
                                      ) : null}
                                  </span>
                                  {option.value === value ? (
                                      <svg
                                          className={styles.check}
                                          width="16"
                                          height="16"
                                          viewBox="0 0 16 16"
                                          fill="currentColor"
                                          aria-hidden="true"
                                      >
                                          <path d="M6.5 11.5 3 8l1.4-1.4 2.1 2.1 5.1-5.1L13 5z" />
                                      </svg>
                                  ) : null}
                              </button>
                          ))}
                      </div>,
                      document.body,
                  )
                : null}
        </div>
    );
}
