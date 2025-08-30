import React,{useState} from 'react'
import Asset35 from '../../../assets/images/Page 04/Asset 35.png';
import Asset28 from '../../../assets/images/Page 04/Asset 28.png';
import Asser30 from '../../../assets/images/Page 04/Asset 30.png';
import Button21 from '../../../assets/images/Page 04/Button2-1.png';
import Button22 from '../../../assets/images/Page 04/Button2-2.png';
import Asset31 from '../../../assets/images/Page 04/Asset 31.png';
import home from '../../../assets/images/Page 03/home.png';
import Return from '../../../assets/images/Page 03/return.png';
import './button2.css';
import { useNavigate } from 'react-router-dom';

export default function button2() {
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
        <img src={Asset35} alt="Btn2BG" className='btn2BG' />
        <div className='logoContainer2'>
            <img src={Asset28} alt="Logo2" className='logoImg2'/>
        </div>
        <div className='head2Container'>
            <img src={Asser30} alt="Text2" className='head2Img'/>
        </div>
        <div className='allBtnsContainer2'>
            <div className='btn2Container'>
                <button className='btn2'onClick={() => playVideo('/videos/button2/video1/video.mp4')}>
                    <img src={Button22} alt="Btn2-2" className='btn2Img'/>
                </button>
                <button className='btn2' onClick={() => playVideo('/videos/button2/video2/video.mp4')}>
                    <img src={Button21} alt="Btn2-1" className='btn2Img'/>
                </button>
            </div>
            <div className='btn2Container2'>
                <button className='btn2' onClick={() => playVideo('/videos/button2/video3/video.mp4')}>
                    <img src={Asset31} alt="Btn2-3" className='btn2Img'/>
                </button>
            </div>
        </div>

          {/* Video Player */}
      {videoSrc && (
        <div className="videoContainer">
            <button className="closeBtn" onClick={closeVideo}>✖</button>
          <video width="800" height="450"  autoPlay>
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
  )
}