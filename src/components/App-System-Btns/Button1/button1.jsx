import React ,{useState} from 'react'
import asset27 from '../../../assets/images/Page 03/Asset 27.png';
import Asset22 from '../../../assets/images/Page 03/Asset 22.png';
import button1Img from '../../../assets/images/Page 03/button1.png';
import button2 from '../../../assets/images/Page 03/button2.png';
import button3 from '../../../assets/images/Page 03/button3.png';
import button4 from '../../../assets/images/Page 03/button4.png';
import Asset24 from '../../../assets/images/Page 03/Asset 24.png';
import home from '../../../assets/images/Page 03/home.png';
import Return from '../../../assets/images/Page 03/return.png';
import './button1.css';
import { useNavigate } from 'react-router-dom';

export default function button1() {
  const navigate = useNavigate();
   const [videoSrc, setVideoSrc] = useState(null);

  const playVideo = (path) => {
    setVideoSrc(path);
  };

   const closeVideo = () => {
    setVideoSrc(null);
  };
  return (
    <div>
        <img src={asset27} alt="BG" className='btn1BG'/>
        <div className='logoContainer1'>
            <img src={Asset24} alt="Logo" className='logoImg1'/>
        </div>
        <div className='head1Container'>
            <img src={Asset22} alt="Head" className='head1Img'/>
        </div>

        <div className='allBtnContainer'>
        <div className='btnContainer'>
            <button className='btn1' onClick={() => playVideo('/videos/button1/video1/video.mp4')}>
                <img src={button2} alt="" className='btn1Img1'/>
            </button>

            <button className='btn1' onClick={() => playVideo('/videos/button1/video2/video.mp4')}>
                <img src={button1Img} alt="" className='btn1Img1'/>
            </button>
        </div>
        <div className="btnContainer2">
            <button className='btn1' onClick={() => playVideo('/videos/button1/video3/video.mp4')}>
                <img src={button4} alt="" className='btn1Img1'/>
            </button>
            <button className='btn1' onClick={() => playVideo('/videos/button1/video4/video.mp4')}>
                <img src={button3} alt="" className='btn1Img1'/>
            </button>
        </div>

        {/* Video Player */}
      {videoSrc && (
        <div className={`videoContainer ${videoSrc ? 'open' : ''}`}>
  <button className="closeBtn" onClick={closeVideo}>✖</button>
  <video width="800" height="450" autoPlay>
    <source src={videoSrc} type="video/mp4" />
    Your browser does not support the video tag.
  </video>
</div>

      )}

        <div className='bottomBtnContainer'>
          <button className='homeBtn1' onClick={()=>{
                navigate('/homepage');
            }}>
                <img src={home} alt="Home" className='homeImg'/>
            </button>
            <button className='returnBtn' onClick={()=>{
                navigate('/appsystem');
            }}>
                <img src={Return} alt="Return" className='returnImg'/>
            </button>
            
        </div>
        </div>
    </div>
  )
}