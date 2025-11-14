import { Card, Skeleton } from "antd";

const AnimesCardSkeleton = () => {
  return (
    <Card
      cover={<Skeleton.Image active className="h-[250px]! w-full!" />}
      className="p-0! shadow h-full hover:scale-[1.02] transition-all duration-200 overflow-hidden"
      hoverable
    >
      <Skeleton.Input active className="w-full!" />
    </Card>
  );
};

export default AnimesCardSkeleton;
