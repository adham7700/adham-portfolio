import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

function ImageLightbox({ projectTitle, images, activeIndex, onClose, onChangeIndex }) {
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") {
                onChangeIndex((activeIndex + 1) % images.length);
            }
            if (e.key === "ArrowLeft") {
                onChangeIndex((activeIndex - 1 + images.length) % images.length);
            }
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKey);
        };
    }, [activeIndex, images.length, onChangeIndex, onClose]);

    const current = images[activeIndex];
    if (!current) return null;

    return (
        <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} image preview`}
            onClick={onClose}
        >
            <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="lightbox-header">
                    <div>
                        <span className="lightbox-kicker">
                            {projectTitle} · {current.label} ({activeIndex + 1}/{images.length})
                        </span>
                    </div>
                    <button
                        type="button"
                        className="lightbox-close"
                        aria-label="Close preview"
                        onClick={onClose}
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="lightbox-stage">
                    {images.length > 1 && (
                        <button
                            type="button"
                            className="lightbox-nav prev"
                            aria-label="Previous screenshot"
                            onClick={() =>
                                onChangeIndex((activeIndex - 1 + images.length) % images.length)
                            }
                        >
                            <ChevronLeft size={22} />
                        </button>
                    )}

                    <img
                        src={current.src}
                        alt={current.alt}
                        className="lightbox-img"
                    />

                    {images.length > 1 && (
                        <button
                            type="button"
                            className="lightbox-nav next"
                            aria-label="Next screenshot"
                            onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                        >
                            <ChevronRight size={22} />
                        </button>
                    )}
                </div>

                <div className="lightbox-caption">
                    <p>{current.caption}</p>
                </div>
            </div>
        </div>
    );
}

export default ImageLightbox;
