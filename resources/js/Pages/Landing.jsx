import { useEffect, useRef, useState } from "react";
import "./Landing.css";
import FullWidthLayout from "@/Layouts/FullWidthLayout";

export default function Landing() {
    const cardImages = [
        "/images/spirited_away_5.jpg",
        "/images/spirited_away_6.jpg",
        "/images/castle_in_the_sky_2.jpg",
        "/images/howls_moving_castle_2.jpg",
        "/images/howls_moving_castle_4.jpg",
        "/images/totoro_1.jpg",
        "/images/totoro_2.jpg",
        "/images/totoro_5.jpg",
        "/images/grave_of_fireflies_2.jpg",
        "/images/grave_of_fireflies_4.jpg",
    ];

    const quantity = cardImages.length;
    const innerRef = useRef(null);

    const angle = useRef(0);
    const autoSpeed = 0.15;

    const velocity = useRef(0);
    const momentumActive = useRef(false);

    const isDragging = useRef(false);
    const lastX = useRef(0);

    const animationFrame = useRef(null);

    const isAutoAligning = useRef(false);
    const targetAngle = useRef(0);
    const clickedImage = useRef(null);

    const [modalImg, setModalImg] = useState(null);

    const applyRotation = () => {
        if (innerRef.current) {
            innerRef.current.style.transform = `rotateY(${angle.current}deg)`;
        }
    };

    const autoAlignLoop = () => {
        if (!isAutoAligning.current) return;

        const diff = targetAngle.current - angle.current;
        angle.current += diff * 0.08;
        applyRotation();

        if (Math.abs(diff) < 0.5) {
            isAutoAligning.current = false;
            setModalImg(clickedImage.current);
            animationFrame.current = requestAnimationFrame(autoRotate);
            return;
        }

        animationFrame.current = requestAnimationFrame(autoAlignLoop);
    };

    const momentumLoop = () => {
        if (!momentumActive.current) return;

        angle.current += velocity.current;
        applyRotation();

        velocity.current *= 0.92;

        if (Math.abs(velocity.current) < 0.002) {
            momentumActive.current = false;
            animationFrame.current = requestAnimationFrame(autoRotate);
            return;
        }

        animationFrame.current = requestAnimationFrame(momentumLoop);
    };

    const autoRotate = () => {
        if (!momentumActive.current && !isDragging.current && !isAutoAligning.current) {
            angle.current += autoSpeed;
            applyRotation();
        }
        animationFrame.current = requestAnimationFrame(autoRotate);
    };

    useEffect(() => {
        animationFrame.current = requestAnimationFrame(autoRotate);
        return () => cancelAnimationFrame(animationFrame.current);
    }, []);

    const startDrag = (x) => {
        if (isAutoAligning.current) return;

        isDragging.current = true;
        momentumActive.current = false;
        lastX.current = x;

        cancelAnimationFrame(animationFrame.current);
    };

    const dragMove = (x) => {
        if (!isDragging.current) return;

        const delta = x - lastX.current;
        lastX.current = x;

        angle.current += delta * 0.4;
        applyRotation();

        velocity.current = delta * 0.4;
    };

    const endDrag = () => {
        if (!isDragging.current) return;

        isDragging.current = false;
        momentumActive.current = true;
        animationFrame.current = requestAnimationFrame(momentumLoop);
    };

    const onCardClick = (index, src) => {
        clickedImage.current = src;

        const anglePerCard = 360 / quantity;
        const desiredAngle = -index * anglePerCard;

        targetAngle.current = desiredAngle;

        isAutoAligning.current = true;
        isDragging.current = false;
        momentumActive.current = false;

        cancelAnimationFrame(animationFrame.current);
        animationFrame.current = requestAnimationFrame(autoAlignLoop);
    };

    return (
        <FullWidthLayout>
            <div className="landing-container">

                {/* HEADER */}
                <header className="site-header">
                    <div className="logo-text">Studio Ghibli</div>
                </header>

                {/* HERO */}
                <main className="hero">
                    <h1 className="hero-title">Welcome to Studio Ghibli Explorer</h1>
                    <p className="hero-desc">
                        Explore the world of Studio Ghibli. Experience magic and wonder.
                    </p>
                    <button className="get-started">Get Started</button>
                </main>

                {/* 3D CAROUSEL */}
                <div className="carousel-area">
                    <div
                        className="wrapper"
                        onMouseDown={(e) => startDrag(e.clientX)}
                        onMouseMove={(e) => dragMove(e.clientX)}
                        onMouseUp={endDrag}
                        onMouseLeave={endDrag}
                        onTouchStart={(e) => startDrag(e.touches[0].clientX)}
                        onTouchMove={(e) => dragMove(e.touches[0].clientX)}
                        onTouchEnd={endDrag}
                    >
                        <div
                            className="inner"
                            ref={innerRef}
                            style={{ "--quantity": quantity }}
                        >
                            {cardImages.map((src, index) => (
                                <div
                                    key={index}
                                    className="card"
                                    style={{
                                        "--index": index,
                                        backgroundImage: `url(${src})`,
                                    }}
                                    onClick={() => onCardClick(index, src)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* MODAL */}
                {modalImg && (
                    <div className="modal" onClick={() => setModalImg(null)}>
                        <span className="close">&times;</span>
                        <img src={modalImg} className="modal-img" />
                    </div>
                )}
            </div>
        </FullWidthLayout>
    );
}
