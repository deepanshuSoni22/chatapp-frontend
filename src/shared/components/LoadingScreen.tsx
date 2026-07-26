import { useEffect, useRef } from "react";
import { DotLottie } from "@lottiefiles/dotlottie-web";

const loadingAnimationSrc = new URL(
    "../../../count-animation.lottie",
    import.meta.url
).href;

type LoadingScreenProps = {
    label?: string;
    inline?: boolean;
    className?: string;
};

export function LoadingScreen({
    label = "Loading...",
    inline = false,
    className
}: LoadingScreenProps) {

    const canvasRef =
        useRef<HTMLCanvasElement | null>(null);
    const dotLottieRef =
        useRef<DotLottie | null>(null);

    useEffect(() => {

        const canvas = canvasRef.current;

        if (!canvas) {
            return;
        }

        const size = inline ? 112 : 180;
        const devicePixelRatio = window.devicePixelRatio || 1;

        canvas.width = Math.round(size * devicePixelRatio);
        canvas.height = Math.round(size * devicePixelRatio);
        canvas.style.width = `${size}px`;
        canvas.style.height = `${size}px`;

        const dotLottie = new DotLottie({
            canvas,
            src: loadingAnimationSrc,
            autoplay: true,
            loop: true
        });

        dotLottieRef.current = dotLottie;

        return () => {
            dotLottieRef.current?.destroy();
            dotLottieRef.current = null;
        };
    }, [inline]);

    return (
        <div
            className={[
                "loading-screen",
                inline ? "loading-screen--inline" : "loading-screen--full",
                className
            ]
                .filter(Boolean)
                .join(" ")}
        >
            <div className="loading-screen__panel">
                <canvas
                    ref={canvasRef}
                    className="loading-screen__canvas"
                    aria-hidden="true"
                />
                <p className="loading-screen__label mb-0">
                    {label}
                </p>
            </div>
        </div>
    );
}
