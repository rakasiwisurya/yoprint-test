import { Card, Col, Divider, Form, Input, Pagination, Row, Typography } from "antd";
import { defaultLimit } from "~/assets/data/constants";
import AnimesCardSkeleton from "~/components/AnimesCardSkeleton";
import useHome from "./useHome";
import { NavLink } from "react-router";

const Home = () => {
  const {
    currentPage,
    totalData,
    animes,
    isAnimesLoading,
    search,
    onSearch,
    onClear,
    setCurrentPage,
    setIsDataLoading,
  } = useHome();

  return (
    <main className="p-5">
      <Card className="shadow-sm">
        <Form layout="vertical" requiredMark={false}>
          <Form.Item
            label={<Typography.Title level={3}>Search Anime</Typography.Title>}
            className="mb-0!"
          >
            <Input
              value={search}
              onChange={onSearch}
              onClear={onClear}
              placeholder="Search for anime..."
              allowClear
            />
          </Form.Item>
        </Form>
      </Card>

      <Divider className="my-4" />

      <Row gutter={[25, 25]}>
        {isAnimesLoading
          ? Array.from({ length: defaultLimit }, (_, i) => i + 1).map(item => (
              <Col key={item} xs={{ flex: "100%" }} md={{ flex: "50%" }} lg={{ flex: "20%" }}>
                <AnimesCardSkeleton />
              </Col>
            ))
          : animes.map((item, index) => (
              <Col
                key={`anime-item-${index}`}
                xs={{ flex: "100%" }}
                md={{ flex: "50%" }}
                lg={{ flex: "20%" }}
              >
                <NavLink to={`/detail/${item.mal_id}`}>
                  <Card
                    loading={isAnimesLoading}
                    cover={
                      <img
                        alt={item.title!}
                        src={item.images.jpg.image_url!}
                        className="h-[300px]"
                      />
                    }
                    className="shadow h-full hover:scale-[1.02] transition-all duration-200"
                    hoverable
                  >
                    <Typography.Title level={5} className="text-center text-xs!">
                      {item.title}
                    </Typography.Title>
                  </Card>
                </NavLink>
              </Col>
            ))}
      </Row>

      <Divider className="my-4" />

      <Pagination
        align="center"
        current={currentPage}
        total={totalData}
        onChange={page => {
          setIsDataLoading(true);
          setCurrentPage(page);
        }}
        responsive={true}
        showSizeChanger={false}
      />
    </main>
  );
};

export default Home;
