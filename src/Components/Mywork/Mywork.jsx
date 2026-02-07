import React from 'react'
import './Mywork.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data.js'
import arrow_icon from '../../assets/arrow_icon.svg'

const Mywork = () => {
  return (
    <div id='work' className='mywork'>
        <div className="mywork-title">
            <h1>My work</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="mywork-container">
            {
                mywork_data.map((work,index)=>{
                    return <div key={index} className='mywork-format'>
                        <img src={work.w_img} key={index} alt="" width={200} />
                    </div>
                })
            }
            <div className="mywork-showmore">
                <p>Show more</p>
                <img src={arrow_icon} alt=""  />
            </div>

        </div>
      
    </div>
  )
}

export default Mywork
