'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export interface CarouselSlide {
    imageUrl: string;
    title?: string;
    description?: string;
    link?: string;
}

interface CarouselProps {
    slides: CarouselSlide[];
    autoPlayInterval?: number; // in milliseconds, default 5000
    height?: string; // Tailwind height class
}

export function Carousel({ slides, autoPlayInterval = 5000, height = 'h-96' }: CarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [mounted, setMounted] = useState(false);

    // Fix hydration error by only enabling hover effects after mount
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!isAutoPlaying || slides.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [currentIndex, isAutoPlaying, slides.length, autoPlayInterval]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
        // Resume autoplay after 10 seconds
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
        setIsAutoPlaying(false);
        setTimeout(() => setIsAutoPlaying(true), 10000);
    };

    if (slides.length === 0) {
        return (
            <div className={`${height} bg-gray-200 flex items-center justify-center text-gray-500`}>
                No slides available
            </div>
        );
    }

    const currentSlide = slides[currentIndex];

    return (
        <div className={`relative ${height} overflow-hidden group`}>
            {/* Slide Image */}
            <div className="relative w-full h-full">
                <Image
                    src={currentSlide.imageUrl}
                    alt={currentSlide.title || `Slide ${currentIndex + 1}`}
                    fill
                    className="object-cover"
                    quality={95}
                    priority={currentIndex === 0}
                    sizes="100vw"
                />
            </div>

            {/* Navigation Arrows */}
            {slides.length > 1 && (
                <>
                    <button
                        onClick={goToPrevious}
                        className={`absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all ${mounted ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
                        aria-label="Previous slide"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={goToNext}
                        className={`absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all ${mounted ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}
                        aria-label="Next slide"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </>
            )}

            {/* Dots Navigation */}
            {slides.length > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all ${index === currentIndex
                                ? 'bg-white w-8'
                                : 'bg-white/50 hover:bg-white/75'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
