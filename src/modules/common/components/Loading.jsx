import { LoadingOutlined } from "@ant-design/icons";

const LoadingIcon = () => {
  return (
    <div className="relative flex h-screen w-screen items-center justify-center">
      <div className="absolute left-[50%] top-[20%] translate-x-[-50%] translate-y-[-50%]">
        <LoadingOutlined
          style={{
            fontSize: 48,
            color: "#015eea",
          }}
          spin
        />
      </div>
    </div>
  );
};

export default LoadingIcon;
