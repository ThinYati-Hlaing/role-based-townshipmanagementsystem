import { Navigation, Pagination, Scrollbar } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
export default function AnnouncementPage() {
  return (
    <div>
      <h4>Announcement</h4>
      <div className=" bg-red-100">
        <Swiper
          // install Swiper modules
          modules={[Navigation, Pagination, Scrollbar]}
          spaceBetween={50}
          slidesPerView={3}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          onSwiper={(swiper) => console.log(swiper)}
          onSlideChange={() => console.log("slide change")}
          className=" h-96"
        >
          <SwiperSlide>
            <div>
              <img src="../../assets/img/nophoto.jpg" alt="" />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <SwiperSlide>
              <div>
                <img src="../../assets/img/nophoto.jpg" alt="" />
              </div>
            </SwiperSlide>
          </SwiperSlide>
          <SwiperSlide>
            <SwiperSlide>
              <div>
                <img src="../../assets/img/nophoto.jpg" alt="" />
              </div>
            </SwiperSlide>
          </SwiperSlide>
          <SwiperSlide>
            <SwiperSlide>
              <div>
                <img src="../../assets/img/nophoto.jpg" alt="" />
              </div>
            </SwiperSlide>
          </SwiperSlide>
          <SwiperSlide>
            <SwiperSlide>
              <div>
                <img src="../../assets/img/nophoto.jpg" alt="" />
              </div>
            </SwiperSlide>
          </SwiperSlide>
          <SwiperSlide>
            <SwiperSlide>
              <div>
                <img src="../../assets/img/nophoto.jpg" alt="" />
              </div>
            </SwiperSlide>
          </SwiperSlide>
          <SwiperSlide>
            <SwiperSlide>
              <div>
                <img src="../../assets/img/nophoto.jpg" alt="" />
              </div>
            </SwiperSlide>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
}
