import { Spin } from "antd";

const Loading = () => {
  return (
    <div className="h-screen w-full flex justify-center items-center">
      <Spin spinning />
    </div>
  );
};

export default Loading;
