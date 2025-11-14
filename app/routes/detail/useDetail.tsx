import { useEffect } from "react";
import { useParams } from "react-router";
import { useAppDispatch } from "~/hooks/redux";
import { getAnime, resetAnime } from "~/redux/features/animeSlice";

const useDetail = () => {
  const { id } = useParams();

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAnime({ id }));

    return () => {
      dispatch(resetAnime());
    };
  }, [dispatch]);

  return {};
};

export default useDetail;
