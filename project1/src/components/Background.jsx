import React from "react";
import video1 from "../assets/video1.mp4";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import "./background.css"
const Background = ({ playStatus, heroCount }) => {
  if (playStatus) {
    return (
      <video
        className="background fade-in "
        autoPlay
        loop
        muted
        src={video1}
      ></video>
    );
  } else if (heroCount === 0) {
    return (
      <img
        className="background "
        src={image1}
        alt="image1"
      />
    );
  } else if (heroCount === 1) {
    return (
      <img
        className=" background "
        src={image2}
        alt="image1"
      />
    );
  } else if (heroCount === 2) {
    return (
      <img
        className=" background"
        src={image3}
        alt="image1"
      />
    );
  }
};

export default Background;
