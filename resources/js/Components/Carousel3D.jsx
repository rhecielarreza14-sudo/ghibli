export default function Carousel3D() {
    const images = [
        "/images/castle_in_the_sky_2.jpg",
        "/images/grave_of_fireflies_2.jpg",
        "/images/grave_of_fireflies_4.jpg",
        "/images/howls_moving_castle_2.jpg",
        "/images/howls_moving_castle_4.jpg",
        "/images/spirited_away_5.jpg",
        "/images/spirited_away_6.jpg",
        "/images/totoro_1.jpg",
        "/images/totoro_2.jpg",
        "/images/totoro_5.jpg",
    ];

    const radius = 360;
    const angleStep = 360 / images.length;

    return (
        <div className="carousel-wrapper">
            <div className="carousel-3d">
                {images.map((src, i) => (
                    <img
                        key={i}
                        src={src}
                        style={{
                            transform: `
                                translate(-50%, -50%)
                                rotateY(${i * angleStep}deg)
                                translateZ(${radius}px)
                            `
                        }}
                    />
                ))}
            </div>
        </div>
    );
}