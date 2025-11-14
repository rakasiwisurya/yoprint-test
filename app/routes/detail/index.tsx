import { Button, Col, Divider, Image, Row, Typography } from "antd";
import { FaArrowLeft, FaStar } from "react-icons/fa";
import Loading from "~/components/Loading";
import useDetail from "./useDetail";

const Detail = () => {
  const { anime, isAnimeLoading, navigate } = useDetail();

  if (isAnimeLoading) return <Loading />;

  return (
    <div className="p-5">
      <Row gutter={[25, 25]}>
        <Col xs={24} md={18}>
          <div className="bg-white rounded-2xl p-5 h-full">
            <section className="mb-3">
              <Button type="text" className="bg-slate-200!" onClick={() => navigate(-1)}>
                <FaArrowLeft /> Back
              </Button>
            </section>

            <section>
              <div>
                <Typography.Title level={1} className="text-3xl!">
                  {anime?.title}
                </Typography.Title>
              </div>
              <div className="mt-3">
                <Typography.Text className="text-xl!">{anime?.title_english}</Typography.Text>
              </div>
              <div className="mt-3">
                <Typography.Text className="text-xl!">{anime?.title_japanese}</Typography.Text>
              </div>
            </section>

            <Divider className="my-4!" />

            <section className="flex gap-4 overflow-auto">
              <div className="bg-slate-100 border border-slate-300 shadow py-2 px-3 rounded-full flex items-center gap-1">
                <FaStar color="gold" className="inline-block w-max" />
                <div className="w-max">
                  <span className="font-semibold">{anime?.score}</span>{" "}
                  <span className="text-slate-500">({anime?.scored_by})</span>
                </div>
              </div>

              <div className="bg-slate-100 border border-slate-300 shadow py-2 px-3 rounded-full flex items-center gap-1">
                <div className="font-semibold w-max">{anime?.rating}</div>
              </div>

              <div className="bg-slate-100 border border-slate-300 shadow py-2 px-3 rounded-full flex items-center gap-1">
                <div className="font-semibold w-max">{anime?.status}</div>
              </div>

              <div className="bg-slate-100 border border-slate-300 shadow py-2 px-3 rounded-full flex items-center gap-1">
                <div className="font-semibold w-max">{anime?.duration}</div>
              </div>
            </section>

            <Divider className="my-4!" />

            <section className="flex gap-4">
              <p className="text-justify">{anime?.synopsis}</p>
            </section>
          </div>
        </Col>
        <Col xs={24} md={6}>
          <Image
            src={anime?.images?.jpg?.image_url!}
            alt="Anime Cover"
            className="rounded-sm"
            width="100%"
          />
        </Col>
      </Row>
    </div>
  );
};

export default Detail;
