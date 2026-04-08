import React, { useEffect, useRef } from 'react'
import { dockApps } from '@constants'
import { Tooltip } from 'react-tooltip'
import gsap from 'gsap'

const Dock = () => {
    const dockRef = useRef(null)

    useEffect(() => {
        const container = dockRef.current
        if(!container) return () => {};

        const icons = container.querySelectorAll('.dock-icon')

        const animateIcons = (mouseX) => {
            const { left } = container.getBoundingClientRect()

            icons.forEach((icon) => {
                const {left: l, width: w } = icon.getBoundingClientRect()
                const distance = Math.abs(mouseX - (l - left + w / 2))
                const intensity = Math.exp(-(distance ** 2.5) / 20000)

                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease: 'power2.out'
                })
            }) 
        }

        const handleMouseMove = (e) => {
            const { left } = container.getBoundingClientRect()

            animateIcons(e.clientX - left)
        }

        const resetIcons = () => {
            icons.forEach((icon) => {
                gsap.to(icon, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: 'power2.out'
                })
            })
        }

        container.addEventListener('mousemove', handleMouseMove)
        container.addEventListener('mouseleave', resetIcons)

        return () => {
            container.removeEventListener('mousemove', handleMouseMove)
            container.removeEventListener('mouseleave', resetIcons)
        }

    }, [])

    const toggleApp = (app) => {}

    return (
        <section id='dock'>
            <div ref={dockRef} className="dock-container">
                {
                    dockApps.map(({id, name, icon, canOpen}) => (
                        <div key={id} className="relative flex justify-center">
                            <button
                                type='button'
                                className="dock-icon"
                                aria-label={name}
                                data-tooltip-id="docker-tooltip"
                                data-tooltip-content={name}
                                data-tooltop-delay-show={150}
                                onClick={() => toggleApp({id, canOpen})}
                            >
                                <img
                                    src={`/images/${icon}`}
                                    alt={name}
                                    loading='lazy'
                                    className={canOpen ? '' : 'opacity-60'}
                                />
                            </button>
                        </div>
                    ))
                }

                <Tooltip id="docker-tooltip" place='top' className="tooltip" />
            </div>
        </section>
    )
}

export default Dock