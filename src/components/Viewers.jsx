import styled from "styled-components";

export default function Viewers() {

    const viewersImg = [
        {src: '/images/viewers-disney.png', vid: '/videos/disney-video.mp4', alt:'disney'},
        {src: '/images/viewers-pixar.png', vid: '/videos/pixar-video.mp4', alt:'pixar'},
        {src: '/images/viewers-marvel.png', vid: '/videos/marvel-video.mp4', alt:'marvel'},
        {src: '/images/viewers-starwars.png', vid: '/videos/starwars-video.mp4', alt:'starwars'},
        {src: '/images/viewers-national.png', vid: '/videos/national-video.mp4', alt:'national'}
    ];

    return (
        <Container>
            {viewersImg.map((srcObj, index) => (
                <Wrap key={index}>
                    <img src={srcObj.src} alt={srcObj.alt} />
                    <video autoPlay loop playsInline muted>
                        <source src={srcObj.vid} type="video/mp4" />
                    </video>
                </Wrap>
            ))}
        </Container>
    );
}

const Container = styled.div`
    margin-top: 30px;
    padding: 30px 0px 26px;
    display: grid;
    grid-gap: 25px;
    grid-template-columns: repeat(5, minmax(0, 1fr));

    @media (max-width: 768px) {
        grid-template-columns: repeat(1, minmax(0, 1fr));
    }
`;

const Wrap = styled.div`
    padding-top: 56.25%;
    border-radius: 10px;
    box-shadow: rgb(0 0 0 / 69%) 0px 26px 30px -10px, rgb(0 0 0 / 73%) 0px 16px 10px -10px;
    cursor: pointer;
    overflow: hidden;
    position: relative;
    transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
    border: 3px solid rgba(249, 249, 249, 0.1);

    img {
        inset: 0px;
        display: block;
        height: 100%;
        object-fit: cover;
        opacity: 1;
        position: absolute;
        transition: opacity 500ms ease-in-out 0s;
        width: 100%;
        z-index: 1;
        top: 0;
    }

    video {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        transition: opacity 0.5s ease-in-out;
        z-index: 0;
        pointer-events: none;
    }

    &:hover {
        box-shadow: rgb(0 0 0 / 80%) 0px 40px 58px -16px, rgb(0 0 0 / 72%) 0px 30px 22px -10px;
        transform: scale(1.05);
        border-color: rgba(249, 249, 249, 0.8);

        video {
            opacity: 1;
        }
    }
`;
