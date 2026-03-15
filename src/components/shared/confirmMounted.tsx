import { Button } from "components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import shopeImage from "images/shope-popup.jpeg";
import tiktokImage from "images/tiktok-popup.png";
import { X } from "lucide-react";

type ConfirmMountedPopupProps = {
  count: number;
  setCount: Function;
};

type InfoTypes = {
  link: string;
  image: string;
};

const ConfirmMountedPopup = ({ count, setCount }: ConfirmMountedPopupProps) => {
  const renderImage = (): InfoTypes => {
    switch (count) {
      case 0:
        return {
          link: "https://shopee.vn/",
          image: shopeImage,
        };
      case 1:
        return {
          link: "https://www.tiktok.com/explore",
          image: tiktokImage,
        };
      default:
        return {
          link: "",
          image: "",
        };
    }
  };
  const info = renderImage();
  const handleClick = () => {
    setCount((prev: number) => prev + 1);
    window.open(info.link, "_blank");
  };
  return (
    <Dialog open={count < 2} onOpenChange={handleClick}>
      <DialogTitle></DialogTitle>
      <DialogContent customCloseButton={<Button className="w-8 h-8 rounded-full flex justify-center items-center bg-white opacity-100">
        <X />
      </Button>} className="w-[768px] p-0 overflow-hidden">
       <Button 
          onClick={handleClick}
          className="w-full h-80 p-0"
       >
        <img
          src={info.image}
          alt={count === 0 ? "Shopee promotional popup" : "TikTok promotional popup"}
          className="w-full h-80 object-cover"
        />
       </Button>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmMountedPopup;
