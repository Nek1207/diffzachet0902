import dog from "./../assets/img/Img.png";
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Hero = () => {
    return (
        <section className="hero">
                    <Swiper
                        spaceBetween={50}
                        slidesPerView={1}
                        onSlideChange={() => console.log('slide change')}
                        onSwiper={(swiper) => console.log(swiper)}>
                        <SwiperSlide>
                            <div className="container">
                                <div className="hero__inner">
                                    <div className="hero__image">
                                        <img src={dog} alt="Dog" />
                                    </div>
                                    <div className="hero__content">
                                        <span className="hero__label">1. SAVE 10 - 20% OFF</span>
                                        <h1 className="hero__title">
                                        1. Best Destination <br />
                                        For <span>Your Pets</span>
                                        </h1>
                                        <button className="btn">SHOP NOW →</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="container">
                                <div className="hero__inner">
                                    <div className="hero__image">
                                        <img src={dog} alt="Dog" />
                                    </div>
                                    <div className="hero__content">
                                        <span className="hero__label">2. SAVE 10 - 20% OFF</span>
                                        <h1 className="hero__title">
                                        2. Best Destination <br />
                                        For <span>Your Pets</span>
                                        </h1>
                                        <button className="btn">SHOP NOW →</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="container">
                                <div className="hero__inner">
                                    <div className="hero__image">
                                        <img src={dog} alt="Dog" />
                                    </div>
                                    <div className="hero__content">
                                        <span className="hero__label">3. SAVE 10 - 20% OFF</span>
                                        <h1 className="hero__title">
                                        3. Best Destination <br />
                                        For <span>Your Pets</span>
                                        </h1>
                                        <button className="btn">SHOP NOW →</button>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>

                
        </section>
    );
}
 
export default Hero;