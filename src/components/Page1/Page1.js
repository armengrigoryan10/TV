import React, { useState, useEffect } from 'react';
import data from '../../data.json';
import './Page1.css';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Page1 = () => {

    const getYouTubeId = (url) => {
        const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return match && match[2].length === 11 ? match[2] : null;
    };


    const [featured, setFeatured] = useState(data.Featured);
    const [trending, setTrending] = useState([]);
    const [showVideo, setShowVideo] = useState(false);

    useEffect(() => {
        const seen = JSON.parse(sessionStorage.getItem('seenVideos') || '[]');
        const sorted = [...data.TendingNow].sort((a, b) => {
            const aIndex = seen.indexOf(a.Id);
            const bIndex = seen.indexOf(b.Id);
            if(aIndex === -1 && bIndex === -1) return new Date(b.Date) - new Date(a.Date);
            if(aIndex === -1) return 1;
            if(bIndex === -1) return -1;
            return aIndex - bIndex;
        });
        setTrending(sorted.slice(0,50));
    }, []);

    const settings = {
        infinite: false,
        speed: 500,
        slidesToShow: 8,
        slidesToScroll: 1,
        arrows: true
    };

    const formatDuration = (sec) => {
        const h = Math.floor(sec / 3600);
        const m = Math.floor((sec % 3600) / 60);
        return `${h}h ${m}m`;
    };

    const handleClick = (item) => {
        setFeatured(item);
        setShowVideo(false);
        const seen = JSON.parse(sessionStorage.getItem('seenVideos') || '[]');
        const newSeen = [item.Id, ...seen.filter(id => id !== item.Id)];
        sessionStorage.setItem('seenVideos', JSON.stringify(newSeen));
        setTimeout(() => setShowVideo(true), 2000);
    };

    return (
        <div
            className="featured"
            style={{backgroundImage: showVideo ? 'none' : `url(/${featured.CoverImage})`}}
        >
            <div className="parent_featured_overlay">
                <div className="featured_overlay">
                    <span className="featured_category">{featured.Category}</span>
                    <img src={`/${featured.TitleImage}`} alt={featured.Title}/>
                    <div className="featured_info">
                        <span>{featured.ReleaseYear}</span>
                        <span>{featured.MpaRating}</span>
                        <span>{formatDuration(featured.Duration)}</span>
                    </div>
                    <p className="featured_desc">{featured.Description}</p>
                    <div className="featured_buttons">
                        <button className="btn_play">▶ Play</button>
                        <button className="btn_info">More Info</button>
                    </div>
                </div>
            </div>

            {showVideo && (
                <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${getYouTubeId(featured.VideoUrl)}?autoplay=1&mute=1&loop=1&playlist=${getYouTubeId(featured.VideoUrl)}&controls=0&modestbranding=1&rel=0&showinfo=0`}
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: -1,
                        pointerEvents: 'none'
                    }}
                />

            )}


            <div className="parent-trending_slider">
                <div className={'trending_slider'}>
                    <Slider key={trending.length} {...settings}>
                        {trending.map(item => (
                            <div key={item.Id} onClick={() => handleClick(item)}>
                                <img src={`/${item.CoverImage}`} alt={item.Title}/>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Page1;
