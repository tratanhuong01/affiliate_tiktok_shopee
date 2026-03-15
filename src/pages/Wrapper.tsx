import ConfirmMountedPopup from "components/shared/confirmMounted";
import Footer from "components/shared/footer";
import Header from "components/shared/header";
import { useState, ReactNode } from "react";

type WrapperProps = {
  children: ReactNode;
};

const Wrapper = ({ children }: WrapperProps) => {
  const [count, setCount] = useState(0);
  return (
    <div className="w-full min-h-screen overflow-auto flex flex-col">
      <Header />
      <div className="flex-1">{children}</div>
      {count < 2 && <ConfirmMountedPopup count={count} setCount={setCount} />}
      <Footer />
    </div>
  );
};

export default Wrapper;
