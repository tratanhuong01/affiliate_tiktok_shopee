import CustomizePagination from "components/shared/customizePagination";
import shopeImage from "../../images/shope-popup.jpeg";
import tiktokImage from "../../images/tiktok-popup.png";
import { Link } from "react-router-dom";

const ListNews = () => {
  return (
    <div className=" w-[1280px] mx-auto my-8 flex-1 flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex flex-row gap-2">
            <Link to={"/detail"} className="block w-24 h-24" target="_blank">
              <img
                src={s % 2 ? shopeImage : tiktokImage}
                alt=""
                className="w-24 h-24 rounded-sm object-cover"
              />
            </Link>
            <div className="flex-1">
              <Link to={"/detail"} target="_blank">
                <p className="font-semibold text-lg mb-1">
                  Bán đất nền dự án tại Khu thái Dương sát FPT Đà Nẵng, 3,1 tỷ,
                  78m2
                </p>
              </Link>
              <p className="truncate text-sm text-gray-500 text-wrap">
                Đất nền dự án siêu hot tại Khu thái Dương sát FPT Đà Nẵng, Thái
                Dương 2, Đường 7, Phường Điện Bàn Đông, Đà Nẵng (cũ: Huyện Điện
                Bàn, Quảng Nam) đang chờ đón chủ mới. + Giá: 3,1 tỷ VND + Diện
                tích: 78m2 + Pháp lý đầy đủ + Hướng cửa chính: Nam + Mặt tiền
                rộng: 6m + Ngõ trước rộng: 7m Dự án này không chỉ mang lại cơ
                hội đầu tư mà còn là nơi lý tưởng để xây dựng tổ ấm. Địa điểm
                đắc địa và phong thủy tốt sẽ mang lại may mắn cho gia chủ. Không
                thể bỏ lỡ với
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <CustomizePagination />
      </div>
    </div>
  );
};

export default ListNews;
