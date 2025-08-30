import React from 'react';
import Asset13 from '../../assets/images/Page 02/Asset 13.png';
import Asset12 from '../../assets/images/Page 02/Asset 12.png';
import Asset11 from '../../assets/images/Page 02/Asset 11.png';
import Asset8 from '../../assets/images/Page 02/Asset 8.png';
import Asset7 from '../../assets/images/Page 02/Asset 7.png';

import './appSystem.css';
import { useNavigate } from 'react-router-dom';

export default function appSystem() {
    const navigate = useNavigate();
  return (
    <div>
        <img src={Asset13} alt="App System" className='appSystemBG'/>
        <div className='logoContainer'>
            <img src={Asset12} alt="Logo" className='logoImg'/>
        </div>
        <div className='btnContainer'>
            <button className='appBtn' onClick={() => {
                navigate('/button2');
            }}>
                <img src={Asset11} alt="Btn1" className='btnImg'/>
            </button>

            <button className='appBtn' onClick={() => {
                navigate('/button1');
            }}>
                <img src={Asset8} alt="Btn2" className='btnImg'/>
            </button>
            </div>

            <button className='homeBtn' onClick={() => {
                navigate('/homepage');
            }}>
                <img src={Asset7} alt="Home" className='homeBtnImg'/>
            </button>
    </div>
  );
}