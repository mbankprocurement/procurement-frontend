import Youtube from "react-youtube";
import { Row, Col } from "antd";
import { useInView } from "framer-motion";
import { useRef } from "react";

const AnimatedCard = ({ children }) => {
  const ref = useRef();
  const isInView = useInView(ref, { once: true });

  return (
    <div
      className="relative flex h-full w-full flex-col border bg-white p-6 pb-16"
      ref={ref}
      style={{
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.8s",
        transform: isInView ? "none" : "translateX(-200px)",
      }}
    >
      {children}
    </div>
  );
};

const GroupAboutUs = () => {
  const videoId = "A8zIsMPWRlI";

  return (
    <div className="video-container">
      <Youtube videoId={videoId} mute={true} />
      <div className="mt-10 text-[15px] leading-8 text-[#202124]">
        <p>
          Эрчим хүчний зөвлөгөө өгөх чиглэлээр 1993 онд үүсгэн байгуулагдсан
          М-Си-Эс компани шилжилтийн он жилүүдэд олон салбарт бизнесийн үйл
          ажиллагаа эрхлэн, улсын нийгэм, эдийн засгийн хөгжилд хувь нэмрээ
          оруулсаар ирсэн бөгөөд өдгөө татвар шимтгэл, хөрөнгө оруулалт, ажлын
          байр зэрэг үзүүлэлтээр тэргүүлэгч үндэсний томоохон Групп болоод
          байна. Аливаа улс орны хөгжлийг шинэ шатанд хүргэдэг дэд бүтэц, эрчим
          хүч, инженеринг, мэдээлэл, харилцаа холбоо, барилга, үл хөдлөх
          хөрөнгийн салбар, эдийн засгийг үлэмж тэтгэдэг уул уурхай, өргөн
          хэрэглээний бараа бүтээгдэхүүнийн салбар, нийгмийн сайн сайхан, хүний
          хөгжлийг дэмждэг эрүүл мэнд, боловсрол зэрэг чухал салбарт ажилласан
          он жилүүддээ бид тогтсон байгууллагын соёлтой, төлөвшсөн боловсон
          хүчинтэй, түүчээлэх өрсөлдөх чадвартай Групп болон тэлжээ.
        </p>
        <p>
          Өдөрт 1.3 тэрбум, сард 38.5 орчим тэрбум төгрөгийн татвар, шимтгэлийг
          улсын төсөвт төвлөрүүлж, өөрийн 10,000 ажилтандаа сард 24 тэрбум
          төгрөгийн цалин олгохоос гадна дотоодын 4400 орчим бизнес эрхлэгчээс
          сард 83 тэрбум төгрөгийн бараа, ажил үйлчилгээ худалдан авч, шууд
          бусаар мөн 20,000 хүнийг тогтмол ажлын байртай болгож, сард доод тал
          нь 20 орчим тэрбум төгрөгийн цалин тавих боломжийг олгон улс орны
          нийгэм, эдийн засгийн хөгжилд бодитой, том хувь нэмрийг оруулж байна.
        </p>
        <p>
          Бизнесийн цар хүрээ тэлж, компаниуд маань өсч томрохын хэрээр нийгэм,
          улс орныхоо өмнө хүлээх бидний үүрэг, хариуцлага улам бүр өндөрсөж,
          дэлхийн стандарт, дэвшилтэт техник, технологийг эх орондоо нэвтрүүлж,
          нийгмийн өмнө хүлээсэн хариуцлагаа бүрэн дүүрэн хэрэгжүүлэхийг эрхэм
          зорилгоо болгон ажиллаж байна.
        </p>
      </div>
      <Row gutter={24} className="mt-6 text-sm">
        <Col span={8} className="group">
          <AnimatedCard>
            <h1 className="my-4 text-3xl font-medium group-hover:text-[rgb(7,25,127)]">
              1993
            </h1>
            <span>
              онд эрчим хүчний салбарт зөвлөгөө өгөх чиглэлээр бизнесийн
              гараагаа эхэлсэн
            </span>
          </AnimatedCard>
        </Col>

        <Col span={8} className="group">
          <AnimatedCard>
            <h1 className="my-4 text-3xl font-medium group-hover:text-[rgb(7,25,127)]">
              10,000
            </h1>
            <span>үндсэн ажилтантай</span>
          </AnimatedCard>
        </Col>
        <Col span={8} className="group">
          <AnimatedCard>
            <h1 className="my-4 text-3xl font-medium group-hover:text-[rgb(7,25,127)]">
              20,000+
            </h1>
            <span>шууд болон шууд бус ажлын байр бий болгосон</span>
          </AnimatedCard>
        </Col>
      </Row>
      <Row gutter={24} className="mt-6 text-sm">
        <Col span={8} className="group">
          <AnimatedCard>
            <span>2021 онд нийт</span>
            <h1 className=" my-4 text-3xl font-medium group-hover:text-[rgb(7,25,127)]">
              1.5
            </h1>
            <span>их наяд төгрөгийн худалдан авалт хийсэн</span>
          </AnimatedCard>
        </Col>
        <Col span={8} className="group">
          <AnimatedCard>
            <span>дотоодын 3668 ААН, 710 хувь хүнээс</span>
            <h1 className="my-4 text-3xl font-medium  group-hover:text-[rgb(7,25,127)]">
              1
            </h1>
            <span>
              их наяд төгрөгийн бараа, ажил үйлчилгээ худалдан авсан байна
            </span>
          </AnimatedCard>
        </Col>
        <Col span={8} className="group">
          <AnimatedCard>
            <span className="">
              М-Си-Эс Группийн охин болон хөрөнгө оруулалттай компаниуд 2021 онд
            </span>
            <h1 className="my-4 text-3xl font-medium  group-hover:text-[rgb(7,25,127)]">
              382
            </h1>
            <span>
              тэрбум төгрөгийн хөрөнгө оруулалт Монгол Улсын эдийн засагт хийсэн
              байна.
            </span>
          </AnimatedCard>
        </Col>
      </Row>
    </div>
  );
};

export default GroupAboutUs;
