import React, {useRef} from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next-icon.png";
import back_icon from "../../assets/back-icon.png";
import user_1 from "../../assets/user-1.png";
import user_2 from "../../assets/user-2.png";
import user_3 from "../../assets/user-3.png";
import user_4 from "../../assets/user-4.png";



const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

    const slideForward = () => {
        if (tx > -50){
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    const slideBackward = () => {
        if (tx < 0){
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    return (
        <div className="testimonials">
            <img src={next_icon} alt="" className='next-btn' onClick={slideForward}/>
            <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt=""/>
                                <div>
                                    <h3>Emma Thompson</h3>
                                    <span>Edusity, Canada</span>
                                </div>
                            </div>
                            <p>
                                Edusity provided me with an inclusive and inspiring learning environment.
                                The professors are incredibly helpful, and the curriculum is both challenging and rewarding.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt=""/>
                                <div>
                                    <h3>William Jackson</h3>
                                    <span>Edusity, USA</span>
                                </div>
                            </div>
                            <p>
                                Choosing to pursue my degree at Edusity was one of the best decisions
                                i've ever made. The supportive community, state-of-the-art facilities,
                                and commitment to academic excellence have truely exceeded my expectations.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt=""/>
                                <div>
                                    <h3>Sophia Garcia</h3>
                                    <span>Edusity, Spain</span>
                                </div>
                            </div>
                            <p>
                                Studying at Edusity has been a life-changing experience. The friendships I've made,
                                along with the high-quality education, have prepared me well for the future.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt=""/>
                                <div>
                                    <h3>Liam Chen</h3>
                                    <span>Edusity, Australia</span>
                                </div>
                            </div>
                            <p>
                                I’ve grown so much during my time at Edusity — both personally and professionally.
                                The hands-on projects and collaborative culture really set this place apart.
                            </p>
                        </div>
                    </li>
                </ul>
            </div>
        </div>

    )
}

export default Testimonials;