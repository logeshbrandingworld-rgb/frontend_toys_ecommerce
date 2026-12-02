"use client";
import { useEffect, useRef, useState } from "react";
import ToyImage from "./ToyImage";
import { getYouTubeId } from "@/lib/youtube";

export default function Gallery({ images, video, youtubeUrl, name }) {
  const [i, setI] = useState(0); const [box, setBox] = useState(false); const [zoomed, setZoomed] = useState(false); const [activeMedia, setActiveMedia] = useState("image"); const sx = useRef(0); const suppressClickUntil = useRef(0);
  const n = images.length;
  const youtubeId = getYouTubeId(youtubeUrl);
  const imageThumbsBeforeVideo = images.slice(0, youtubeId ? 2 : images.length);
  const imageThumbsAfterVideo = youtubeId ? images.slice(2) : [];
  useEffect(() => { setI(0); setActiveMedia("image"); }, [images, youtubeUrl, video]);
  const showImage = (direction) => {
    if (!n) return;
    setI((x) => (x + direction + n) % n);
    setActiveMedia("image");
    setZoomed(false);
  };
  const showAdjacentMedia = (direction) => {
    const imageCountBeforeVideo = Math.min(2, n);
    const videoCount = Number(!!youtubeId) + Number(!!video);
    const mediaCount = n + videoCount;
    if (!mediaCount) return;
    const currentPosition = activeMedia === "youtube"
      ? imageCountBeforeVideo
      : imageCountBeforeVideo + Number(!!youtubeId);
    const nextPosition = (currentPosition + direction + mediaCount) % mediaCount;
    if (youtubeId && nextPosition === imageCountBeforeVideo) {
      setActiveMedia("youtube");
    } else if (video && nextPosition === imageCountBeforeVideo + Number(!!youtubeId)) {
      setActiveMedia("file");
    } else {
      const imageIndex = nextPosition < imageCountBeforeVideo
        ? nextPosition
        : nextPosition - videoCount;
      setI(imageIndex);
      setActiveMedia("image");
    }
    setZoomed(false);
  };
  useEffect(() => {
    if (!box) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setBox(false);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const direction = e.key === "ArrowRight" ? 1 : -1;
        if (n) {
          setI((x) => (x + direction + n) % n);
          setActiveMedia("image");
          setZoomed(false);
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [box, n]);
  const selectImageByClick = (e) => {
    if (Date.now() < suppressClickUntil.current) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const clickedRight = e.detail === 0 || e.clientX - bounds.left >= bounds.width / 2;
    showImage(clickedRight ? 1 : -1);
  };
  const swipe = (e) => {
    const d = e.changedTouches[0].clientX - sx.current;
    if (Math.abs(d) > 40) {
      suppressClickUntil.current = Date.now() + 500;
      showImage(d < 0 ? 1 : -1);
    }
  };
  return (
    <div className="gallery">
      <div className="gmain" onTouchStart={(e) => (sx.current = e.touches[0].clientX)} onTouchEnd={swipe}>
        {activeMedia === "youtube" && youtubeId ? <iframe className="gallery-video" src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&controls=0&rel=0&playsinline=1`} title={`${name} YouTube video`} allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> :
          activeMedia === "file" && video ? <video src={video} controls autoPlay className="pimg" /> :
          <button className="zoom" onClick={selectImageByClick} onKeyDown={(e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); showImage(-1); }
            if (e.key === "ArrowRight") { e.preventDefault(); showImage(1); }
          }} aria-label={`${name} image ${i + 1} of ${n}. Click the left side for the previous image or the right side for the next image.`}>
            <ToyImage item={images[i]} alt={`${name} – ${images[i].label}`} lazy={false} />
            <span className="gallery-nav-indicator prev" aria-hidden="true">‹</span>
            <span className="gallery-nav-indicator next" aria-hidden="true">›</span>
          </button>}
        {activeMedia !== "image" && <>
          <button className="gallery-video-nav prev" onClick={() => showAdjacentMedia(-1)} aria-label="Previous product image">‹</button>
          <button className="gallery-video-nav next" onClick={() => showAdjacentMedia(1)} aria-label="Next product image">›</button>
        </>}
        {activeMedia === "image" && <button className="gallery-zoom-open" onClick={() => { setZoomed(false); setBox(true); }} aria-label="Open product image zoom">⤢ Zoom</button>}
      </div>
      <ul className="thumbs" aria-label="Product images">
        {imageThumbsBeforeVideo.map((im, k) => <li key={k}><button className={k === i && activeMedia === "image" ? "on" : ""} onClick={() => { setI(k); setActiveMedia("image"); }} aria-label={`View image ${k + 1}: ${im.label}`} aria-current={k === i && activeMedia === "image"}><ToyImage item={im} alt="" /></button></li>)}
        {youtubeId && <li><button className={`video-thumb ${activeMedia === "youtube" ? "on" : ""}`} onClick={() => setActiveMedia("youtube")} aria-label="Play product video" aria-current={activeMedia === "youtube"}><img src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`} alt="" aria-hidden="true" loading="lazy" /><span aria-hidden="true">▶</span></button></li>}
        {video && <li><button className={activeMedia === "file" ? "on" : ""} onClick={() => setActiveMedia("file")} aria-label="Play product video">▶</button></li>}
        {imageThumbsAfterVideo.map((im, k) => <li key={k + imageThumbsBeforeVideo.length}><button className={k + imageThumbsBeforeVideo.length === i && activeMedia === "image" ? "on" : ""} onClick={() => { setI(k + imageThumbsBeforeVideo.length); setActiveMedia("image"); }} aria-label={`View image ${k + imageThumbsBeforeVideo.length + 1}: ${im.label}`} aria-current={k + imageThumbsBeforeVideo.length === i && activeMedia === "image"}><ToyImage item={im} alt="" /></button></li>)}
      </ul>
      {box && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} image viewer`} onClick={() => setBox(false)}>
        <div className="lbcontrols" onClick={(e) => e.stopPropagation()}>
          <button className="iconbtn round" onClick={() => setZoomed((value) => !value)} aria-label={zoomed ? "Zoom out" : "Zoom in"}>{zoomed ? "−" : "+"}</button>
          <button className="iconbtn round" onClick={() => setBox(false)} aria-label="Close image viewer" autoFocus>×</button>
        </div>
        <button className="iconbtn round lbprev" onClick={(e) => { e.stopPropagation(); showImage(-1); }} aria-label="Previous image">‹</button>
        <div className={`lbimg ${zoomed ? "zoomed" : ""}`} onClick={(e) => e.stopPropagation()}><ToyImage item={images[i]} alt={`${name} – ${images[i].label}`} lazy={false} /></div>
        <button className="iconbtn round lbnext" onClick={(e) => { e.stopPropagation(); showImage(1); }} aria-label="Next image">›</button>
      </div>}
    </div>
  );
}
