import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { useAppDispatch, useAppSelector } from "~/hooks/redux";
import { getAnime, resetAnime } from "~/redux/features/animeSlice";

const useDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { anime, isAnimeLoading } = useAppSelector(state => state.anime);

  useEffect(() => {
    dispatch(getAnime({ id }));

    return () => {
      dispatch(resetAnime());
    };
  }, [dispatch]);

  return { anime, isAnimeLoading, navigate };
};

export default useDetail;
