"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import slides from "@/data/slides";
import { SlideData } from "@/types/slide";

// Register GSAP plugins
gsap.registerPlugin(SplitText);

interface AnimationRefs {
  isAnimating: boolean;
  scrollAllowed: boolean;
  lastScrollTime: number;
  touchStartY: number;
  isTouchActive: boolean;
}

type Direction = "down" | "up";

const Slider: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const currentSlideRef = useRef<number>(1);
  const animationRefs = useRef<AnimationRefs>({
    isAnimating: false,
    scrollAllowed: true,
    lastScrollTime: 0,
    touchStartY: 0,
    isTouchActive: false,
  });

  const totalSlides = slides.length;

  const createSlideElement = useCallback((slideIndex: number): HTMLDivElement => {
    const slideData: SlideData = slides[slideIndex - 1];
    
    // Create main slide container with padding
    const slide = document.createElement("div");
    slide.className = "fixed inset-0 w-screen h-screen px-8 py-8";
    slide.style.willChange = "transform";

    // Create image container with rounded corners
    const slideImg = document.createElement("div");
    slideImg.className = "absolute inset-8 w-[calc(100vw-4rem)] h-[calc(100vh-4rem)] rounded-2xl overflow-hidden";
    
    // Create image element
    const img = document.createElement("img");
    img.src = slideData.slideImg;
    img.alt = slideData.slideTitle;
    img.className = "w-full h-full object-cover";
    img.style.filter = "blur(1px)"; // Add subtle blur for premium effect
    slideImg.appendChild(img);

    // Create lighter, more premium overlay
    const overlay = document.createElement("div");
    overlay.className = "absolute inset-0";
    overlay.style.background = "linear-gradient(135deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.35) 100%)";
    slideImg.appendChild(overlay);

    // Create header section
    const slideHeader = document.createElement("div");
    slideHeader.className = "absolute bottom-16 left-1/2 transform -translate-x-1/2 w-3/4 px-8 text-center flex flex-col items-center gap-4 z-10 max-lg:top-1/2 max-lg:bottom-auto max-lg:-translate-y-1/2 max-lg:w-[90%]";

    // Create title
    const slideTitle = document.createElement("div");
    slideTitle.className = "slide-title";
    const h1 = document.createElement("h1");
    h1.textContent = slideData.slideTitle;
    h1.className = "text-6xl font-semibold tracking-tight text-white uppercase max-lg:text-3xl max-lg:tracking-normal drop-shadow-lg";
    h1.style.textShadow = "0 4px 8px rgba(0,0,0,0.3)";
    slideTitle.appendChild(h1);

    // Create description
    const slideDescription = document.createElement("div");
    slideDescription.className = "slide-description w-3/5 px-6 text-center mb-4 max-lg:w-full";
    const p = document.createElement("p");
    p.textContent = slideData.slideDescription;
    p.className = "text-sm font-medium tracking-tight text-white uppercase font-mono drop-shadow-md";
    p.style.textShadow = "0 2px 4px rgba(0,0,0,0.4)";
    slideDescription.appendChild(p);

    // Create link with enhanced glassmorphism effect
    const slideLink = document.createElement("div");
    slideLink.className = "slide-link";
    const a = document.createElement("a");
    a.href = slideData.slideUrl;
    a.textContent = "Coming Soon";
    a.className = "text-sm font-medium tracking-wider text-white uppercase font-mono no-underline px-8 py-4 rounded-full backdrop-blur-xl bg-white/15 border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:bg-white/25 hover:shadow-[0_8px_32px_rgba(255,255,255,0.1)] hover:scale-105 transition-all duration-300 ease-out";
    a.style.textShadow = "0 2px 4px rgba(0,0,0,0.3)";
    slideLink.appendChild(a);

    // Append header elements
    slideHeader.appendChild(slideTitle);
    slideHeader.appendChild(slideDescription);
    slideHeader.appendChild(slideLink);

    // Create info section with adjusted positioning for padding
    const slideInfo = document.createElement("div");
    slideInfo.className = "absolute left-12 right-12 bottom-12 flex justify-between items-end";

    // Create tags section
    const slideTags = document.createElement("div");
    slideTags.className = "slide-tags flex flex-col";
    const tagsLabel = document.createElement("p");
    tagsLabel.textContent = "Tags";
    tagsLabel.className = "text-sm font-medium tracking-tight text-white uppercase font-mono mb-4 drop-shadow-md";
    tagsLabel.style.textShadow = "0 2px 4px rgba(0,0,0,0.4)";
    slideTags.appendChild(tagsLabel);

    slideData.slideTags.forEach((tag) => {
      const tagP = document.createElement("p");
      tagP.textContent = tag;
      tagP.className = "text-sm font-medium tracking-tight text-white uppercase font-mono drop-shadow-md";
      tagP.style.textShadow = "0 2px 4px rgba(0,0,0,0.4)";
      slideTags.appendChild(tagP);
    });

    // Create index wrapper
    const slideIndexWrapper = document.createElement("div");
    slideIndexWrapper.className = "slide-index-wrapper flex";
    const slideIndexCopy = document.createElement("p");
    slideIndexCopy.textContent = slideIndex.toString().padStart(2, "0");
    slideIndexCopy.className = "text-sm font-medium tracking-tight text-white uppercase font-mono text-center w-8 drop-shadow-md";
    slideIndexCopy.style.textShadow = "0 2px 4px rgba(0,0,0,0.4)";
    const slideIndexSeparator = document.createElement("p");
    slideIndexSeparator.textContent = "/";
    slideIndexSeparator.className = "text-sm font-medium tracking-tight text-white uppercase font-mono text-center w-8 drop-shadow-md";
    slideIndexSeparator.style.textShadow = "0 2px 4px rgba(0,0,0,0.4)";
    const slidesTotalCount = document.createElement("p");
    slidesTotalCount.textContent = totalSlides.toString().padStart(2, "0");
    slidesTotalCount.className = "text-sm font-medium tracking-tight text-white uppercase font-mono text-center w-8 drop-shadow-md";
    slidesTotalCount.style.textShadow = "0 2px 4px rgba(0,0,0,0.4)";

    slideIndexWrapper.appendChild(slideIndexCopy);
    slideIndexWrapper.appendChild(slideIndexSeparator);
    slideIndexWrapper.appendChild(slidesTotalCount);

    slideInfo.appendChild(slideTags);
    slideInfo.appendChild(slideIndexWrapper);

    // Append all sections to slide
    slide.appendChild(slideImg);
    slide.appendChild(slideHeader);
    slide.appendChild(slideInfo);

    return slide;
  }, [totalSlides]);

  const splitTextElements = useCallback((slide: HTMLElement): void => {
    const slideHeader = slide.querySelector(".slide-title h1") as HTMLElement;
    if (slideHeader) {
      SplitText.create(slideHeader, {
        type: "words",
        wordsClass: "word inline-block relative",
      });
    }

    const slideContent = slide.querySelectorAll("p, a") as NodeListOf<HTMLElement>;
    slideContent.forEach((element) => {
      SplitText.create(element, {
        type: "lines",
        linesClass: "line inline-block relative",
        reduceWhiteSpace: false,
      });
    });
  }, []);

  const animateSlideTransition = useCallback((direction: Direction): void => {
    const refs = animationRefs.current;
    if (refs.isAnimating || !refs.scrollAllowed) return;

    refs.isAnimating = true;
    refs.scrollAllowed = false;

    const slider = sliderRef.current;
    if (!slider) return;

    const currentSlideElement = slider.querySelector(".fixed") as HTMLElement;
    if (!currentSlideElement) return;

    // Update slide index
    if (direction === "down") {
      currentSlideRef.current = currentSlideRef.current === totalSlides ? 1 : currentSlideRef.current + 1;
    } else {
      currentSlideRef.current = currentSlideRef.current === 1 ? totalSlides : currentSlideRef.current - 1;
    }

    // Animation values based on direction
    const exitY = direction === "down" ? "-200vh" : "200vh";
    const entryY = direction === "down" ? "100vh" : "-100vh";
    const entryClipPath = direction === "down" 
      ? "polygon(20% 20%, 80% 20%, 80% 100%, 20% 100%)"
      : "polygon(20% 0%, 80% 0%, 80% 80%, 20% 80%)";

    // Animate current slide out
    gsap.to(currentSlideElement, {
      scale: 0.25,
      opacity: 0,
      rotation: 30,
      y: exitY,
      duration: 2,
      ease: "power4.inOut",
      force3D: true,
      onComplete: () => {
        currentSlideElement.remove();
      },
    });

    // Create and animate new slide in
    setTimeout(() => {
      const newSlide = createSlideElement(currentSlideRef.current);

      // Set initial state for new slide
      gsap.set(newSlide, {
        y: entryY,
        clipPath: entryClipPath,
        force3D: true,
      });

      slider.appendChild(newSlide);
      splitTextElements(newSlide);

      // Get animation elements
      const words = newSlide.querySelectorAll(".word") as NodeListOf<HTMLElement>;
      const lines = newSlide.querySelectorAll(".line") as NodeListOf<HTMLElement>;

      // Set initial state for text elements
      gsap.set([...words, ...lines], {
        y: "100%",
        force3D: true,
      });

      // Animate new slide in
      gsap.to(newSlide, {
        y: 0,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "power4.out",
        force3D: true,
        onStart: () => {
          const tl = gsap.timeline();

          // Animate header words
          const headerWords = newSlide.querySelectorAll(".slide-title .word") as NodeListOf<HTMLElement>;
          tl.to(headerWords, {
            y: "0%",
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
            force3D: true,
          }, 0.75);

          // Animate other text elements
          const tagsLines = newSlide.querySelectorAll(".slide-tags .line") as NodeListOf<HTMLElement>;
          const indexLines = newSlide.querySelectorAll(".slide-index-wrapper .line") as NodeListOf<HTMLElement>;
          const descriptionLines = newSlide.querySelectorAll(".slide-description .line") as NodeListOf<HTMLElement>;

          tl.to(tagsLines, {
            y: "0%",
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
          }, "-=0.75");

          tl.to(indexLines, {
            y: "0%",
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
          }, "<");

          tl.to(descriptionLines, {
            y: "0%",
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
          }, "<");

          const linkLines = newSlide.querySelectorAll(".slide-link .line") as NodeListOf<HTMLElement>;
          tl.to(linkLines, {
            y: "0%",
            duration: 1,
            ease: "power4.out",
          }, "-=1");
        },
        onComplete: () => {
          refs.isAnimating = false;
          setTimeout(() => {
            refs.scrollAllowed = true;
            refs.lastScrollTime = Date.now();
          }, 100);
        },
      });
    }, 750);
  }, [createSlideElement, splitTextElements, totalSlides]);

  const handleScrollInteraction = useCallback((direction: Direction): void => {
    const refs = animationRefs.current;
    const now = Date.now();

    if (refs.isAnimating || !refs.scrollAllowed) return;
    if (now - refs.lastScrollTime < 1000) return;

    refs.lastScrollTime = now;
    animateSlideTransition(direction);
  }, [animateSlideTransition]);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    // Initialize first slide
    const initialSlide = createSlideElement(1);
    slider.appendChild(initialSlide);
    splitTextElements(initialSlide);

    const words = initialSlide.querySelectorAll(".word") as NodeListOf<HTMLElement>;
    const lines = initialSlide.querySelectorAll(".line") as NodeListOf<HTMLElement>;

    gsap.set([...words, ...lines], {
      y: "100%",
      force3D: true,
    });

    gsap.to([...words, ...lines], {
      y: "0%",
      duration: 1,
      ease: "power4.out",
      stagger: 0.1,
      force3D: true,
    });

    // Event handlers
    const handleWheel = (e: WheelEvent): void => {
      e.preventDefault();
      const direction: Direction = e.deltaY > 0 ? "down" : "up";
      handleScrollInteraction(direction);
    };

    const handleTouchStart = (e: TouchEvent): void => {
      const refs = animationRefs.current;
      refs.touchStartY = e.touches[0].clientY;
      refs.isTouchActive = true;
    };

    const handleTouchMove = (e: TouchEvent): void => {
      e.preventDefault();
      const refs = animationRefs.current;
      
      if (!refs.isTouchActive || refs.isAnimating || !refs.scrollAllowed) return;

      const touchCurrentY = e.touches[0].clientY;
      const difference = refs.touchStartY - touchCurrentY;

      if (Math.abs(difference) > 50) {
        refs.isTouchActive = false;
        const direction: Direction = difference > 0 ? "down" : "up";
        handleScrollInteraction(direction);
      }
    };

    const handleTouchEnd = (): void => {
      animationRefs.current.isTouchActive = false;
    };

    // Add event listeners
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);

    // Cleanup
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [createSlideElement, splitTextElements, handleScrollInteraction]);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Logo positioned at top center */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50">
        {/* Replace this div with your logo image */}
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
          <span className="text-black font-bold text-lg">THC</span>
        </div>
        {/* Uncomment and use this when you have your logo image */}
        {/* <img src="/path-to-your-logo.png" alt="Logo" className="h-12 w-auto drop-shadow-lg" /> */}
      </div>

      <div 
        ref={sliderRef} 
        className="relative w-screen h-screen bg-black overflow-hidden"
        role="region"
        aria-label="Interactive slide gallery"
      />
    </div>
  );
};

export default Slider;
