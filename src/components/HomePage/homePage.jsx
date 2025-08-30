import React from 'react';
import Asset6 from '../../assets/images/Page 01/Asset 6.png';
import Asset2 from '../../assets/images/Page 01/Asset 2.png';
import './homePage.css';
import { useNavigate } from 'react-router-dom';

export default function homePage() {
  const navigate = useNavigate();
  return (
    <div>
      <img src={Asset6} alt="BG"  className='homeBG'/>
      <div>
        <button className='startBtnContainer' onClick={() => {
          navigate('/appsystem');
        }}>
          <img src={Asset2} alt="Start" className='startBtn'/>
        </button>
      </div>
    </div>
  );
}