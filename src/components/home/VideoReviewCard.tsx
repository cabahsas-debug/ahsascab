'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import type { VideoReview } from '@/data/home-content';

/** Shows a lazy preview image; the video itself loads only after the visitor presses play. */
export default function VideoReviewCard({ review }: { review: VideoReview }) {
    const [playing, setPlaying] = useState(false);
    const caption = review.name ? `${review.name}${review.place ? `, ${review.place}` : ''}` : 'Ahsas Cab passenger';

    return (
        <figure className="overflow-hidden rounded-[15px] border border-slate-200 bg-slate-900 shadow-sm">
            <div className="relative aspect-[9/16] w-full">
                {playing ? (
                    <video
                        src={review.src}
                        poster={review.poster}
                        controls
                        autoPlay
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                ) : (
                    <button
                        type="button"
                        onClick={() => setPlaying(true)}
                        className="group absolute inset-0 h-full w-full"
                        aria-label={`Play video review from ${caption}`}
                    >
                        <Image
                            src={review.poster}
                            alt={`Video review from ${caption}`}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 100vw, 25vw"
                            className="object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/30">
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-secondary shadow-lg transition group-hover:scale-105">
                                <Play className="ml-1 h-7 w-7 fill-current" aria-hidden />
                            </span>
                        </span>
                    </button>
                )}
            </div>
            <figcaption className="bg-white px-4 py-3 text-sm font-semibold text-slate-700">
                {caption} <span className="font-normal text-slate-500">· {review.durationLabel}</span>
            </figcaption>
        </figure>
    );
}
