import gsap from 'gsap'
import React, { useRef, useEffect } from 'react'

const FONTWEIGHTS = {
    title: { 
        min: 100,
        max: 400,
        default: 100
    },
    subtitle: {
        min: 400,
        max: 900,
        default: 400
    }
}

const renderText = (text, className, baseWeight = 400) => {
    return [...text].map((char, index) => (
        <span key={index} className={className} style={{ fontVariationSettings: `'wght' ${baseWeight}`}}>
            {char === ' ' ? '\u00A0' : char}
        </span>
    ))
}

const setupTextHover = (container, type) => {
    if(!container) return () => {}
 
    const letters = container.querySelectorAll('span')
    const { min, max, default: base } = FONTWEIGHTS[type]

    const animateLetter = (letter, weight, duration = 0.25) => {
        gsap.to(letter, {
            fontVariationSettings: `'wght' ${weight}`,
            duration,
            ease: 'power2.out'
        })
    }

    const handleMouseMove = (e) => {
        const { left } = container.getBoundingClientRect()
        const mouseX = e.clientX - left

        letters.forEach((letter) => {
            const {left: l, width: w } = letter.getBoundingClientRect()
            const distance = Math.abs(mouseX - (l - left + w / 2))
            const intensity = Math.exp(-(distance **2) / 20000)

            animateLetter(letter, min + (max - min) * intensity);
        })
    }

    const handleMouseLeave = () => {
        letters.forEach(letter => animateLetter(letter, base, 0.3))
    }

    container.addEventListener('mousemove', handleMouseMove)
    container.addEventListener('mouseleave', handleMouseLeave)
}

const Welcome = () => {
    const titleRef = useRef(null)
    const subtitleRef = useRef(null)

    useEffect(() => {
        setupTextHover(titleRef.current, 'title')
        setupTextHover(subtitleRef.current, 'subtitle')
    }, [])

    return (
        <section id="welcome">
            <p ref={titleRef}>
                {renderText("Hey, I'm Pacifique! Welcome to my", "text-3xl font-georama", 100)}
            </p>
            <h1 ref={subtitleRef} className="mt-7">
                {renderText("portfolio", "text-9xl italic font-georama")}
            </h1>

            <div className="small-screen">
                <p>This portfolio is designed for desktop/tablet screens only.</p>
            </div>
        </section>
    )
}

export default Welcome