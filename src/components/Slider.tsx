"use client"

import type React from "react"

import { useEffect, useRef, useCallback } from "react"
import { gsap } from "gsap"
import { SplitText } from "gsap/SplitText"
import slides from "@/data/slides"
import type { SlideData } from "@/types/slide"

// Register GSAP plugins
gsap.registerPlugin(SplitText)

interface AnimationRefs {
  isAnimating: boolean
  scrollAllowed: boolean
  lastScrollTime: number
  touchStartY: number
  isTouchActive: boolean
}

type Direction = "down" | "up"

const Slider: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null)
  const currentSlideRef = useRef<number>(1)
  const animationRefs = useRef<AnimationRefs>({
    isAnimating: false,
    scrollAllowed: true,
    lastScrollTime: 0,
    touchStartY: 0,
    isTouchActive: false,
  })

  const totalSlides = slides.length

  const createSlideElement = useCallback(
    (slideIndex: number): HTMLDivElement => {
      const slideData: SlideData = slides[slideIndex - 1]
      const isFirstSlide = slideIndex === 1

      // const locationTransition = `${slideData.location.from} → ${slideData.location.to}`
      const shouldShowArrow = slideIndex < totalSlides

      const slide = document.createElement("div")
      slide.className = "fixed inset-0 w-screen h-screen p-4 md:p-8 lg:p-12 xl:p-16"
      slide.style.willChange = "transform"

      const cardContainer = document.createElement("div")
      cardContainer.className = `relative w-full h-full max-w-sm md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto rounded-3xl overflow-hidden border border-white/20 shadow-2xl ${isFirstSlide ? "epic-glow" : ""}`

      const img = document.createElement("img")
      img.src = slideData.slideImg
      img.alt = slideData.slideTitle
      img.className = "absolute inset-0 w-full h-full object-cover object-center"
      img.style.filter = "blur(0.5px) brightness(0.7)"
      img.style.transform = "scale(1.05)" // Slight scale to prevent edge gaps
      cardContainer.appendChild(img)

      const overlay = document.createElement("div")
      overlay.className = "absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60"
      cardContainer.appendChild(overlay)

      const slideHeader = document.createElement("div")
      slideHeader.className =
        "absolute inset-x-6 md:inset-x-12 lg:inset-x-16 xl:inset-x-24 top-16 md:top-20 lg:top-24 xl:top-32 text-center flex flex-col items-center gap-3 md:gap-4 lg:gap-6 xl:gap-8 z-10"

      const slideTitle = document.createElement("div")
      slideTitle.className = "slide-title"
      const h1 = document.createElement("h1")
      h1.textContent = slideData.slideTitle
      h1.className =
        "text-4xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold tracking-tight text-white uppercase drop-shadow-2xl"
      h1.style.textShadow = "0 4px 20px rgba(0,0,0,0.8)"
      slideTitle.appendChild(h1)

      const slideDescription = document.createElement("div")
      slideDescription.className =
        "slide-description px-4 md:px-8 lg:px-12 xl:px-16 text-center mb-4 md:mb-6 lg:mb-8 xl:mb-10"
      const p = document.createElement("p")
      p.textContent = slideData.slideDescription
      p.className =
        "text-xs md:text-base lg:text-lg xl:text-xl font-medium text-white/90 uppercase font-mono leading-relaxed max-w-4xl mx-auto"
      p.style.textShadow = "0 2px 8px rgba(0,0,0,0.8)"
      slideDescription.appendChild(p)

      const slideDateTime = document.createElement("div")
      slideDateTime.className = "slide-datetime text-center mb-4 md:mb-6 lg:mb-8 xl:mb-10"
      const timeP = document.createElement("p")
      timeP.textContent = `${slideData.date} at ${slideData.time}`
      timeP.className = "text-base md:text-xl lg:text-2xl xl:text-3xl font-medium text-white/80 uppercase font-mono"
      timeP.style.textShadow = "0 2px 8px rgba(0,0,0,0.8)"
      slideDateTime.appendChild(timeP)

      const slideLink = document.createElement("div")
      slideLink.className = "slide-link"

      if (shouldShowArrow && slideIndex < totalSlides) {
        const locationArrow = document.createElement("div")
        locationArrow.className = "location-arrow flex justify-center"
        locationArrow.innerHTML = `
          <div class="flex flex-col items-center">
            <div class="mb-2 lg:mb-3 xl:mb-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20">
              <p class="text-xs md:text-sm lg:text-base xl:text-lg font-medium text-white uppercase font-mono whitespace-nowrap text-center">
                <span class="text-blue-300 animate-pulse">${slideData.location.from}</span>
                <span class="text-white/60 mx-2">→</span>
                <span class="text-purple-300 animate-pulse" style="animation-delay: 0.5s">${slideData.location.to}</span>
              </p>
            </div>
            <svg width="60" height="30" viewBox="0 0 80 40" xmlns="http://www.w3.org/2000/svg" class="md:w-20 md:h-10 lg:w-24 lg:h-12 xl:w-28 xl:h-14">
              <defs>
                <linearGradient id="arrowGradient-${slideIndex}" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style="stop-color:#60a5fa;stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#a855f7;stop-opacity:1" />
                </linearGradient>
                <style>
                  .arrow-path-${slideIndex} {
                    fill: none;
                    stroke: url(#arrowGradient-${slideIndex});
                    stroke-width: 2;
                    stroke-dasharray: 5,5;
                    animation: dash 2s linear infinite;
                  }
                  .arrow-head-${slideIndex} {
                    fill: url(#arrowGradient-${slideIndex});
                    animation: pulse 2s ease-in-out infinite;
                  }
                  @keyframes dash {
                    to {
                      stroke-dashoffset: -10;
                    }
                  }
                  @keyframes pulse {
                    0%, 100% { opacity: 0.8; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.1); }
                  }
                </style>
              </defs>
              <path class="arrow-path-${slideIndex}" d="M5,20 Q40,5 75,20" />
              <polygon class="arrow-head-${slideIndex}" points="70,15 78,20 70,25 72,20" />
            </svg>
          </div>
        `
        slideLink.appendChild(locationArrow)
      }

      const badge = document.createElement("div")
      badge.className =
        "glass-button inline-flex items-center gap-2 md:gap-3 text-xs md:text-sm lg:text-base xl:text-lg font-bold tracking-wider text-white uppercase font-mono px-2 py-2 rounded-full"

      const pulsingDot = document.createElement("div")
      pulsingDot.className =
        "w-2 h-2 md:w-3 md:h-3 lg:w-4 lg:h-4 bg-yellow-400 rounded-full animate-pulse shadow-lg shadow-yellow-400/50"

      const badgeText = document.createElement("span")
      badgeText.textContent = "Under Development"

      badge.appendChild(pulsingDot)
      badge.appendChild(badgeText)
      slideLink.appendChild(badge)

      slideHeader.appendChild(slideTitle)
      slideHeader.appendChild(slideDescription)
      slideHeader.appendChild(slideDateTime)
      slideHeader.appendChild(slideLink)

      const slideInfo = document.createElement("div")
      slideInfo.className =
        "absolute bottom-6 md:bottom-10 lg:bottom-12 xl:bottom-16 left-6 md:left-12 lg:left-16 xl:left-24 right-6 md:right-12 lg:right-16 xl:right-24 flex justify-between items-end"

      const slideTags = document.createElement("div")
      slideTags.className = "slide-tags flex flex-col"
      const tagsLabel = document.createElement("p")
      tagsLabel.textContent = "Tags"
      tagsLabel.className =
        "text-xs md:text-sm lg:text-base xl:text-lg font-medium text-white/60 uppercase font-mono mb-1 md:mb-2 border-b border-white/30 pb-1 md:pb-2 w-fit"
      slideTags.appendChild(tagsLabel)

      const tagsContainer = document.createElement("div")
      tagsContainer.className = "flex flex-col gap-0.5 md:gap-1"

      slideData.slideTags.forEach((tag) => {
        const tagP = document.createElement("p")
        tagP.textContent = tag
        tagP.className = "text-xs md:text-sm lg:text-base xl:text-lg font-medium text-white uppercase font-mono"
        tagsContainer.appendChild(tagP)
      })

      slideTags.appendChild(tagsContainer)

      const slideIndexWrapper = document.createElement("div")
      slideIndexWrapper.className =
        "slide-index-wrapper flex glass-numbering rounded-xl px-3 md:px-4 lg:px-5 xl:px-6 py-2 md:py-3 lg:py-4 xl:py-5"
      const slideIndexCopy = document.createElement("p")
      slideIndexCopy.textContent = slideIndex.toString().padStart(2, "0")
      slideIndexCopy.className =
        "text-sm md:text-lg lg:text-xl xl:text-2xl font-bold text-white font-mono text-center w-5 md:w-6 lg:w-7 xl:w-8"
      const slideIndexSeparator = document.createElement("p")
      slideIndexSeparator.textContent = "/"
      slideIndexSeparator.className =
        "text-sm md:text-lg lg:text-xl xl:text-2xl font-bold text-white/60 font-mono text-center w-4 md:w-5 lg:w-6 xl:w-7"
      const slidesTotalCount = document.createElement("p")
      slidesTotalCount.textContent = totalSlides.toString().padStart(2, "0")
      slidesTotalCount.className =
        "text-sm md:text-lg lg:text-xl xl:text-2xl font-bold text-white/80 font-mono text-center w-5 md:w-6 lg:w-7 xl:w-8"

      slideIndexWrapper.appendChild(slideIndexCopy)
      slideIndexWrapper.appendChild(slideIndexSeparator)
      slideIndexWrapper.appendChild(slidesTotalCount)

      slideInfo.appendChild(slideTags)
      slideInfo.appendChild(slideIndexWrapper)

      cardContainer.appendChild(slideHeader)
      cardContainer.appendChild(slideInfo)
      slide.appendChild(cardContainer)

      return slide
    },
    [totalSlides],
  )

  const splitTextElements = useCallback((slide: HTMLElement): void => {
    const slideHeader = slide.querySelector(".slide-title h1") as HTMLElement
    if (slideHeader) {
      SplitText.create(slideHeader, {
        type: "words",
        wordsClass: "word inline-block relative",
      })
    }

    const slideContent = slide.querySelectorAll("p, a") as NodeListOf<HTMLElement>
    slideContent.forEach((element) => {
      SplitText.create(element, {
        type: "lines",
        linesClass: "line inline-block relative",
        reduceWhiteSpace: false,
      })
    })
  }, [])

  const animateSlideTransition = useCallback(
    (direction: Direction): void => {
      const refs = animationRefs.current
      if (refs.isAnimating || !refs.scrollAllowed) return

      refs.isAnimating = true
      refs.scrollAllowed = false

      const slider = sliderRef.current
      if (!slider) return

      const currentSlideElement = slider.querySelector(".fixed") as HTMLElement
      if (!currentSlideElement) return

      if (direction === "down") {
        currentSlideRef.current = currentSlideRef.current === totalSlides ? 1 : currentSlideRef.current + 1
      } else {
        currentSlideRef.current = currentSlideRef.current === 1 ? totalSlides : currentSlideRef.current - 1
      }

      const exitY = direction === "down" ? "-200vh" : "200vh"
      const entryY = direction === "down" ? "100vh" : "-100vh"
      const entryClipPath =
        direction === "down"
          ? "polygon(20% 20%, 80% 20%, 80% 100%, 20% 100%)"
          : "polygon(20% 0%, 80% 0%, 80% 80%, 20% 80%)"

      gsap.to(currentSlideElement, {
        scale: 0.25,
        opacity: 0,
        rotation: 30,
        y: exitY,
        duration: 2,
        ease: "power4.inOut",
        force3D: true,
        onComplete: () => {
          currentSlideElement.remove()
        },
      })

      setTimeout(() => {
        const newSlide = createSlideElement(currentSlideRef.current)

        gsap.set(newSlide, {
          y: entryY,
          clipPath: entryClipPath,
          force3D: true,
        })

        slider.appendChild(newSlide)
        splitTextElements(newSlide)

        const words = newSlide.querySelectorAll(".word") as NodeListOf<HTMLElement>
        const lines = newSlide.querySelectorAll(".line") as NodeListOf<HTMLElement>
        const locationArrows = newSlide.querySelectorAll(".location-arrow") as NodeListOf<HTMLElement>

        gsap.set([...words, ...lines], {
          y: "100%",
          force3D: true,
        })

        gsap.set(locationArrows, {
          y: "100%",
          opacity: 0,
          force3D: true,
        })

        gsap.to(newSlide, {
          y: 0,
          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          duration: 1.5,
          ease: "power4.out",
          force3D: true,
          onStart: () => {
            const tl = gsap.timeline()

            const headerWords = newSlide.querySelectorAll(".slide-title .word") as NodeListOf<HTMLElement>
            tl.to(
              headerWords,
              {
                y: "0%",
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
                force3D: true,
              },
              0.75,
            )

            tl.to(
              locationArrows,
              {
                y: "0%",
                opacity: 1,
                duration: 1,
                ease: "power4.out",
                force3D: true,
              },
              0.5,
            )

            const tagsLines = newSlide.querySelectorAll(".slide-tags .line") as NodeListOf<HTMLElement>
            const indexLines = newSlide.querySelectorAll(".slide-index-wrapper .line") as NodeListOf<HTMLElement>
            const descriptionLines = newSlide.querySelectorAll(".slide-description .line") as NodeListOf<HTMLElement>

            tl.to(
              tagsLines,
              {
                y: "0%",
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
              },
              "-=0.75",
            )

            tl.to(
              indexLines,
              {
                y: "0%",
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
              },
              "<",
            )

            tl.to(
              descriptionLines,
              {
                y: "0%",
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
              },
              "<",
            )

            const linkLines = newSlide.querySelectorAll(".slide-link .line") as NodeListOf<HTMLElement>
            tl.to(
              linkLines,
              {
                y: "0%",
                duration: 1,
                ease: "power4.out",
              },
              "-=1",
            )
          },
          onComplete: () => {
            refs.isAnimating = false
            setTimeout(() => {
              refs.scrollAllowed = true
              refs.lastScrollTime = Date.now()
            }, 100)
          },
        })
      }, 750)
    },
    [createSlideElement, splitTextElements, totalSlides],
  )

  const handleScrollInteraction = useCallback(
    (direction: Direction): void => {
      const refs = animationRefs.current
      const now = Date.now()

      if (refs.isAnimating || !refs.scrollAllowed) return
      if (now - refs.lastScrollTime < 1000) return

      refs.lastScrollTime = now
      animateSlideTransition(direction)
    },
    [animateSlideTransition],
  )

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const initialSlide = createSlideElement(1)
    slider.appendChild(initialSlide)
    splitTextElements(initialSlide)

    const words = initialSlide.querySelectorAll(".word") as NodeListOf<HTMLElement>
    const lines = initialSlide.querySelectorAll(".line") as NodeListOf<HTMLElement>
    const initialLocationArrows = initialSlide.querySelectorAll(".location-arrow") as NodeListOf<HTMLElement>

    gsap.set([...words, ...lines], {
      y: "100%",
      force3D: true,
    })

    gsap.set(initialLocationArrows, {
      y: "100%",
      opacity: 0,
      force3D: true,
    })

    gsap.to([...words, ...lines], {
      y: "0%",
      duration: 1,
      ease: "power4.out",
      stagger: 0.1,
      force3D: true,
    })

    gsap.to(initialLocationArrows, {
      y: "0%",
      opacity: 1,
      duration: 1,
      ease: "power4.out",
      delay: 0.5,
      force3D: true,
    })

    const handleWheel = (e: WheelEvent): void => {
      e.preventDefault()
      const direction: Direction = e.deltaY > 0 ? "down" : "up"
      handleScrollInteraction(direction)
    }

    const handleTouchStart = (e: TouchEvent): void => {
      const refs = animationRefs.current
      refs.touchStartY = e.touches[0].clientY
      refs.isTouchActive = true
    }

    const handleTouchMove = (e: TouchEvent): void => {
      e.preventDefault()
      const refs = animationRefs.current

      if (!refs.isTouchActive || refs.isAnimating || !refs.scrollAllowed) return

      const touchCurrentY = e.touches[0].clientY
      const difference = refs.touchStartY - touchCurrentY

      if (Math.abs(difference) > 50) {
        refs.isTouchActive = false
        const direction: Direction = difference > 0 ? "down" : "up"
        handleScrollInteraction(direction)
      }
    }

    const handleTouchEnd = (): void => {
      animationRefs.current.isTouchActive = false
    }

    window.addEventListener("wheel", handleWheel, { passive: false })
    window.addEventListener("touchstart", handleTouchStart, { passive: false })
    window.addEventListener("touchmove", handleTouchMove, { passive: false })
    window.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("wheel", handleWheel)
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)
    }
  }, [createSlideElement, splitTextElements, handleScrollInteraction])

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      <div className="fixed top-4 md:top-6 lg:top-8 xl:top-12 left-6 md:left-12 lg:left-16 xl:left-24 z-50">
        <div className="bg-black/60 backdrop-blur-sm w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-24 xl:h-24 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 border border-white/20">
          <span className="text-white font-bold text-sm md:text-lg lg:text-xl xl:text-2xl">THC</span>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="relative w-screen h-screen bg-black overflow-hidden"
        role="region"
        aria-label="Interactive slide gallery"
      />
    </div>
  )
}

export default Slider
